export function buildDishKeyword(dishName) {
  const cleaned = String(dishName || "")
    .replace(/\(.*?\)/g, "")
    .replace(/\bNCKD\b/gi, "nồi chiên không dầu")
    .replace(/\s+/g, " ")
    .trim();
  return `cách làm ${cleaned}`;
}

export function buildTikTokWebSearchUrl(dishName) {
  return `https://www.tiktok.com/search?q=${encodeURIComponent(buildDishKeyword(dishName))}`;
}

export function getMobilePlatform() {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  ) {
    return "ios";
  }
  return "desktop";
}

function toAndroidSearchIntent(dishName) {
  const encodedKeyword = encodeURIComponent(buildDishKeyword(dishName));
  const fallback = encodeURIComponent(
    `https://www.tiktok.com/search?q=${encodedKeyword}`,
  );
  // snssdk1233 is registered across both SEA (trill) and global (musically) TikTok builds
  // and opens the app directly without relying on Android's HTTPS "Open supported links" setting.
  return (
    `intent://search?keyword=${encodedKeyword}` +
    `#Intent;scheme=snssdk1233;action=android.intent.action.VIEW;` +
    `category=android.intent.category.BROWSABLE;` +
    `S.browser_fallback_url=${fallback};end`
  );
}

/**
 * Computes the best href to attach directly on the <a> element.
 */
export function getTikTokAnchorHref({ dishName, explicitUrl }) {
  const hasExplicit = Boolean(explicitUrl && explicitUrl.trim());
  const webUrl = hasExplicit
    ? explicitUrl.trim()
    : buildTikTokWebSearchUrl(dishName);

  if (getMobilePlatform() === "android") {
    if (!hasExplicit) {
      return toAndroidSearchIntent(dishName);
    }
    return webUrl;
  }

  return webUrl;
}

/**
 * Click handler for iOS Safari / standalone PWA deep-linking into TikTok (snssdk1233://).
 * Cancels the web fallback immediately on window blur (when iOS displays the "Open in TikTok?" dialog)
 * so Safari does not also navigate in the background.
 */
export function handleTikTokLinkClick(event, { dishName, explicitUrl }) {
  const platform = getMobilePlatform();
  if (platform !== "ios") return;

  const hasExplicit = Boolean(explicitUrl && explicitUrl.trim());
  if (hasExplicit) {
    event.preventDefault();
    window.location.href = explicitUrl.trim();
    return;
  }

  event.preventDefault();
  const encodedKeyword = encodeURIComponent(buildDishKeyword(dishName));
  const webFallback = `https://www.tiktok.com/search?q=${encodedKeyword}`;

  let handled = false;
  let timerId = null;

  const markHandled = () => {
    handled = true;
    cleanup();
  };

  const onVisibilityChange = () => {
    if (document.hidden) markHandled();
  };

  const cleanup = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    window.removeEventListener("blur", markHandled);
    window.removeEventListener("pagehide", markHandled);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };

  window.addEventListener("blur", markHandled);
  window.addEventListener("pagehide", markHandled);
  document.addEventListener("visibilitychange", onVisibilityChange);

  window.location.href = `snssdk1233://search?keyword=${encodedKeyword}`;

  timerId = window.setTimeout(() => {
    cleanup();
    if (!handled && !document.hidden) {
      window.location.href = webFallback;
    }
  }, 2500);
}

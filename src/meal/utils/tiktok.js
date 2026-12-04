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

function toAndroidTikTokIntent(httpsUrl) {
  const stripped = httpsUrl.replace(/^https?:\/\//i, "");
  const fallback = encodeURIComponent(httpsUrl);
  return (
    `intent://${stripped}` +
    `#Intent;scheme=https;action=android.intent.action.VIEW;` +
    `package=com.ss.android.ugc.trill;` +
    `S.browser_fallback_url=${fallback};end`
  );
}

/**
 * Computes the best href to attach directly on the <a> element.
 * On Android (including standalone WebAPK PWA), putting the intent:// URI
 * directly on <a href> without target="_blank" is the most reliable trigger.
 */
export function getTikTokAnchorHref({ dishName, explicitUrl }) {
  const webUrl =
    explicitUrl && explicitUrl.trim()
      ? explicitUrl.trim()
      : buildTikTokWebSearchUrl(dishName);

  if (getMobilePlatform() === "android" && /^https?:\/\/([^/]*\.)?tiktok\.com/i.test(webUrl)) {
    return toAndroidTikTokIntent(webUrl);
  }

  return webUrl;
}

/**
 * Click handler for iOS Safari / standalone PWA deep-linking into TikTok (snssdk1233://),
 * while letting Android handle its native <a href="intent://..."> and desktop open a new tab.
 */
export function handleTikTokLinkClick(event, { dishName, explicitUrl }) {
  const platform = getMobilePlatform();

  // Android uses native <a href="intent://..."> directly; Desktop uses <a target="_blank">
  if (platform !== "ios") return;

  const hasExplicit = Boolean(explicitUrl && explicitUrl.trim());
  if (hasExplicit) {
    // Let iOS Universal Links handle direct TikTok video links in same window
    event.preventDefault();
    window.location.href = explicitUrl.trim();
    return;
  }

  event.preventDefault();
  const encodedKeyword = encodeURIComponent(buildDishKeyword(dishName));
  const webFallback = `https://www.tiktok.com/search?q=${encodedKeyword}`;

  let appOpened = false;
  const onVisibilityChange = () => {
    if (document.hidden) {
      appOpened = true;
      cleanup();
    }
  };
  const onPageHide = () => {
    appOpened = true;
    cleanup();
  };
  const cleanup = () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pagehide", onPageHide);
  };

  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pagehide", onPageHide);

  // iOS TikTok (including Vietnam App Store) registers snssdk1233://
  window.location.href = `snssdk1233://search?keyword=${encodedKeyword}`;

  window.setTimeout(() => {
    cleanup();
    if (!appOpened && !document.hidden) {
      window.location.href = webFallback;
    }
  }, 1300);
}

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

function getPlatform() {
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

/**
 * Opens TikTok directly inside the native mobile app on Android/iOS (SEA/VN scheme snssdk1180),
 * with automatic fallback to web search when TikTok is not installed or on desktop.
 */
export function openTikTokRecipe(event, { dishName, explicitUrl }) {
  const platform = getPlatform();

  // If a specific TikTok video URL was provided in data.json
  if (explicitUrl && explicitUrl.trim()) {
    if (platform === "desktop") return; // let normal <a target="_blank"> handle desktop
    event.preventDefault();
    // Navigating directly (no target="_blank") lets iOS Universal Links / Android App Links open the TikTok app
    window.location.href = explicitUrl.trim();
    return;
  }

  if (platform === "desktop") return; // let normal <a target="_blank"> open web search

  event.preventDefault();
  const keyword = buildDishKeyword(dishName);
  const encodedKeyword = encodeURIComponent(keyword);
  const webFallback = `https://www.tiktok.com/search?q=${encodedKeyword}`;

  if (platform === "android") {
    // Vietnam / SEA TikTok uses scheme snssdk1180 (com.ss.android.ugc.trill);
    // omitting package allows Android to match either SEA or global builds, falling back cleanly to web.
    const intentUrl =
      `intent://search?keyword=${encodedKeyword}` +
      `#Intent;scheme=snssdk1180;S.browser_fallback_url=${encodeURIComponent(webFallback)};end`;
    window.location.href = intentUrl;
    return;
  }

  // iOS Safari / standalone PWA: trigger TikTok custom scheme with visibility-aware web fallback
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

  window.location.href = `snssdk1180://search?keyword=${encodedKeyword}`;

  window.setTimeout(() => {
    cleanup();
    if (!appOpened && !document.hidden) {
      window.location.href = webFallback;
    }
  }, 1300);
}

/**
 * PromptPulse Daily — Central Adsterra Monetization Config
 * Paste your approved Adsterra script URLs / invoke keys below.
 * Empty values stay hidden cleanly so site review & UX stay 100% clean.
 */
window.ADSTERRA_CONFIG = {
  // 1. Adsterra Social Bar (Highest CPM — paste the <script src="..."> URL here)
  socialBarSrc: "",

  // 2. Adsterra Native Banner (In-article & below content)
  nativeBannerSrc: "",
  nativeContainerId: "", // e.g. "container-xxxxxxxxxxxxxxxx"

  // 3. Top Leaderboard / Mobile Banner (728x90 or 320x50 iframe invoke)
  topBannerKey: "",      // e.g. "a1b2c3d4e5f6..."
  topBannerWidth: 728,
  topBannerHeight: 90,
  mobileBannerKey: "",   // optional 320x50 key for mobile viewports
  mobileBannerWidth: 320,
  mobileBannerHeight: 50,

  // 4. Optional Popunder (leave blank for best Google SEO retention)
  popunderSrc: ""
};

(function initAdsterra() {
  const cfg = window.ADSTERRA_CONFIG || {};

  function appendScript(src, target) {
    if (!src) return;
    const s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = src;
    (target || document.body).appendChild(s);
  }

  function renderIframeBanner(slotEl, key, w, h) {
    if (!slotEl || !key) return;
    slotEl.style.display = "flex";
    const opts = document.createElement("script");
    opts.type = "text/javascript";
    opts.text = `atOptions = {'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};`;
    slotEl.appendChild(opts);
    appendScript(`//www.highperformanceformat.com/${key}/invoke.js`, slotEl);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const isMobile = window.innerWidth < 768;

    // Top banner
    const topSlot = document.getElementById("ad-slot-top");
    if (topSlot) {
      if (isMobile && cfg.mobileBannerKey) {
        renderIframeBanner(topSlot, cfg.mobileBannerKey, cfg.mobileBannerWidth || 320, cfg.mobileBannerHeight || 50);
      } else if (cfg.topBannerKey) {
        renderIframeBanner(topSlot, cfg.topBannerKey, cfg.topBannerWidth || 728, cfg.topBannerHeight || 90);
      }
    }

    // Native banner
    const nativeSlot = document.getElementById("ad-slot-native");
    if (nativeSlot && cfg.nativeBannerSrc && cfg.nativeContainerId) {
      nativeSlot.style.display = "block";
      const box = document.createElement("div");
      box.id = cfg.nativeContainerId;
      nativeSlot.appendChild(box);
      appendScript(cfg.nativeBannerSrc, nativeSlot);
    }

    // Social Bar (highest engagement)
    if (cfg.socialBarSrc) {
      appendScript(cfg.socialBarSrc, document.body);
    }

    // Optional Popunder
    if (cfg.popunderSrc) {
      appendScript(cfg.popunderSrc, document.body);
    }
  });
})();

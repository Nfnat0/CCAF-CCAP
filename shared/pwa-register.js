/* ==========================================================================
   PWA Service Worker Registration & Dynamic iOS Theme-Color Sync
   ========================================================================== */
(function () {
  'use strict';

  const THEME_COLORS = {
    anthropic: '#FAF9F5',
    dark: '#141413',
    sepia: '#F4ECD8',
    swiss: '#FFFFFF',
    forest: '#F2F5F2'
  };

  function syncThemeColor() {
    const theme = document.documentElement.getAttribute('data-theme') || 'anthropic';
    const color = THEME_COLORS[theme] || '#FAF9F5';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', color);
  }

  syncThemeColor();

  // Keep status bar / Safari toolbar color synced when user switches themes
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(syncThemeColor).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  // Register Service Worker on http(s) only (skip on file:// and standalone single-file)
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      // Determine relative path to root sw.js (works on GitHub Pages subpaths)
      const inSubdir = /\/(ccaf|ccap)\//.test(window.location.pathname);
      const swPath = inSubdir ? '../sw.js' : './sw.js';
      const swScope = inSubdir ? '../' : './';
      navigator.serviceWorker.register(swPath, { scope: swScope }).catch(() => {});
    });
  }
})();

(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const languageButton = document.getElementById('languageToggle');
  const themeButton = document.getElementById('themeToggle');
  const searchButton = document.getElementById('storeSearchOpenButton');
  const overlay = document.getElementById('storeSearchOverlay');
  const closeButton = document.getElementById('storeSearchCloseButton');
  const form = document.getElementById('storeSearchForm');
  const input = document.getElementById('storeSearchInput');
  const note = document.getElementById('storeSearchNote');

  const copy = {
    en: {
      navWork:'Work', navAbout:'About', navStore:'Store', navHome:'Home', backTop:'Back to top ↑',
      storeKicker:'DIGICORE / STORE', storeTitle:'Discover something useful.',
      storeIntro:'Digital tools and creative resources, brought together in one place.',
      storeSectionKicker:'THE COLLECTION', storeSectionTitle:'Products & collections',
      storeSectionNote:'Browse the DigiCore selection.',
      storeEmptyTitle:'No products to display',
      storeEmptyText:'There are no items in this collection at the moment.',
      storeFooter:'© 2026 DigiCore Studio • All rights reserved.',
      storeSearchButton:'Search products', storeSearchOpenLabel:'Search products',
      storeSearchKicker:'PRODUCT SEARCH', storeSearchTitle:'Search products',
      storeSearchPlaceholder:'Search in products...', storeSearchSubmit:'Search',
      storeSearchInitial:'Enter a product name or keyword.',
      storeSearchNoResults:'No products match this search.',
      storeSearchCloseLabel:'Close product search'
    },
    fa: {
      navWork:'نمونه‌کارها', navAbout:'درباره من', navStore:'فروشگاه', navHome:'خانه', backTop:'بازگشت به بالا ↑',
      storeKicker:'DIGICORE / فروشگاه', storeTitle:'انتخابی برای ایده‌های تازه.',
      storeIntro:'ابزارهای دیجیتال و منابع خلاقانه، در یک مجموعه.',
      storeSectionKicker:'مجموعه محصولات', storeSectionTitle:'محصولات و دسته‌بندی‌ها',
      storeSectionNote:'مجموعهٔ DigiCore را مرور کنید.',
      storeEmptyTitle:'محصولی برای نمایش وجود ندارد',
      storeEmptyText:'در حال حاضر محصولی در این مجموعه قرار نگرفته است.',
      storeFooter:'© ۲۰۲۶ DigiCore Studio • تمامی حقوق محفوظ است.',
      storeSearchButton:'جست‌وجو در بخش محصولات', storeSearchOpenLabel:'جست‌وجو در بخش محصولات',
      storeSearchKicker:'جست‌وجوی محصولات', storeSearchTitle:'جست‌وجو در بخش محصولات',
      storeSearchPlaceholder:'نام محصول یا عبارت موردنظر...', storeSearchSubmit:'جست‌وجو',
      storeSearchInitial:'نام محصول یا کلیدواژه‌ای را وارد کنید.',
      storeSearchNoResults:'محصولی با این عبارت پیدا نشد.',
      storeSearchCloseLabel:'بستن جست‌وجوی محصولات'
    }
  };

  const storedLanguage = localStorage.getItem('digicore-language');
  const hasStoredLanguage = storedLanguage === 'fa' || storedLanguage === 'en';
  let language = hasStoredLanguage ? storedLanguage : 'en';

  function applyLanguage(next, persist = true) {
    language = next;
    root.lang = next;
    root.dir = next === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (copy[next][key]) element.textContent = copy[next][key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria;
      if (copy[next][key]) element.setAttribute('aria-label', copy[next][key]);
    });
    if (input) {
      input.placeholder = copy[next].storeSearchPlaceholder;
      input.setAttribute('aria-label', copy[next].storeSearchPlaceholder);
    }
    if (languageButton) { languageButton.innerHTML = next === 'fa' ? '<span class="language-flag" aria-hidden="true">🇮🇷</span>' : '<span class="language-flag" aria-hidden="true">🇺🇸</span>'; languageButton.setAttribute('aria-label', next === 'fa' ? 'تغییر زبان' : 'Switch language'); languageButton.title = next === 'fa' ? 'تغییر زبان' : 'Switch language'; }
    document.title = next === 'fa' ? 'فروشگاه DigiCore' : 'DigiCore Store';
    if (persist) localStorage.setItem('digicore-language', next);
  }

  function applyTheme(next) {
    root.dataset.theme = next;
    if (themeButton) {
      themeButton.innerHTML = next === 'light' ? "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z\"/></svg>" : "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>";
      themeButton.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      themeButton.title = next === 'dark' ? 'Light mode' : 'Dark mode';
    }
    localStorage.setItem('digicore-theme', next);
  }

  function animateTheme(next) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !body.animate) {
      applyTheme(next);
      return;
    }
    const oldBackground = getComputedStyle(root).getPropertyValue('--bg').trim();
    const rect = themeButton.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const width = Math.max(root.clientWidth, window.innerWidth);
    const height = Math.max(root.clientHeight, window.innerHeight);
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 48;
    const layer = document.createElement('div');
    layer.className = 'theme-reveal-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.background = next === 'dark' ? '#090e1b' : '#f4f6fb';
    root.classList.add('theme-switching');
    root.style.backgroundColor = oldBackground;
    applyTheme(next);
    body.appendChild(layer);
    const finish = () => {
      if (layer.isConnected) layer.remove();
      root.style.removeProperty('background-color');
      root.classList.remove('theme-switching');
    };
    try {
      const animation = layer.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 760, easing: 'cubic-bezier(.2,.72,.18,1)', fill: 'forwards' }
      );
      animation.onfinish = finish;
      animation.oncancel = finish;
    } catch {
      finish();
    }
  }

  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    searchButton?.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden';
    window.setTimeout(() => input?.focus(), 30);
  }

  function closeSearch() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    searchButton?.setAttribute('aria-expanded', 'false');
    body.style.removeProperty('overflow');
    searchButton?.focus({ preventScroll: true });
  }

  function showSearchIntro() {
    if (!searchButton || localStorage.getItem('digicore-store-search-intro-seen') === '1') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      searchButton.classList.add('intro-expanded');
    } else {
      requestAnimationFrame(() => searchButton.classList.add('intro-expanded'));
    }
    localStorage.setItem('digicore-store-search-intro-seen', '1');
    window.setTimeout(() => searchButton.classList.remove('intro-expanded'), 5200);
  }

  languageButton?.addEventListener('click', () => applyLanguage(language === 'fa' ? 'en' : 'fa'));
  themeButton?.addEventListener('click', () => animateTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
  searchButton?.addEventListener('click', openSearch);
  closeButton?.addEventListener('click', closeSearch);
  overlay?.addEventListener('click', (event) => {
    if (event.target === overlay) closeSearch();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay && !overlay.hidden) closeSearch();
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (note) note.textContent = copy[language].storeSearchNoResults;
  });

  if (!hasStoredLanguage && window.__digicoreInitialCountryPromise) {
    window.__digicoreInitialCountryPromise.then((country) => {
      if (localStorage.getItem('digicore-language') === 'fa' || localStorage.getItem('digicore-language') === 'en') return;
      const browserFa = (navigator.language || '').toLowerCase().startsWith('fa');
      applyLanguage(country === 'IR' || (!country && browserFa) ? 'fa' : 'en', false);
    });
  } else if (!hasStoredLanguage && (navigator.language || '').toLowerCase().startsWith('fa')) {
    language = 'fa';
  }

  const savedTheme = localStorage.getItem('digicore-theme');
  applyTheme(savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : (new Date().getHours() >= 7 && new Date().getHours() < 19 ? 'light' : 'dark'));
  applyLanguage(language, false);
  showSearchIntro();
})();
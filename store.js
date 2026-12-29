(() => {
  'use strict';
  const copy = {
    en: {
      navWork:'Work', navAbout:'About', navStore:'Store', navHome:'Home', backTop:'Back to top ↑',
      storeKicker:'DIGICORE / STORE', storeTitle:'DigiCore Store',
      storeIntro:'A dedicated space for digital and creative products. The store structure is being prepared.',
      storeSectionKicker:'DISCOVER', storeSectionTitle:'Explore the store',
      storeSectionNote:'The catalog will be introduced in a later stage.',
      storeEmptyTitle:'The store is taking shape',
      storeEmptyText:'Products and categories will appear here after the store design and catalog are defined.',
      storeFooter:'© 2026 DigiCore Studio • All rights reserved.',
      storeSearchButton:'Search store', storeSearchOpenLabel:'Search the store',
      storeSearchKicker:'STORE SEARCH', storeSearchTitle:'Find something in the store',
      storeSearchPlaceholder:'Search products...', storeSearchSubmit:'Search',
      storeSearchInitial:'The product catalog is not available yet.',
      storeSearchNoResults:'The catalog is not available yet, so there are no products to search.',
      storeSearchCloseLabel:'Close store search', menuCloseLabel:'Close menu'
    },
    fa: {
      navWork:'نمونه‌کارها', navAbout:'درباره من', navStore:'فروشگاه', navHome:'خانه', backTop:'بازگشت به بالا ↑',
      storeKicker:'DIGICORE / فروشگاه', storeTitle:'فروشگاه DigiCore',
      storeIntro:'فضایی مستقل برای محصولات دیجیتال و خلاقانه. ساختار اولیهٔ فروشگاه در حال آماده‌سازی است.',
      storeSectionKicker:'کشف محصولات', storeSectionTitle:'گشت‌وگذار در فروشگاه',
      storeSectionNote:'فهرست محصولات در مرحلهٔ بعدی اضافه خواهد شد.',
      storeEmptyTitle:'فروشگاه در حال شکل‌گیری است',
      storeEmptyText:'پس از مشخص‌شدن طراحی و فهرست محصولات، محتوا و دسته‌بندی‌ها در این بخش قرار می‌گیرند.',
      storeFooter:'© ۲۰۲۶ DigiCore Studio • تمامی حقوق محفوظ است.',
      storeSearchButton:'جست‌وجوی فروشگاه', storeSearchOpenLabel:'جست‌وجو در فروشگاه',
      storeSearchKicker:'جست‌وجوی فروشگاه', storeSearchTitle:'در فروشگاه دنبال چه چیزی می‌گردی؟',
      storeSearchPlaceholder:'جست‌وجوی محصولات...', storeSearchSubmit:'جست‌وجو',
      storeSearchInitial:'فهرست محصولات هنوز آماده نشده است.',
      storeSearchNoResults:'فهرست محصولات هنوز فعال نیست؛ بنابراین فعلاً نتیجه‌ای برای جست‌وجو وجود ندارد.',
      storeSearchCloseLabel:'بستن جست‌وجوی فروشگاه', menuCloseLabel:'بستن منو'
    }
  };
  const root=document.documentElement;
  const openButton=document.getElementById('storeSearchOpenButton');
  const overlay=document.getElementById('storeSearchOverlay');
  const closeButton=document.getElementById('storeSearchCloseButton');
  const form=document.getElementById('storeSearchForm');
  const input=document.getElementById('storeSearchInput');
  const note=document.getElementById('storeSearchNote');
  const languageButton=document.getElementById('storeLanguageToggle');
  const themeButton=document.getElementById('storeThemeToggle');
  const savedLanguage=localStorage.getItem('digicore-language');
  const hasSavedLanguage=savedLanguage==='fa'||savedLanguage==='en';
  let language=hasSavedLanguage?savedLanguage:'en';

  function applyLanguage(next,persist=true){
    language=next;root.lang=next;root.dir=next==='fa'?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key=el.dataset.i18n;if(copy[next][key])el.textContent=copy[next][key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
      const key=el.dataset.i18nAria;if(copy[next][key])el.setAttribute('aria-label',copy[next][key]);
    });
    if(input){input.placeholder=copy[next].storeSearchPlaceholder;input.setAttribute('aria-label',copy[next].storeSearchPlaceholder);}
    if(languageButton)languageButton.textContent=next==='fa'?'EN':'فا';
    document.title=next==='fa'?'فروشگاه DigiCore':'DigiCore Store';
    if(persist)localStorage.setItem('digicore-language',next);
  }
  function openSearch(){
    if(!overlay)return;overlay.hidden=false;openButton?.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';window.setTimeout(()=>input?.focus(),20);
  }
  function closeSearch(){
    if(!overlay)return;overlay.hidden=true;openButton?.setAttribute('aria-expanded','false');
    document.body.style.removeProperty('overflow');openButton?.focus();
  }
  openButton?.addEventListener('click',openSearch);
  closeButton?.addEventListener('click',closeSearch);
  overlay?.addEventListener('click',event=>{if(event.target===overlay)closeSearch();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&overlay&&!overlay.hidden)closeSearch();});
  form?.addEventListener('submit',event=>{
    event.preventDefault();
    if(note)note.textContent=copy[language].storeSearchNoResults;
  });
  languageButton?.addEventListener('click',()=>applyLanguage(language==='fa'?'en':'fa'));
  themeButton?.addEventListener('click',()=>{
    const next=root.dataset.theme==='dark'?'light':'dark';
    root.dataset.theme=next;localStorage.setItem('digicore-theme',next);
  });
  if(themeButton){
    const theme=root.dataset.theme||localStorage.getItem('digicore-theme')||'dark';
    root.dataset.theme=theme;
  }
  if(!hasSavedLanguage){
    const initial=window.__digicoreInitialCountryPromise;
    if(initial){
      initial.then(country=>{
        if(localStorage.getItem('digicore-language')!=='fa'&&localStorage.getItem('digicore-language')!=='en'){
          const browserFa=(navigator.language||'').toLowerCase().startsWith('fa');
          applyLanguage(country==='IR'||(!country&&browserFa)?'fa':'en',false);
        }
      });
    }else if((navigator.language||'').toLowerCase().startsWith('fa')) language='fa';
  }
  const savedTheme=localStorage.getItem('digicore-theme');
  if(savedTheme==='light'||savedTheme==='dark') root.dataset.theme=savedTheme;
  else root.dataset.theme=(new Date().getHours()>=7&&new Date().getHours()<19)?'light':'dark';
  applyLanguage(language,false);
})();
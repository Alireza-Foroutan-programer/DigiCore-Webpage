const translations={
en:{navWork:"Work",navAbout:"About",navContact:"Connect us",navStore:"Store",navHome:"Home",eyebrow:"INDEPENDENT CREATOR · DIGITAL WORLD",heroTitle:'Building ideas<br><span>into digital experiences.</span>',heroSubtitle:"I'm Alireza Foroutan. I explore technology, design, and the details that make digital products feel effortless.",explore:"Explore my work",getInTouch:"Get in touch",heroMeta:"A little bit of everything, made with intention.",skillsKicker:"TECHNICAL SKILLS",skillsTitle:"Programming skills",searchOpenLabel:"Search",searchEyebrow:"SEARCH THE SITE",searchTitle:"What are you looking for?",searchPlaceholder:"Search pages, skills, and topics...",searchHint:"Search the homepage, projects, skills, and contact details.",searchCloseLabel:"Close search",searchInitial:"Start typing to search the site.",searchPrivacy:"Search runs in this browser; your query is not sent to an external service.",searchExactLabel:"FOUND IN SITE INDEX",searchSmartLabel:"AI-STYLE SMART MATCHES",searchSmartNote:"Local smart matching · no external AI service",searchNoResults:"No matching results. Try a different keyword.",searchCategoryAbout:"ABOUT",searchCategorySkills:"SKILLS",searchCategoryWork:"WORK",searchCategoryContact:"CONTACT",selected:"SELECTED SPACE",workTitle:"Ideas & explorations",workIntro:"A collection of interests, experiments, and things worth sharing.",search:"Search projects...",tagDigital:"DIGITAL",tagTech:"TECHNOLOGY",tagVisual:"VISUAL NOTES",tagLearning:"LEARNING",tagProcess:"PROCESS",tagBeyond:"BEYOND",tagStore:"STORE",tile1Title:"Digital experiences",tile2Title:"Curious by nature",tile3Title:"Visual inspiration",tile4Title:"Always learning",tile5Title:"The creative process",tile6Title:"DigiCore Store",tile6Text:"A dedicated space for curated digital and creative products.",storeCardLinkLabel:"Open DigiCore Store",tileText:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae.",noResults:"No matching cards found.",contactTitle:"Connect us",contactEmail:"Contact by email",contactTelegram:"Telegram channel",footer:"Designed in © 2026 DigiCore Studio • Alireza Foroutan<br>All rights reserved.",backTop:"Back to top ↑"},
fa:{navWork:"نمونه‌کارها",navAbout:"درباره من",navContact:"ارتباط با ما",navStore:"فروشگاه",navHome:"خانه",eyebrow:"خلاق مستقل · دنیای دیجیتال",heroTitle:'ایده‌ها را به<br><span>تجربه‌های دیجیتال تبدیل می‌کنم.</span>',heroSubtitle:"من علیرضا فروتن هستم. به فناوری، طراحی و جزئیاتی علاقه دارم که تجربه محصولات دیجیتال را ساده و دلنشین می‌کنند.",explore:"مشاهده کارها",getInTouch:"ارتباط با من",heroMeta:"ترکیبی از علایق و تجربه‌ها، با دقت و هدف.",skillsKicker:"مهارت‌های فنی",skillsTitle:"مهارت‌های برنامه‌نویسی",searchOpenLabel:"جست‌وجو",searchEyebrow:"جست‌وجو در سایت",searchTitle:"دنبال چه چیزی می‌گردی؟",searchPlaceholder:"جست‌وجوی بخش‌ها، مهارت‌ها و موضوعات...",searchHint:"در صفحهٔ اصلی، پروژه‌ها، مهارت‌ها و راه‌های ارتباطی جست‌وجو کن.",searchCloseLabel:"بستن جست‌وجو",searchInitial:"برای جست‌وجو شروع به تایپ کن.",searchPrivacy:"جست‌وجو داخل همین مرورگر انجام می‌شود و عبارتت به سرویس بیرونی ارسال نمی‌شود.",searchExactLabel:"یافت‌شده در ایندکس سایت",searchSmartLabel:"پیشنهادهای هوشمند (AI-style)",searchSmartNote:"تطبیق هوشمند محلی · بدون سرویس هوش مصنوعی خارجی",searchNoResults:"نتیجه‌ای پیدا نشد؛ عبارت دیگری را امتحان کن.",searchCategoryAbout:"درباره",searchCategorySkills:"مهارت‌ها",searchCategoryWork:"نمونه‌کارها",searchCategoryContact:"ارتباط",selected:"بخش‌های منتخب",workTitle:"ایده‌ها و تجربه‌ها",workIntro:"مجموعه‌ای از علاقه‌مندی‌ها، آزمایش‌ها و چیزهایی برای به‌اشتراک‌گذاشتن.",search:"جست‌وجو در پروژه‌ها...",tagDigital:"دیجیتال",tagTech:"فناوری",tagVisual:"یادداشت‌های بصری",tagLearning:"یادگیری",tagProcess:"فرایند",tagBeyond:"فراتر",tagStore:"فروشگاه",tile1Title:"تجربه‌های دیجیتال",tile2Title:"کنجکاوی ذاتی",tile3Title:"الهام بصری",tile4Title:"همیشه در حال یادگیری",tile5Title:"فرایند خلاقیت",tile6Title:"فروشگاه DigiCore",tile6Text:"فضایی مستقل برای معرفی و عرضه محصولات دیجیتال و خلاقانه.",storeCardLinkLabel:"ورود به فروشگاه DigiCore",tileText:"لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و طراحی است.",noResults:"موردی مطابق جست‌وجو پیدا نشد.",contactTitle:"ارتباط با ما",contactEmail:"ارتباط با ایمیل",contactTelegram:"چنل تلگرام",footer:"طراحی‌شده در © ۲۰۲۶ DigiCore Studio • علیرضا فروتن<br>تمامی حقوق محفوظ است.",backTop:"بازگشت به بالا ↑"}
};

/* Subtle animated star field for the homepage Hero; no galaxy or nebula layers */
(function initHeroStars(){
 const canvas=document.getElementById('heroGalaxy');
 const hero=document.getElementById('about');
 if(!canvas||!hero)return;
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let mobile=window.matchMedia('(max-width: 600px)').matches;
 const rand=(a,b)=>a+Math.random()*(b-a);
 let w=1,h=1,dpr=1,stars=[],raf=0,last=0,time=0,visible=true;
 const starColor=()=>document.documentElement.dataset.theme==='light'?[48,65,112]:[210,224,255];

 function resize(){
  const previousW=w,previousH=h,hadStars=stars.length>0;
  const nextW=Math.max(1,Math.round(window.innerWidth||hero.clientWidth||1));
  const nextH=Math.max(1,Math.round(hero.clientHeight||hero.getBoundingClientRect().height||1));
  mobile=window.matchMedia('(max-width: 600px)').matches;
  const nextDpr=Math.min(window.devicePixelRatio||1,mobile?1.35:1.65);
  const majorWidthChange=hadStars&&previousW>1&&Math.abs(nextW-previousW)>Math.max(32,previousW*.12);

  w=nextW;h=nextH;dpr=nextDpr;
  canvas.style.width='100vw';
  canvas.width=Math.round(w*dpr);
  canvas.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);

  if(!hadStars){
   const count=Math.min(mobile?105:190,Math.max(mobile?65:110,Math.round(w*h/(mobile?5600:4700))));
   stars=Array.from({length:count},()=>({x:rand(0,w),y:rand(0,h),r:rand(.35,1.45),phase:rand(0,6.28),speed:rand(.35,1.5),drift:rand(.15,.8)}));
  }else if(majorWidthChange){
   const scaleX=w/previousW,scaleY=h/previousH;
   stars.forEach(star=>{star.x*=scaleX;star.y*=scaleY;});
  }
  paint();
 }

 function paint(){
  ctx.clearRect(0,0,w,h);
  const color=starColor();
  for(const s of stars){
   const tw=.38+.62*(.5+.5*Math.sin(time*s.speed+s.phase));
   const x=(s.x+Math.sin(time*.1+s.phase)*s.drift+w)%w;
   ctx.beginPath();
   ctx.fillStyle='rgba('+color.join(',')+','+(.30+.55*tw)+')';
   ctx.arc(x,s.y,s.r*(.75+.35*tw),0,Math.PI*2);
   ctx.fill();
   if(s.r>1.18&&tw>.8){
    ctx.strokeStyle='rgba('+color.join(',')+','+(.24*tw)+')';
    ctx.lineWidth=.55;
    ctx.beginPath();
    ctx.moveTo(x-3.5,s.y);ctx.lineTo(x+3.5,s.y);
    ctx.moveTo(x,s.y-3.5);ctx.lineTo(x,s.y+3.5);
    ctx.stroke();
   }
  }
 }

 function frame(now){
  if(!visible){raf=0;return;}
  if(!last)last=now;
  time+=Math.min(.05,(now-last)/1000);last=now;
  paint();raf=requestAnimationFrame(frame);
 }
 function start(){
  if(reduced){paint();return;}
  if(!raf&&visible){last=0;raf=requestAnimationFrame(frame);}
 }
 function stop(clear=false){
  if(raf){cancelAnimationFrame(raf);raf=0;}
  if(clear)ctx.clearRect(0,0,w,h);
 }

 const observer=new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  if(visible)start();
  else stop(true);
 },{threshold:0});
 observer.observe(hero);

 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)stop();
  else start();
 });
 window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('orientationchange',()=>setTimeout(resize,160),{passive:true});
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(hero);
 new MutationObserver(()=>paint()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','dir']});

 resize();start();
})();

const root=document.documentElement;
const languageButton=document.getElementById('languageToggle');
const themeButton=document.getElementById('themeToggle');
const savedLanguage = localStorage.getItem('digicore-language');
let language = savedLanguage === 'fa' || savedLanguage === 'en' ? savedLanguage : 'en';
let languageManuallyChanged = false;
function applyLanguage(next, persist = true){
 language=next;
 root.lang=next;
 root.dir=next==='fa'?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(el=>{
  const key=el.dataset.i18n;
  if(translations[next][key])el.innerHTML=translations[next][key];
 });
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
  const key=el.dataset.i18nAria;
  if(translations[next][key])el.setAttribute('aria-label',translations[next][key]);
 });
 const siteSearchInput=document.getElementById('siteSearchInput');
 if(siteSearchInput){
  siteSearchInput.placeholder=translations[next].searchPlaceholder;
  siteSearchInput.setAttribute('aria-label',translations[next].searchPlaceholder);
 }
 if(languageButton){languageButton.innerHTML=next==='fa'?'<span class="language-flag" aria-hidden="true">🇮🇷</span>':'<span class="language-flag" aria-hidden="true">🇺🇸</span>';languageButton.setAttribute('aria-label',next==='fa'?'تغییر زبان':'Switch language');languageButton.title=next==='fa'?'تغییر زبان':'Switch language';}
 document.title='DigiCore - Personal Brand';
 if(persist)localStorage.setItem('digicore-language',next);
 if(typeof renderSiteSearch==='function'&&siteSearchInput?.value.trim())renderSiteSearch(siteSearchInput.value);
}
function animateLanguage(next){
 if(next===language)return;
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){applyLanguage(next);return;}
 document.body.classList.add('language-switching');
 window.setTimeout(()=>{applyLanguage(next);requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('language-switching')))},155);
}
function getAutomaticTheme(){
 const localHour=new Date().getHours();
 return localHour>=7&&localHour<19?'light':'dark';
}
function applyTheme(next){root.dataset.theme=next;themeButton.innerHTML=next==='light'?"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z\"/></svg>":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>";themeButton.setAttribute('aria-label',next==='dark'?'Switch to light theme':'Switch to dark theme');themeButton.title=next==='dark'?'Light mode':'Dark mode';localStorage.setItem('digicore-theme',next)}
function animateTheme(next){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate){applyTheme(next);return;}
 const oldBackground=getComputedStyle(root).getPropertyValue('--bg').trim();
 const rect=themeButton.getBoundingClientRect();
 const x=rect.left+rect.width/2;
 const y=rect.top+rect.height/2;
 const width=Math.max(root.clientWidth,window.innerWidth);
 const height=Math.max(root.clientHeight,window.innerHeight);
 const radius=Math.hypot(Math.max(x,width-x),Math.max(y,height-y))+48;
 const layer=document.createElement('div');
 layer.className='theme-reveal-layer';
 layer.setAttribute('aria-hidden','true');
 layer.style.background=next==='dark'?'#090e1b':'#f4f6fb';
 root.classList.add('theme-switching');
 root.style.backgroundColor=oldBackground;
 applyTheme(next);
 document.body.appendChild(layer);
 const finish=()=>{
  if(layer.isConnected)layer.remove();
  root.style.removeProperty('background-color');
  root.classList.remove('theme-switching');
 };
 try{
  const animation=layer.animate(
   {clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${radius}px at ${x}px ${y}px)`]},
   {duration:760,easing:'cubic-bezier(.2,.72,.18,1)',fill:'forwards'}
  );
  animation.onfinish=finish;
  animation.oncancel=finish;
 }catch{finish();}
}
languageButton.addEventListener('click',()=>{languageManuallyChanged=true;animateLanguage(language==='en'?'fa':'en')});
themeButton.addEventListener('click',()=>animateTheme(root.dataset.theme==='light'?'dark':'light'));

/* Private, indexed-first search with a lightweight local smart fallback */
(function initDigiCoreSearch(){
 const overlay=document.getElementById('siteSearchOverlay');
 // Reparent the overlay directly under body so no page wrapper can constrain its fixed viewport.
 if(overlay&&overlay.parentElement!==document.body)document.body.appendChild(overlay);
 const dialog=overlay?.querySelector('.site-search-dialog');
 const openButton=document.getElementById('searchOpenButton');
 const closeButton=document.getElementById('searchCloseButton');
 const form=document.getElementById('siteSearchForm');
 const input=document.getElementById('siteSearchInput');
 const results=document.getElementById('siteSearchResults');
 if(!overlay||!dialog||!openButton||!closeButton||!form||!input||!results)return;

 let returnFocus=null;
 let savedScrollY=0;
 let previousBodyStyles=null;
 const t=()=>translations[language]||translations.en;
 const normalize=value=>String(value||'')
  .normalize('NFKC')
  .toLocaleLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640]/g,'')
  .replace(/[يى]/g,'ی')
  .replace(/ك/g,'ک')
  .replace(/[\u200c\u200f\u200e]/g,' ')
  .replace(/[^\p{L}\p{N}]+/gu,' ')
  .trim()
  .replace(/\s+/g,' ');
 const words=value=>normalize(value).split(' ').filter(Boolean);
 const textOf=(el,selector)=>el.querySelector(selector)?.textContent?.trim()||'';
 const cleanDescription=el=>[...el.querySelectorAll('p')]
  .map(node=>node.textContent.trim())
  .filter(value=>value&&!/^lorem ipsum/i.test(value))
  .join(' ');

 function categoryLabel(category){
  const key={about:'searchCategoryAbout',skills:'searchCategorySkills',work:'searchCategoryWork',contact:'searchCategoryContact'}[category];
  return t()[key]||category.toUpperCase();
 }
 function buildIndex(){
  const entries=[];
  const add=(entry)=>entries.push({
   title:entry.title||'',
   description:entry.description||'',
   keywords:entry.keywords||'',
   category:entry.category||'work',
   target:entry.target,
   aliases:entry.aliases||''
  });
  const hero=document.getElementById('about');
  if(hero)add({
   title:textOf(hero,'h1'),
   description:textOf(hero,'.hero-subtitle'),
   keywords:[textOf(hero,'.eyebrow'),'creator','personal brand','درباره','فناوری','خلاقیت'].join(' '),
   category:'about',target:hero,
   aliases:'about biography profile creator technology design ideas digital experiences درباره من معرفی فناوری طراحی ایده تجربه دیجیتال'
  });
  document.querySelectorAll('.skill-item').forEach(item=>add({
   title:textOf(item,'h3'),
   description:item.querySelector('.skill-meta span')?.textContent||'',
   keywords:'programming code coding skill development برنامه نویسی کدنویسی مهارت فنی',
   category:'skills',target:item,
   aliases:'python css html javascript programming coding skills برنامه نویسی توسعه وب'
  }));
  document.querySelectorAll('.tile').forEach(item=>add({
   title:textOf(item,'h3'),
   description:cleanDescription(item),
   keywords:[item.dataset.search||'',textOf(item,'.tile-tag'),item.querySelector('img')?.alt||''].join(' '),
   category:'work',target:item,
   aliases:'portfolio project work ideas exploration نمونه کار پروژه ایده تجربه'
  }));
  document.querySelectorAll('.contact-item').forEach(item=>add({
   title:item.textContent.trim(),
   description:item.getAttribute('href')||'',
   keywords:'contact connect email social telegram  ارتباط تماس ایمیل شبکه اجتماعی',
   category:'contact',target:item,
   aliases:'get in touch التواصل ارتباط با ما راه ارتباطی تماس'
  }));
  return entries.filter(item=>item.title&&item.target);
 }

 const synonymGroups=[
  {terms:['programming','coding','code','developer','برنامه نویسی','کدنویسی','توسعه دهنده','مهارت فنی'],tags:['python','css','html','javascript','programming','skills','code','coding','برنامه نویسی','مهارت']},
  {terms:['web','website','internet','سایت','وب','وبسایت','اینترنت'],tags:['digital','technology','html','css','javascript','web','website','سایت','دیجیتال','فناوری']},
  {terms:['technology','tech','فناوری','تکنولوژی'],tags:['technology','systems','future','digital','فناوری','تکنولوژی']},
  {terms:['design','creative','creativity','art','طراحی','خلاقیت','هنر'],tags:['design','visual','creative','digital','process','art','طراحی','خلاقیت','بصری']},
  {terms:['study','learn','learning','education','research','یادگیری','آموزش','مطالعه','پژوهش'],tags:['learning','research','ideas','study','education','یادگیری','آموزش','مطالعه']},
  {terms:['contact','email','connect','تماس','ارتباط','ایمیل'],tags:['contact','email','connect','','telegram','تماس','ارتباط','ایمیل']},
  {terms:['future','beyond','possibilities','آینده','امکانات'],tags:['future','beyond','possibilities','screen','آینده','فراتر','امکانات']}
 ];
 function editDistance(a,b){
  if(a===b)return 0;
  if(!a.length)return b.length;
  if(!b.length)return a.length;
  let previous=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
   const current=[i];
   for(let j=1;j<=b.length;j++){
    current[j]=Math.min(current[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
   }
   previous=current;
  }
  return previous[b.length];
 }
 function smartSearch(query,index){
  const queryWords=words(query);
  if(!queryWords.length)return [];
  const expanded=new Set(queryWords);
  for(const group of synonymGroups){
   if(group.terms.some(term=>queryWords.some(word=>word===normalize(term)||word.includes(normalize(term))||normalize(term).includes(word)))){
    group.tags.forEach(tag=>expanded.add(normalize(tag)));
   }
  }
  return index.map(item=>{
   const corpus=normalize([item.title,item.description,item.keywords,item.aliases].join(' '));
   const corpusWords=words(corpus);
   let score=0;
   let matched=0;
   for(const word of queryWords){
    if(corpusWords.some(candidate=>candidate===word)){
     score+=3.2;matched++;
     continue;
    }
    if(corpusWords.some(candidate=>candidate.startsWith(word)||word.startsWith(candidate)&&word.length>3)){
     score+=2.1;matched++;
     continue;
    }
    if(word.length>=4){
     const close=corpusWords.some(candidate=>{
      if(Math.abs(candidate.length-word.length)>2)return false;
      const distance=editDistance(word,candidate);
      return distance<=1||(word.length>=7&&distance<=2&&distance/Math.max(word.length,candidate.length)<=.24);
     });
     if(close){score+=1.35;matched++;}
    }
   }
   const expandedMatches=[...expanded].filter(word=>!queryWords.includes(word)&&corpus.includes(word));
   score+=Math.min(3,expandedMatches.length*.9);
   if(matched>0&&matched===queryWords.length)score+=1.6;
   return {...item,score,matched,matchRatio:matched/queryWords.length};
  }).filter(item=>item.score>=1.15&&(item.matched>0||item.score>=1.8))
   .sort((a,b)=>b.score-a.score)
   .slice(0,6);
 }
 function createResultButton(item,mode){
  const button=document.createElement('button');
  button.type='button';
  button.className='site-search-result';
  button.setAttribute('role','listitem');
  const top=document.createElement('span');
  top.className='site-search-result-top';
  const label=document.createElement('span');
  label.className='site-search-result-category';
  label.textContent=categoryLabel(item.category);
  const marker=document.createElement('span');
  marker.className='site-search-result-arrow';
  marker.textContent='↗';
  top.append(label,marker);
  const title=document.createElement('strong');
  title.className='site-search-result-title';
  title.textContent=item.title;
  const description=document.createElement('span');
  description.className='site-search-result-description';
  description.textContent=item.description||item.keywords;
  button.append(top,title,description);
  button.addEventListener('click',()=>{
   closeSearch();
   if(item.target?.isConnected){
    item.target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
    item.target.classList.add('search-result-highlight');
    window.setTimeout(()=>item.target?.classList.remove('search-result-highlight'),1700);
   }
  });
  return button;
 }
 function renderGroup(label,note,items,mode){
  const group=document.createElement('section');
  group.className='site-search-group';
  const heading=document.createElement('div');
  heading.className='site-search-group-heading';
  const title=document.createElement('strong');
  title.textContent=label;
  heading.append(title);
  if(note){
   const caption=document.createElement('span');
   caption.textContent=note;
   heading.append(caption);
  }
  const list=document.createElement('div');
  list.className='site-search-result-list';
  list.setAttribute('role','list');
  items.forEach(item=>list.append(createResultButton(item,mode)));
  group.append(heading,list);
  return group;
 }
 window.renderSiteSearch=function(query){
  const value=normalize(query);
  results.replaceChildren();
  if(!value){
   const empty=document.createElement('p');
   empty.className='site-search-empty';
   empty.textContent=t().searchInitial;
   results.append(empty);
   return;
  }
  const index=buildIndex();
  const queryWords=words(value);
  const exact=index.map(item=>{
   const corpus=normalize([item.title,item.description,item.keywords,item.aliases].join(' '));
   const title=normalize(item.title);
   let score=0;
   if(corpus.includes(value))score+=120+(title.includes(value)?35:0);
   else if(queryWords.length&&queryWords.every(word=>words(corpus).some(candidate=>candidate===word||candidate.startsWith(word))))score+=85;
   else if(queryWords.length===1&&words(title).some(word=>word===queryWords[0]))score+=105;
   return {...item,score};
  }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,8);
  if(exact.length){
   results.append(renderGroup(t().searchExactLabel,'',exact,'index'));
   return;
  }
  const smart=smartSearch(value,index);
  if(smart.length){
   results.append(renderGroup(t().searchSmartLabel,t().searchSmartNote,smart,'smart'));
   return;
  }
  const empty=document.createElement('p');
  empty.className='site-search-empty';
  empty.textContent=t().searchNoResults;
  results.append(empty);
 };
 function openSearch(){
  if(!overlay.hidden)return;
  returnFocus=document.activeElement;
  savedScrollY=window.scrollY||window.pageYOffset||0;
  previousBodyStyles={
   position:document.body.style.position,
   top:document.body.style.top,
   left:document.body.style.left,
   right:document.body.style.right,
   width:document.body.style.width,
   overflow:document.body.style.overflow
  };
  overlay.hidden=false;
  overlay.style.position='fixed';
  overlay.style.inset='0';
  document.body.style.position='fixed';
  document.body.style.top=`-${savedScrollY}px`;
  document.body.style.left='0';
  document.body.style.right='0';
  document.body.style.width='100%';
  document.body.style.overflow='hidden';
  openButton.setAttribute('aria-expanded','true');
  input.value='';
  window.renderSiteSearch('');
  requestAnimationFrame(()=>input.focus());
 }
 function closeSearch(){
  if(overlay.hidden)return;
  overlay.hidden=true;
  if(previousBodyStyles){
   for(const [property,value] of Object.entries(previousBodyStyles)){
    document.body.style[property]=value;
   }
  }
  window.scrollTo(0,savedScrollY);
  openButton.setAttribute('aria-expanded','false');
  if(returnFocus?.isConnected)returnFocus.focus();
 }
 openButton.addEventListener('click',openSearch);
 closeButton.addEventListener('click',closeSearch);
 overlay.addEventListener('click',event=>{if(event.target===overlay)closeSearch();});
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const first=results.querySelector('.site-search-result');
  if(first)first.focus();
 });
 input.addEventListener('input',()=>window.renderSiteSearch(input.value));
 document.addEventListener('keydown',event=>{
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
   event.preventDefault();
   if(overlay.hidden)openSearch();
   else input.focus();
  }
  if(event.key==='Escape'&&!overlay.hidden){
   event.preventDefault();
   closeSearch();
  }
  if(event.key==='Tab'&&!overlay.hidden){
   const focusable=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled])')];
   if(!focusable.length)return;
   const first=focusable[0],last=focusable[focusable.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
})();
/* Smooth in-page navigation for the Contact island.
   Cross-page links keep their native navigation and existing page-load animation. */
(function initContactIslandScroll(){
 const contactLink=document.querySelector('.nav-island .nav-link[data-nav-key="navContact"]');
 const contactSection=document.getElementById('contact');
 if(!contactLink||!contactSection)return;
 contactLink.addEventListener('click',event=>{
  const target=new URL(contactLink.href,window.location.href);
  const sameDocument=target.origin===window.location.origin&&target.pathname===window.location.pathname;
  if(!sameDocument)return;
  event.preventDefault();
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.location.hash!=='#contact')history.pushState(null,'','#contact');
  contactSection.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  contactLink.blur();
 });
})();
/* Active state for the floating navigation island */
(function initIslandNavigation(){
 const links=[...document.querySelectorAll('.nav-island .nav-link')];
 if(!links.length)return;
 const sections=links
  .map(link=>({link,section:document.getElementById(link.dataset.section)}))
  .filter(item=>item.section);
 function setActive(key){
  for(const item of sections){
   const active=item.link.dataset.section===key;
   item.link.classList.toggle('is-active',active);
   if(active)item.link.setAttribute('aria-current','location');
   else item.link.removeAttribute('aria-current');
  }
 }
 let frame=0;
 function updateActive(){
  frame=0;
  const activationLine=Math.max(120,Math.min(window.innerHeight*.3,260));
  const currentSection=sections
   .map(item=>({key:item.link.dataset.section,top:item.section.getBoundingClientRect().top}))
   .filter(item=>item.top<=activationLine)
   .reduce((latest,item)=>!latest||item.top>latest.top?item:latest,null);
  const pageHeight=Math.max(
   document.documentElement.scrollHeight,
   document.body?.scrollHeight||0
  );
  const atPageEnd=window.scrollY+window.innerHeight>=pageHeight-24;
  setActive(atPageEnd?'contact':(currentSection?.key||'about'));
 }
 function scheduleUpdate(){
  if(frame)return;
  frame=requestAnimationFrame(updateActive);
 }
 links.forEach(item=>item.addEventListener('click',()=>{
  setActive(item.dataset.section);
  scheduleUpdate();
 }));
 window.addEventListener('scroll',scheduleUpdate,{passive:true});
 window.addEventListener('resize',scheduleUpdate,{passive:true});
 window.addEventListener('hashchange',scheduleUpdate);
 updateActive();
})();

async function initializeLanguage(){
 if(savedLanguage==='fa'||savedLanguage==='en'){
  applyLanguage(savedLanguage,false);
  return;
 }
 let countryCode=null;
 try{
  if(window.__digicoreInitialCountryPromise){
   countryCode=await window.__digicoreInitialCountryPromise;
  }
 }catch(error){}
 if(languageManuallyChanged)return;
 let initialLanguage;
 if(typeof countryCode==='string'&&/^[A-Z]{2}$/.test(countryCode)){
  initialLanguage=countryCode==='IR'?'fa':'en';
 }else{
  const browserLanguage=(navigator.languages&&navigator.languages[0]||navigator.language||'').toLowerCase();
  initialLanguage=browserLanguage.startsWith('fa')?'fa':'en';
 }
 applyLanguage(initialLanguage,true);
}

const savedTheme=localStorage.getItem('digicore-theme');
applyTheme(savedTheme==='light'||savedTheme==='dark'?savedTheme:getAutomaticTheme());
initializeLanguage();

/* Basic client-side friction against casual copying and image saving. */
(function protectSiteContent(){
  const editable = target => !!target?.closest?.('input, textarea, [contenteditable="true"]');
  document.addEventListener('contextmenu', event => {
    if (!editable(event.target)) event.preventDefault();
  }, true);
  document.addEventListener('copy', event => {
    if (!editable(event.target)) event.preventDefault();
  }, true);
  document.addEventListener('cut', event => {
    if (!editable(event.target)) event.preventDefault();
  }, true);
  document.addEventListener('selectstart', event => {
    if (!editable(event.target)) event.preventDefault();
  }, true);
  document.addEventListener('dragstart', event => {
    if (event.target?.closest?.('img, svg')) event.preventDefault();
  }, true);
  document.addEventListener('keydown', event => {
    if (editable(event.target)) return;
    const key = String(event.key || '').toLowerCase();
    if ((event.ctrlKey || event.metaKey) && ['c','x','s','u','p'].includes(key)) {
      event.preventDefault();
    }
  }, true);
  document.querySelectorAll('img').forEach(image => image.setAttribute('draggable', 'false'));
})();


/* Enforce the home-page copy restrictions in capture phase, including dynamically translated text. */
(function enforceHomeCopyRestrictions(){
  const isEditable = target => !!target?.closest?.('input, textarea, select, [contenteditable="true"]');
  const stop = event => {
    if (!isEditable(event.target)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };
  ['copy','cut','contextmenu','selectstart','dragstart'].forEach(type => {
    document.addEventListener(type, stop, true);
    window.addEventListener(type, stop, true);
  });
  document.addEventListener('keydown', event => {
    if (isEditable(event.target)) return;
    const key = String(event.key || '').toLowerCase();
    if ((event.ctrlKey || event.metaKey) && ['a','c','x','s','u','p'].includes(key)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  document.querySelectorAll('#top img').forEach(image => image.setAttribute('draggable','false'));
})();

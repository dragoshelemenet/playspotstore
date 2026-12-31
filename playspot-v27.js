/* PlaySpotStore V27 — Artificial baseline visitor counter disabled for legal & privacy compliance. */
(() => {
  'use strict';
  const section = document.getElementById('p26-visitors');
  if (section) section.remove();
})();

/* ==========================================================================
   PlaySpotStore Product Page Enhancement: 3D Flip Card & Liquid Glass Dropdowns
   ========================================================================== */
(() => {
  'use strict';
  function initProductDetail() {
    const detail = document.querySelector('.seo-detail');
    if (!detail) return;
    const imgWrap = detail.querySelector('.seo-detail-image');
    const img = imgWrap ? imgWrap.querySelector('img') : null;
    const descEl = detail.querySelector('.seo-detail-description');
    if (!imgWrap || !img) return;

    const isRu = document.documentElement.lang?.startsWith('ru');
    const tapText = isRu ? 'Нажми для описания' : 'Apasă pentru descriere';
    const flipBackText = isRu ? 'Назад к обложке ↺' : 'Înapoi la copertă ↺';
    const descTitle = isRu ? 'Описание игры' : 'Descriere joc';

    const descHTML = descEl ? descEl.innerHTML : '';

    // Create 3D Flip Card
    const flipCard = document.createElement('div');
    flipCard.className = 'p54-flip-card';
    flipCard.setAttribute('role', 'region');
    flipCard.setAttribute('aria-label', isRu ? '3D обложка и описание' : 'Copertă 3D și descriere');

    flipCard.innerHTML = `
      <div class="p54-flip-inner">
        <div class="p54-flip-front" title="${tapText}">
          <img src="${img.src}" alt="${img.alt}" loading="${img.loading || 'eager'}" decoding="async">
          <div class="p54-tap-hint" aria-hidden="true">
            <span class="p54-tap-icon">👆</span>
            <span>${tapText}</span>
          </div>
        </div>
        <div class="p54-flip-back">
          <div class="p54-flip-back-header">
            <h3 class="p54-flip-back-title">${descTitle}</h3>
            <button type="button" class="p54-flip-back-btn" aria-label="${flipBackText}">${flipBackText}</button>
          </div>
          <div class="p54-flip-back-body">${descHTML}</div>
        </div>
      </div>
    `;

    // Toggle flip on click
    flipCard.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      flipCard.classList.toggle('is-flipped');
    });

    // Replace image container contents with the 3D Flip Card
    imgWrap.innerHTML = '';
    imgWrap.appendChild(flipCard);

    // Keep original description for SEO bots while avoiding visual duplication on page
    if (descEl) {
      descEl.style.display = 'none';
    }

    // Wrap specs & catalog facts in a Liquid Glass accordion
    const facts = detail.querySelector('.p40-product-facts');
    if (facts && !facts.closest('details')) {
      const acc = document.createElement('details');
      acc.className = 'p54-prod-accordion';
      acc.innerHTML = `
        <summary class="p54-prod-summary">
          <span class="p54-prod-sum-left"><span class="p54-prod-sum-icon">🎮</span> <span>${isRu ? 'Характеристики и код в каталоге' : 'Specificații & Cod catalog'}</span></span>
          <span class="p54-prod-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></span>
        </summary>
        <div class="p54-prod-content"></div>
      `;
      facts.parentNode.insertBefore(acc, facts);
      acc.querySelector('.p54-prod-content').appendChild(facts);
    }

    // Wrap editorial impressions in accordion
    const editorial = detail.querySelector('.p42-editorial');
    if (editorial && !editorial.closest('details')) {
      const acc = document.createElement('details');
      acc.className = 'p54-prod-accordion';
      const h2 = editorial.querySelector('h2');
      const title = h2 ? h2.textContent : (isRu ? 'Впечатление от геймплея' : 'Impresie editorială de gameplay');
      if (h2) h2.remove();
      acc.innerHTML = `
        <summary class="p54-prod-summary">
          <span class="p54-prod-sum-left"><span class="p54-prod-sum-icon">🎯</span> <span>${title}</span></span>
          <span class="p54-prod-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></span>
        </summary>
        <div class="p54-prod-content"></div>
      `;
      editorial.parentNode.insertBefore(acc, editorial);
      acc.querySelector('.p54-prod-content').appendChild(editorial);
    }

    // Wrap delivery info in accordion
    const fulfilment = detail.querySelector('.p44-fulfilment');
    if (fulfilment && !fulfilment.closest('details')) {
      const acc = document.createElement('details');
      acc.className = 'p54-prod-accordion';
      acc.innerHTML = `
        <summary class="p54-prod-summary">
          <span class="p54-prod-sum-left"><span class="p54-prod-sum-icon">🚚</span> <span>${isRu ? 'Доставка и получение в Кишинёве' : 'Livrare & Predare Chișinău'}</span></span>
          <span class="p54-prod-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></span>
        </summary>
        <div class="p54-prod-content"></div>
      `;
      fulfilment.parentNode.insertBefore(acc, fulfilment);
      acc.querySelector('.p54-prod-content').appendChild(fulfilment);
    }

    // Price disclaimer into inline (i) popover
    const pricebox = detail.querySelector('.seo-pricebox');
    if (pricebox) {
      const subtext = pricebox.querySelector('p');
      const labelSpan = pricebox.querySelector('span');
      if (subtext && labelSpan && !labelSpan.querySelector('.p54-info-tip')) {
        const tipText = subtext.textContent;
        subtext.style.display = 'none';
        const tipWrap = document.createElement('details');
        tipWrap.className = 'p54-info-tip';
        tipWrap.style.display = 'inline-block';
        tipWrap.style.verticalAlign = 'middle';
        tipWrap.style.marginLeft = '6px';
        tipWrap.innerHTML = `
          <summary class="p54-info-btn" aria-label="Info" style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;font-size:11px;border-radius:50%;background:rgba(52,255,184,0.15);border:1px solid rgba(52,255,184,0.4);color:#34ffb8;cursor:pointer;">i</summary>
          <div class="p54-info-popover" role="note" style="min-width:210px;font-size:12px;position:absolute;z-index:10;background:rgba(6,20,26,0.95);border:1px solid rgba(52,255,184,0.3);padding:8px 12px;border-radius:10px;color:#d1ece2;"><p style="margin:0;">${tipText}</p></div>
        `;
        labelSpan.appendChild(tipWrap);
      }
    }
  }

  function initFooterCredit() {
    const seoFooter = document.querySelector('.seo-footer-inner');
    if (seoFooter && !seoFooter.querySelector('.p54-wsod-credit')) {
      const isRu = document.documentElement.lang?.startsWith('ru');
      const sep = document.createElement('span');
      sep.textContent = '·';
      const wrap = document.createElement('span');
      wrap.innerHTML = isRu
        ? 'Сайт и SEO: <a href="https://www.wsod.cloud" target="_blank" rel="nofollow noopener" class="p54-wsod-credit">www.wsod.cloud</a>'
        : 'Website &amp; SEO de <a href="https://www.wsod.cloud" target="_blank" rel="nofollow noopener" class="p54-wsod-credit">www.wsod.cloud</a>';
      seoFooter.appendChild(sep);
      seoFooter.appendChild(wrap);
    }
  }

  const runAll = () => {
    initProductDetail();
    initFooterCredit();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAll);
  } else {
    runAll();
  }
})();

/* PLAYSPOT-DELIVERY-TIP-JS-START */
(function(){
  var tips = document.querySelectorAll('details.seo-delivery-tip');
  if (!tips.length) return;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  tips.forEach(function(tip){
    if (fine) {
      var timer = 0;
      tip.addEventListener('pointerenter', function(){ if (timer) { clearTimeout(timer); timer = 0; } tip.setAttribute('open', ''); });
      tip.addEventListener('pointerleave', function(){ timer = setTimeout(function(){ tip.removeAttribute('open'); }, 180); });
    }
  });
  document.addEventListener('click', function(e){
    tips.forEach(function(tip){ if (tip.open && !tip.contains(e.target)) tip.removeAttribute('open'); });
  });
})();
/* PLAYSPOT-DELIVERY-TIP-JS-END */


// Analytics and session replay are off until a visitor chooses each purpose.
(() => {
  const {site, clarityId, policy} = {site:'playspot', clarityId:'zn9u7eomu3', policy:document.documentElement.lang.startsWith("ru") ? "/ru/confidentialitate.html" : "/confidentialitate.html"};
  const ru = document.documentElement.lang.toLowerCase().startsWith('ru');
  const en = site === 'killy';
  const key = site + '_privacy_v3';
  const legacy = site + '_cookie_consent_v2';
  const age = 180 * 86400000;
  const off = {stats:false, replay:false};
  const text = en ? {
    title:'Cookies and privacy', details:'Details', settings:'Cookie settings', reject:'Reject', accept:'Accept', save:'Save choices', withdraw:'Withdraw consent',
    body:'With your consent, we use cookies to measure visits and record interactions.',
    replay:'Session replay (Microsoft Clarity)'
  } : ru ? {
    title:'Файлы cookie и конфиденциальность', details:'Подробнее', settings:'Настройки cookie', reject:'Отклонить', accept:'Принять', save:'Сохранить выбор', withdraw:'Отозвать согласие',
    body:'С вашего согласия мы используем cookie для статистики и записи действий на сайте.',
    stats:'Статистика посещений (Pulse)', replay:'Запись сеансов (Microsoft Clarity)'
  } : {
    title:'Cookie-uri și confidențialitate', details:'Detalii', settings:'Setări cookie-uri', reject:'Refuz', accept:'Accept', save:'Salvez selecția', withdraw:'Retrag acordul',
    body:'Cu acordul dvs., folosim cookie-uri pentru statistici și înregistrarea interacțiunilor.',
    stats:'Statistici de vizitare (Pulse)', replay:'Reluarea sesiunilor (Microsoft Clarity)'
  };
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      if (v && typeof v.at === 'number' && Date.now() >= v.at && Date.now()-v.at < age &&
          typeof v.stats === 'boolean' && typeof v.replay === 'boolean') return v;
    } catch {}
    return null;
  }
  function clean() {
    try {
      for (const pair of document.cookie.split(';')) {
        const name = pair.split('=')[0].trim();
        if (!/^(_clck|_clsk|_ga(_.*)?|_gid|_gat|_gcl_au|_fb[pc]|_ttp)$/.test(name)) continue;
        for (const domain of ['', '; Domain='+location.hostname.replace(/^www\./,'')])
          document.cookie = name+'=; Max-Age=0; Path=/; SameSite=Lax'+domain;
      }
    } catch {}
  }
  function startStats() {
    const t = Date.now();
    let left = false, scroll = 0;
    function send(e,lb='') {
      if (!read()?.stats) return;
      let r = '';
      try { if (e==='view' && document.referrer) r=new URL(document.referrer).origin; } catch {}
      const body=JSON.stringify({s:site,consent:true,e,p:location.pathname,r,lb,
        d:e==='leave'?Math.round((Date.now()-t)/1000):0,sc:e==='leave'?scroll:0});
      fetch('https://wsod.cloud/api/public/pulse-hit',{method:'POST',body,credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
    }
    send('view');
    window.addEventListener('scroll',()=>{
      const height=document.documentElement.scrollHeight-innerHeight;
      if(height>0) scroll=Math.max(scroll,Math.min(100,Math.round(scrollY/height*100)));
    },{passive:true});
    function leave(){if(!left && Date.now()-t>=1000){left=true;send('leave');}}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();});
    window.addEventListener('pagehide',leave);
    document.addEventListener('click',e=>{
      const href=e.target.closest?.('a')?.getAttribute('href') || '';
      if(href.startsWith('tel:'))send('call','Telefon');
      else if(/wa\.me|whatsapp\.com/.test(href))send('lead','WhatsApp');
      else if(href.includes('instagram.com'))send('lead','Instagram');
      else if(href.includes('t.me/'))send('lead','Telegram');
    });
  }
  function startReplay() {
    if(!read()?.replay || !clarityId) return;
    document.querySelectorAll('form,input,textarea,select,[contenteditable], [class*="checkout"], [class*="cart"]').forEach(el=>el.setAttribute('data-clarity-mask','true'));
    window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments);};
    window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
    const s=document.createElement('script');
    s.async=true;s.referrerPolicy='no-referrer';
    s.src='https://www.clarity.ms/tag/'+encodeURIComponent(clarityId);
    document.head.append(s);
  }
  try {
    if(!localStorage.getItem(key) && localStorage.getItem(legacy)==='rejected')
      localStorage.setItem(key,JSON.stringify({...off,at:Date.now()}));
    localStorage.removeItem(legacy);
    if (!read()) localStorage.removeItem(key);
  } catch {}
  const footer = document.querySelector('.footer-legal,.footer-base') || document.querySelector('footer') || document.body;
  const settings = document.createElement('div');
  settings.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:6px auto;position:relative;font-size:14px';
  const btn = (label, action, flat=false) => {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label;
    b.style.cssText=flat?'background:none;border:0;text-decoration:underline;font:inherit;color:inherit;cursor:pointer;padding:6px':'min-height:40px;padding:8px 13px;border-radius:22px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;font:inherit;font-weight:600;white-space:normal';
    b.onclick=action;return b;
  };
  const openButton=btn(text.settings,openPanel,true);
  openButton.dataset.privacyOpen='';
  settings.append(openButton);
  const withdraw=btn(text.withdraw,()=>save(off),true);
  withdraw.dataset.withdraw='';
  settings.append(withdraw);
  footer.append(settings);
  const box=document.createElement('aside');
  box.setAttribute('aria-label',text.title);
  box.dataset.privacyPanel='';
  box.style.cssText='position:fixed;inset:auto 0 max(14px,env(safe-area-inset-bottom));box-sizing:border-box;margin:auto;width:min(690px,calc(100% - 24px));max-height:74dvh;overflow:auto;z-index:2147483640;padding:9px 10px 9px 20px;font-family:inherit;font-size:12.5px;line-height:1.4;letter-spacing:normal;text-align:left;background:linear-gradient(180deg,rgba(24,19,50,.9),rgba(14,11,32,.94));backdrop-filter:blur(22px) saturate(150%);-webkit-backdrop-filter:blur(22px) saturate(150%);color:#e2dff2;border:1px solid rgba(172,251,255,.26);border-radius:999px;box-shadow:0 16px 42px rgba(5,4,18,.58),inset 0 1px 0 rgba(172,251,255,.15);display:flex;align-items:center;justify-content:space-between;gap:10px 14px;flex-wrap:wrap';
  const copy=document.createElement('div');
  copy.style.cssText='flex:1 1 280px;min-width:0;color:inherit;font:inherit';
  const more=document.createElement('a');more.href=policy;more.textContent=text.details;
  more.style.cssText='color:#acfbff;text-decoration:underline;text-underline-offset:2px;font:inherit;font-weight:600';
  copy.append(text.body+' ',more);
  box.append(copy);
  const controls=document.createElement('div');
  controls.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:6px 16px;margin:4px 0';
  const fields={};
  if(!en) for(const name of ['stats','replay']){
    const label=document.createElement('label');
    label.style.cssText='display:flex;align-items:center;gap:7px;cursor:pointer;color:#fff;font:inherit';
    const input=document.createElement('input'); input.type='checkbox';input.name=name;
    input.style.cssText='margin:0;width:16px;height:16px;appearance:auto;flex:none;accent-color:#67e8f9';
    fields[name]=input;label.append(input,text[name]);controls.append(label);
  }
  const actions=document.createElement('div');
  actions.style.cssText='display:flex;flex-shrink:0;gap:6px;align-items:center;flex-wrap:wrap;margin-left:auto';
  const makeChoice=(label,action,kind)=>{
    const choice=btn(label,action);
    choice.dataset.choice=kind;
    const isAcc = kind === 'accept';
    choice.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 15px;white-space:nowrap;letter-spacing:normal;text-transform:none;border-radius:999px;cursor:pointer;font:inherit;font-size:12.5px;line-height:1;'+(isAcc?'background:linear-gradient(180deg,#a5f8ff,#38d6e8);color:#0b0918;border:1px solid transparent;font-weight:700':'background:rgba(172,251,255,.1);color:#d8fcff;border:1px solid rgba(172,251,255,.28);font-weight:600');
    actions.append(choice);
    return choice;
  };
  makeChoice(text.reject,()=>save(off),'reject');
  makeChoice(text.accept,()=>save({stats:!en,replay:true}),'accept');
  const custom=Object.keys(fields).length>0;
  const toggle=btn(en?'Settings':ru?'Настройки':'Setări',()=>expand(controls.hidden),true);
  toggle.style.cssText+=';font-size:12.5px;font-weight:600;line-height:1.35;letter-spacing:normal;color:#acfbff;text-underline-offset:2px;padding:2px 4px;text-transform:none';
  toggle.setAttribute('aria-controls','privacy-options');
  controls.id='privacy-options';
  controls.style.cssText='width:100%;gap:8px;margin:2px 0';
  if(custom)copy.append(' ',toggle);
  const apply=custom?makeChoice(text.save,()=>save({stats:fields.stats.checked,replay:fields.replay.checked}),'save'):null;
  function expand(show){
    toggle.setAttribute('aria-expanded',String(show));
    controls.hidden=!show;controls.style.display=show?'grid':'none';
    box.style.borderRadius=show||window.innerWidth<=680?'18px':'999px';
    box.style.padding=show||window.innerWidth<=680?'12px 16px':'9px 10px 9px 20px';
    if(apply){apply.hidden=!show;apply.style.display=show?'inline-flex':'none';}
  }
  box.append(controls,actions);
  function openPanel(detailed=true){
    const saved=read()||off;
    for(const name in fields) fields[name].checked=saved[name];
    expand(custom && Boolean(detailed));
    document.body.append(box);
    if(detailed)(fields.stats || actions.firstElementChild).focus({preventScroll:true});
  }
  let timer;
  function refresh(){
    const v=read();
    if (!v) {clean(); location.reload();return;}
    clearTimeout(timer);
    timer=setTimeout(refresh, Math.min(86400000,Math.max(30,v.at+age-Date.now())));
  }
  function activate(v){
    withdraw.hidden=!(v?.stats || v?.replay);
    withdraw.style.display=withdraw.hidden?'none':'inline-block';
    if (!v?.replay) clean();
    if (!v) {openPanel(false);return;}
    refresh();
    if (v.stats && !en) startStats();
    if (v.replay) startReplay();
  }
  function save(v){
    const was=read();
    box.remove();
    try {localStorage.setItem(key,JSON.stringify({...v,at:Date.now()}));}
    catch {try{localStorage.removeItem(key);}catch{} clean();if(was)location.reload();return;}
    if(was?.stats || was?.replay) {
      if(was.replay && !v.replay) window.clarity?.('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
      clean();location.reload();return;
    }
    activate(read());
  }
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null){clean();location.reload();}});
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
  document.querySelectorAll('[data-privacy-settings]').forEach(b=>b.addEventListener('click',openPanel));
  document.querySelectorAll('iframe[data-google-map]').forEach(frame=>{
    const alt=btn(ru?'Загрузить карту Google и передать IP-адрес Google':'Încarcă harta și transmite adresa IP către Google',()=>{
      frame.referrerPolicy='no-referrer';frame.src=frame.dataset.googleMap;alt.remove();
    });
    alt.style.cssText+=';position:absolute;inset:0;z-index:2;max-width:90%;height:max-content;margin:auto;background:#18231c;color:#fff';
    frame.after(alt);
  });
  activate(read());
})();

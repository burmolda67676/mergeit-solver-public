// ==UserScript==
// @name         v3.7.3 — MergeIt — помощник по базе
// @namespace    mergeit-local-helper
// @version      3.7.3
// @description  v3.7.3 · Мобильный интерфейс
// @match        https://mergeit.ru/app/*
// @match        https://*.mergeit.ru/app/*
// @run-at       document-idle
// @grant        none
// @updateURL    https://raw.githubusercontent.com/burmolda67676/mergeit-solver-public/main/updates/MergeIt_helper.meta.js
// @downloadURL  https://raw.githubusercontent.com/burmolda67676/mergeit-solver-public/main/updates/MergeIt_helper-v3.7.3.user.js
// @require      https://github.com/burmolda67676/mergeit-solver-public/releases/download/v3.7.2/MergeIt_helper-v3.7.2.user.js
// ==/UserScript==

(() => {
  'use strict';
  const panel = document.querySelector('#mergeit-helper-panel');
  if (!panel) return;
  for (const button of panel.querySelectorAll('button')) {
    if (button.textContent.includes('0:00–0:12')) button.remove();
  }
  if (!matchMedia('(max-width:600px)').matches || panel.dataset.mobile373 === 'true') return;
  panel.dataset.mobile373 = 'true';

  const style = document.createElement('style');
  style.textContent = `
    @media(max-width:600px){
      #mergeit-helper-panel{left:8px;right:8px;bottom:8px;width:auto;max-width:none;max-height:min(58vh,520px);max-height:min(58dvh,520px);overflow-y:auto;overscroll-behavior:contain;padding:10px 12px 12px;border-radius:18px}
      #mergeit-helper-panel .mi-disclaimer{display:none}
      #mergeit-helper-panel .mi-actions{grid-template-columns:1fr;gap:6px;margin-top:8px}
      #mergeit-helper-panel .mi-actions>.mi-download-source,#mergeit-helper-panel .mi-journal .mi-download-source{display:none!important}
      #mergeit-helper-panel .mi-downloads{display:grid;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid #ffffff20}
      #mergeit-helper-panel .mi-downloads>p{display:grid;gap:6px;margin:0}
      #mergeit-helper-panel .mi-downloads .mi-button{width:100%;min-height:34px;padding:7px;font-size:11px;overflow-wrap:anywhere;white-space:normal}
      #mergeit-helper-panel .mi-header{position:sticky;top:-6px;z-index:5;gap:3px;margin:-6px -8px 4px;padding:4px 8px;background:linear-gradient(145deg,#241e2aef,#13151ef2 70%);backdrop-filter:blur(14px);border-bottom:1px solid #ffffff12}
      #mergeit-helper-panel .mi-mark{width:30px;height:30px;border-radius:9px}
      #mergeit-helper-panel .mi-brand strong{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      #mergeit-helper-panel .mi-brand small{display:none}
      #mergeit-helper-panel .mi-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin:5px 0 7px;overflow:visible}
      #mergeit-helper-panel .mi-tabs button{min-width:0;min-height:32px;padding:6px 5px;font-size:11px;white-space:nowrap}
      #mergeit-helper-panel .mi-actions .mi-button{min-height:38px;padding:8px;font-size:11px}
      #mergeit-helper-panel .mi-status{min-height:38px;max-height:76px;padding:8px 10px;font-size:11px}
      #mergeit-helper-panel .mi-journal{margin-top:8px;padding-top:8px}
      #mergeit-helper-panel .mi-base-list{max-height:120px}
      #mergeit-helper-panel .mi-navigator input{width:100%}
      #mergeit-helper-panel[data-collapsed="true"]{left:auto!important;right:12px!important;top:auto!important;bottom:12px!important;width:54px!important;height:54px!important;min-height:54px;max-width:54px!important;max-height:54px!important;padding:5px!important;border-radius:50%!important;overflow:hidden}
      #mergeit-helper-panel[data-collapsed="true"] .mi-header{position:static;justify-content:center;gap:0;margin:0;padding:0;border:0;background:none;backdrop-filter:none;cursor:pointer}
      #mergeit-helper-panel[data-collapsed="true"] .mi-brand,#mergeit-helper-panel[data-collapsed="true"] .mi-header>.mi-icon{display:none!important}
      #mergeit-helper-panel[data-collapsed="true"] .mi-pet{width:42px;height:42px;overflow:visible}
      #mergeit-helper-panel[data-collapsed="true"] .mi-pet::before{content:"";position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border:2px solid #17141f;border-radius:50%;background:#ff91c7;box-shadow:0 0 10px #ff71bb}
      #mergeit-helper-panel[data-collapsed="false"]{left:auto;right:8px;top:auto;bottom:8px;width:min(46vw,230px);max-width:46vw}
    }`;
  panel.append(style);

  const header = panel.querySelector('.mi-header');
  const pet = panel.querySelector('.mi-pet');
  const collapse = header && [...header.querySelectorAll('button')].find(b => b.textContent.trim() === '−' || b.textContent.trim() === '+');
  if (!header || !pet || !collapse) return;
  panel.dataset.collapsed = 'true';
  collapse.textContent = '+';
  collapse.title = 'Развернуть';
  collapse.setAttribute('aria-label','Развернуть панель');
  collapse.setAttribute('aria-expanded','false');
  pet.title = 'Открыть помощник';
  pet.setAttribute('aria-label',pet.title);

  pet.addEventListener('click', event => {
    if (panel.dataset.collapsed !== 'true') return;
    event.preventDefault(); event.stopImmediatePropagation();
    collapse.click();
  }, true);
  collapse.addEventListener('click', () => setTimeout(() => {
    const closed = panel.dataset.collapsed === 'true';
    pet.title = closed ? 'Открыть помощник' : 'Погладить легенду';
    pet.setAttribute('aria-label',pet.title);
    if (closed) {
      panel.style.left=''; panel.style.top=''; panel.style.right=''; panel.style.bottom=''; panel.style.width='';
    } else {
      panel.style.left=''; panel.style.top=''; panel.style.right='8px'; panel.style.bottom='8px';
      panel.style.width=Math.min(innerWidth*.46,230)+'px'; panel.scrollTop=0;
    }
  },0));

  const actions = panel.querySelector('.mi-actions');
  if (actions) {
    const buttons = [...actions.querySelectorAll('button')];
    buttons.slice(2).forEach(button => button.classList.add('mi-download-source'));
  }
  const nav = panel.querySelector('.mi-navigator');
  const journalDownload = [...panel.querySelectorAll('.mi-journal button')].find(b => /Скачать журнал/.test(b.textContent));
  if (journalDownload) journalDownload.classList.add('mi-download-source');
  if (nav && !nav.querySelector('.mi-downloads')) {
    const downloads = document.createElement('div'); downloads.className='mi-downloads';
    const htmlRow = nav.querySelector('[data-action="download"]')?.parentElement;
    const courseDownload = [...nav.querySelectorAll('button')].find(b => /Скачать весь курс/.test(b.textContent));
    if (htmlRow) downloads.append(htmlRow);
    if (courseDownload) downloads.append(courseDownload);
    const baseDownload = [...panel.querySelectorAll('.mi-download-source')].find(b => /Скачать базу/.test(b.textContent));
    const shortcuts = [['↓ Скачать базу',baseDownload],['↓ Скачать журнал',journalDownload]];
    for (const [label,source] of shortcuts) if (source) {
      const button=document.createElement('button'); button.type='button'; button.className='mi-button'; button.textContent=label;
      button.onclick=()=>source.click(); downloads.append(button);
    }
    nav.append(downloads);
  }

  const version = [...panel.querySelectorAll('.mi-footer span')].find(e => /^v\d+\.\d+\.\d+/.test(e.textContent.trim()));
  if (version) version.textContent='v3.7.3';

  let drag;
  const clamp = () => {
    const rect=panel.getBoundingClientRect(), gap=8;
    panel.style.left=Math.max(gap,Math.min(rect.left,innerWidth-rect.width-gap))+'px';
    panel.style.top=Math.max(gap,Math.min(rect.top,innerHeight-rect.height-gap))+'px';
    panel.style.right='auto';panel.style.bottom='auto';
  };
  header.addEventListener('pointerdown',event=>{
    if(event.button!==0||event.target.closest('button'))return;
    const rect=panel.getBoundingClientRect(); drag={x:event.clientX-rect.left,y:event.clientY-rect.top};
    header.setPointerCapture(event.pointerId);event.preventDefault();event.stopImmediatePropagation();
  },true);
  header.addEventListener('pointermove',event=>{
    if(!drag)return;
    panel.style.width=Math.min(innerWidth*.46,230)+'px';
    panel.style.left=event.clientX-drag.x+'px';panel.style.top=event.clientY-drag.y+'px';
    panel.style.right='auto';panel.style.bottom='auto';clamp();
  },true);
  const stopDrag=()=>{
    if(!drag)return;drag=null;
    const rect=panel.getBoundingClientRect();
    try{localStorage.setItem('mergeit-helper-position-v1',JSON.stringify({left:rect.left,top:rect.top}));}catch{}
  };
  header.addEventListener('pointerup',stopDrag,true);
  header.addEventListener('pointercancel',stopDrag,true);
  window.addEventListener('resize',()=>{if(panel.dataset.collapsed==='false')clamp();});
})();

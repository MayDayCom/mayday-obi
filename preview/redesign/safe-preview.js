'use strict';
const dialog=document.querySelector('dialog');
document.querySelectorAll('[data-mock]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
document.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelectorAll('[data-theme]').forEach(b=>b.addEventListener('click',()=>{
 const n=b.dataset.theme;
 document.querySelectorAll('[data-theme]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.theme===n)));
 const hero=document.querySelector('#hero-screen'); if(hero){hero.src=`https://raw.githubusercontent.com/MayDayCom/mayday-obi/refs/heads/preview/web-redesign/preview/redesign/assets/pxl${n}-clock.png`;hero.alt=`PXL${n} ${b.dataset.name||b.querySelector('small')?.textContent||''} 실제 시계 화면`;}
 const name=document.querySelector('#theme-name');if(name)name.textContent=`PXL${n} · ${b.dataset.name}`;
}));

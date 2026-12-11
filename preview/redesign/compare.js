'use strict';
const frame=document.querySelector('iframe');const stage=document.querySelector('.stage');
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));frame.src=b.dataset.view+'.html';frame.title=b.dataset.view==='current'?'현재 첫 화면 · 설치 기능 없는 정적 사본':'새 디자인 · 설치 기능 없는 미리보기';}));
document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-size]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));stage.classList.toggle('galaxy',b.dataset.size==='galaxy');}));

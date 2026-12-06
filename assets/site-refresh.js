// Presentation only. Firmware installation stays in the original installer modules.
const themeButtons = [...document.querySelectorAll('[data-theme]')];
const screenButtons = [...document.querySelectorAll('[data-screen]')];
const heroImage = document.querySelector('#hero-screen');
let theme = 5, screen = 'clock';
const assetBase = new URL('.', import.meta.url);
const en = document.documentElement.lang === 'en';
const names = en ? {clock:'Clock',weather:'Weather',timer:'Timer',pomodoro:'Focus timer',market:'Stocks & crypto',youtube:'YouTube'} : {clock:'시계',weather:'날씨',timer:'타이머',pomodoro:'집중 타이머',market:'주식·코인',youtube:'유튜브'};
function render() {
  if (!heroImage) return;
  heroImage.src = new URL(`pxl${theme}-${screen}.png`, assetBase).href;
  heroImage.alt = `PXL${theme} · ${names[screen]}`;
  themeButtons.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.theme) === theme)));
  screenButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.screen === screen)));
  document.querySelectorAll('[data-gallery-image]').forEach(img => {
    img.src = new URL(`pxl${theme}-${img.dataset.galleryImage}.png`, assetBase).href;
    img.alt = `PXL${theme} · ${names[img.dataset.galleryImage]}`;
  });
  const current = document.querySelector('#selected-theme');
  if(current) current.textContent = `PXL${theme} · ${names[screen]}`;
}
themeButtons.forEach(b => b.addEventListener('click', () => { theme = Number(b.dataset.theme); render(); }));
screenButtons.forEach(b => b.addEventListener('click', () => { screen = b.dataset.screen; render(); }));
render();

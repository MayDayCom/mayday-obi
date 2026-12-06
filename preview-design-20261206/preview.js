const product=document.body.dataset.product;
let english=sessionStorage.getItem('mayday-preview-language')==='en';
let theme=5,screen='clock',mode='update',simulation=0;
const words=(ko,en)=>english?en:ko;
for(const el of document.querySelectorAll('[data-en]'))el.dataset.ko=el.textContent;
function language(){
 document.documentElement.lang=english?'en':'ko';
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=english?el.dataset.en:el.dataset.ko;
 document.querySelector('#language').textContent=english?'KOR':'ENG';
 sessionStorage.setItem('mayday-preview-language',english?'en':'ko');
 if(document.querySelector('#install-demo').open)updateDialog();
}
document.querySelector('#language').addEventListener('click',()=>{english=!english;language();});
function updateScreens(){
 const hero=document.querySelector('#hero-screen');
 if(!hero)return;
 hero.src=`assets/pxl${theme}-${screen}.png`;hero.alt=`PXL${theme} ${screen}`;
 for(const el of document.querySelectorAll('[data-theme]'))el.setAttribute('aria-pressed',String(Number(el.dataset.theme)===theme));
 for(const el of document.querySelectorAll('[data-screen]'))el.setAttribute('aria-pressed',String(el.dataset.screen===screen));
 for(const el of document.querySelectorAll('[data-gallery]')){el.src=`assets/pxl${theme}-${el.dataset.gallery}.png`;el.alt=`PXL${theme} ${el.dataset.gallery}`;}
}
for(const el of document.querySelectorAll('[data-theme]'))el.addEventListener('click',()=>{theme=Number(el.dataset.theme);updateScreens();});
for(const el of document.querySelectorAll('[data-screen]'))el.addEventListener('click',()=>{screen=el.dataset.screen;updateScreens();});
const dialog=document.querySelector('#install-demo'),confirm=document.querySelector('#demo-confirm'),run=document.querySelector('#run-demo');
function updateDialog(){
 const incoming=product==='obi'?'MAYDAY_OBI v1.11a':'MAYDAY_DESK v1.00o';
 const retained=product==='obi'?'app0 · MAYDAY_OBI v1.11a':'app0 · MAYDAY_DESK v1.00o';
 const target=product==='obi'?'app1 · MAYDAY_DESK v1.00m':'app1 · MAYDAY_OBI v1.11a';
 const rows=mode==='factory'?[[words('설치할 펌웨어','Firmware to install'),incoming]]:[
  [words('설치할 펌웨어','Firmware to install'),incoming],
  [words('교체될 펌웨어','Firmware to replace'),target],
  [words('유지될 펌웨어','Firmware to keep'),retained]
 ];
 document.querySelector('#firmware-rows').replaceChildren(...rows.map(([name,value])=>{const row=document.createElement('div');row.className='firmware-row';const label=document.createElement('span'),data=document.createElement('strong');label.textContent=name;data.textContent=value;row.append(label,data);return row;}));
 document.querySelector('#demo-note').textContent=mode==='factory'?words('최초 설치·복구 예시입니다. 기존 파티션과 설정이 덮어써질 수 있습니다.','Factory installation example. Existing partitions and settings may be overwritten.'):words('예시에서는 app0을 유지하고 app1의 펌웨어를 교체합니다. 실제 설치에서는 연결된 기기의 정보를 표시합니다.','This example keeps app0 and replaces app1. The live installer shows your connected device information.');
}
for(const el of document.querySelectorAll('[data-open-install]'))el.addEventListener('click',()=>{mode=el.dataset.openInstall;simulation++;confirm.checked=false;confirm.disabled=false;run.disabled=true;run.hidden=false;document.querySelector('#progress-area').hidden=true;document.querySelector('#done-message').hidden=true;updateDialog();dialog.showModal();});
confirm.addEventListener('change',()=>run.disabled=!confirm.checked);
for(const selector of ['#close-demo','#cancel-demo'])document.querySelector(selector).addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>simulation++);
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
run.addEventListener('click',()=>{
 const token=++simulation,start=performance.now();
 run.disabled=true;confirm.disabled=true;document.querySelector('#progress-area').hidden=false;
 document.querySelector('#progress-status').textContent=words('업데이트 화면 예시','Update interface example');
 const frame=now=>{
  if(token!==simulation)return;
  const progress=Math.min(100,(now-start)/22);
  document.querySelector('#demo-progress').value=progress;document.querySelector('#progress-number').textContent=progress.toFixed(1)+'%';
  if(progress<100)requestAnimationFrame(frame);else{
   run.hidden=true;document.querySelector('#done-message').hidden=false;
   document.querySelector('#done-message').textContent=words('미리보기가 완료되었습니다.','Preview complete.');
   document.querySelector('#progress-status').textContent=words('실제 기기는 변경되지 않았습니다.','No device was modified.');
  }
 };
 requestAnimationFrame(frame);
});
language();

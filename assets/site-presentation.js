// Presentation only: no firmware, USB, version, counters, or installation behavior.
const label=document.querySelector('#theme-name');
const picker=document.querySelector('.theme-picker');
function labelTheme(){
 const selected=picker?.querySelector('[aria-pressed="true"]');
 if(label&&selected)label.textContent=`PXL${selected.dataset.theme} · ${selected.dataset.name}`;
}
if(picker){new MutationObserver(labelTheme).observe(picker,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});labelTheme();}

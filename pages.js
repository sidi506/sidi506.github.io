(function(){
function $(i){return document.getElementById(i);}
var homeList=$('list'),modal=$('modal'),more=$('more');
if(!homeList||!modal)return;
var st=document.createElement('style');
st.textContent='#pv{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:500;background:#f1f5f2;overflow-y:auto}'+
'#pvbar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 12px;background:linear-gradient(145deg,#052f20,#075b35);color:#fff;border-bottom:3px solid #d6ad4b}'+
'#pvback{background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:12px;width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center}'+
'#pvtitle{font-size:17px;font-weight:800}'+
'.pvb{max-width:700px;margin:0 auto;padding:12px}'+
'#pv #list{display:block!important;max-width:700px;margin:0 auto;padding:12px}'+
'body.dark-mode #pv{background:#101a14}'+
'#toast{z-index:2000!important}';
document.head.appendChild(st);
var pv=document.createElement('div');
pv.id='pv';
pv.innerHTML='<div id="pvbar"><button id="pvback" aria-label="رجوع"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button><span id="pvtitle"></span></div><div class="pvb" id="pvbody"></div>';
document.body.appendChild(pv);
var pvb=pv.querySelector('.pvb');
var mode=null,ignore=false,inPop=false,popModal=false,adminIds=false;
function shown(e){return !!e&&(e.style.display==='block'||e.style.display==='flex');}
function ids(on){
if(on&&!adminIds){homeList.id='list-home';pvb.id='list';adminIds=true;}
else if(!on&&adminIds){pvb.id='pvbody';homeList.id='list';adminIds=false;}
}
function openPage(kind,title){
$('pvtitle').textContent=title||'';
if(mode===kind)return;
if(mode)hidePage(true);
mode=kind;
if(kind==='admin')ids(true);
pv.style.display='block';
pv.scrollTop=0;
document.body.style.overflow='hidden';
if(history.state&&history.state.mersaOverlay)history.replaceState({pv:1},'',location.href);
else history.pushState({pv:1},'',location.href);
}
function hidePage(silent){
if(!mode)return;
var wasAdmin=mode==='admin';
mode=null;
pv.style.display='none';
document.body.style.overflow='';
if(wasAdmin){ids(false);if(window.render)window.render();}
pvb.innerHTML='';
if(!silent&&history.state&&history.state.pv){ignore=true;history.back();}
}
window.MersaPages={open:openPage,close:hidePage};
$('pvback').onclick=function(){hidePage(false);};
window.addEventListener('popstate',function(){
popModal=shown(modal)||shown(more);
inPop=true;
setTimeout(function(){inPop=false;},0);
},true);
window.addEventListener('popstate',function(){
if(ignore){ignore=false;return;}
if(mode&&!popModal)hidePage(true);
});
var oc=window.closeModal;
if(typeof oc==='function'){
window.closeModal=function(){
if(shown(modal)){
oc.apply(this,arguments);
if(mode&&!inPop&&history.state&&history.state.mersaOverlay){ignore=true;history.back();}
return;
}
if(mode){hidePage(false);return;}
return oc.apply(this,arguments);
};
}
var os=window.openStore;
if(typeof os==='function'){
window.openStore=async function(){
await os.apply(this,arguments);
var mb=$('modalbody');
if(!mb||!shown(modal)||mb.innerHTML.indexOf('منتجات المتجر')<0)return;
var html=mb.innerHTML;
mb.innerHTML='';
modal.style.display='none';
openPage('store','المتجر');
pvb.innerHTML=html;
var h=pvb.querySelector('h2');
if(h)$('pvtitle').textContent=h.textContent.trim();
pv.scrollTop=0;
};
}
var oa=window.openAdmin;
if(typeof oa==='function'){
window.openAdmin=function(){
openPage('admin','لوحة المدير');
return oa.apply(this,arguments);
};
}
var orr=window.render;
if(typeof orr==='function'){
window.render=function(){
if(adminIds){
ids(false);
try{orr.apply(this,arguments);}finally{ids(true);}
}else{
orr.apply(this,arguments);
}
};
}
function lum(c){
var m=c.match(/\d+(\.\d+)?/g);
if(!m||m.length<3)return null;
if(m.length>3&&parseFloat(m[3])<0.5)return null;
return (m[0]*299+m[1]*587+m[2]*114)/1000;
}
function fixC(){
pvb.querySelectorAll('button,a').forEach(function(el){
var cs=getComputedStyle(el);
var bg=lum(cs.backgroundColor);
if(bg===null)return;
var fg=lum(cs.color);
if(fg!==null&&Math.abs(bg-fg)<90){
el.style.setProperty('color',bg>150?'#1b2b21':'#ffffff','important');
}
});
}
new MutationObserver(fixC).observe(pvb,{childList:true,subtree:true});
})();

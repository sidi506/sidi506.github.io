(function(){
var modal=document.getElementById('modal');
if(!modal)return;
var box=modal.querySelector('.box');
if(!box)return;
var st=document.createElement('style');
st.textContent='#pgbar{display:none}'+
'body.page-mode #modal{padding:0}'+
'body.page-mode #modal .box{width:100%;max-width:700px;max-height:none;min-height:100%;overflow:visible;border-radius:0;margin:0 auto;box-shadow:none;background:transparent;padding:0 12px 24px}'+
'body.dark-mode.page-mode #modal .box{background:transparent!important}'+
'body.page-mode #modal .box>button.x{display:none}'+
'body.page-mode #pgbar{display:flex;position:sticky;top:0;z-index:3;align-items:center;gap:10px;padding:10px 12px;margin:0 -12px 12px;background:linear-gradient(145deg,#052f20,#075b35);color:#fff;border-bottom:3px solid #d6ad4b}'+
'#pgback{width:40px;height:40px;padding:0;margin:0;border-radius:12px;background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center}'+
'#pgtitle{font-size:17px;font-weight:800}'+
'html[dir="ltr"] #pgback svg{transform:scaleX(-1)}'+
'#pv .pvb button[onclick="closeModal()"]{display:none}';
document.head.appendChild(st);
var bar=document.createElement('div');
bar.id='pgbar';
bar.innerHTML='<button id="pgback" type="button" aria-label="رجوع"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></button><span id="pgtitle"></span>';
box.insertBefore(bar,box.firstChild);
var on=false,ignore=false,inPop=false,wasBlock=false;
function shown(){return modal.style.display==='block'||modal.style.display==='flex';}
function enter(t){
document.getElementById('pgtitle').textContent=t;
if(on)return;
on=true;
document.body.classList.add('page-mode');
history.pushState({pg:1},'',location.href);
}
function leave(){
if(!on)return;
on=false;
document.body.classList.remove('page-mode');
}
new MutationObserver(function(){if(!shown())leave();}).observe(modal,{attributes:true,attributeFilter:['style']});
document.getElementById('pgback').onclick=function(){
var s=history.state;
if(s&&(s.pg||s.mersaOverlay)){history.back();}
else{window.closeModal();}
};
var oc=window.closeModal;
if(typeof oc==='function'){
window.closeModal=function(){
var was=on;
var r=oc.apply(this,arguments);
if(was&&!inPop&&history.state&&history.state.pg){ignore=true;history.back();}
return r;
};
}
window.addEventListener('popstate',function(){
wasBlock=modal.style.display==='block';
inPop=true;
setTimeout(function(){inPop=false;},0);
},true);
window.addEventListener('popstate',function(){
if(ignore){ignore=false;return;}
if(on&&shown()&&!wasBlock){window.closeModal();}
});
['openSellerDashboard','openMyStore'].forEach(function(n){
var o=window[n];
if(typeof o!=='function')return;
window[n]=function(){
if(typeof user!=='undefined'&&user)enter('لوحة متجري');
return o.apply(this,arguments);
};
});
})();

(function(){
if(typeof sb==='undefined'||typeof window.render!=='function')return;

var X={
ar:{t:'توصيل',on:'التوصيل متوفر',chk:'يوجد توصيل لهذا المنتج'},
fr:{t:'Livraison',on:'Livraison disponible',chk:'Livraison disponible pour ce produit'},
en:{t:'Delivery',on:'Delivery available',chk:'Delivery available for this product'}
};
function lg(){var l=document.documentElement.lang;return X[l]?l:'ar';}
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var TRUCK='<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>';

var st=document.createElement('style');
st.textContent=
'.dl{display:flex;align-items:center;gap:10px;background:#f7faf7;border:1px solid #e5ece6;border-radius:12px;padding:12px;margin:8px 0;font-weight:700;color:#075b35;cursor:pointer}'+
'.box .dl input{width:20px;height:20px;padding:0;margin:0;flex:0 0 20px;accent-color:#075b35}'+
'.ctag.ct-del{background:#0f6e56;color:#fff;display:inline-flex;align-items:center;gap:4px}'+
'.dlbox{display:flex;align-items:center;gap:8px;background:#e6f6ec;color:#0a7d3b;border-radius:12px;padding:10px 12px;font-weight:700;font-size:14px;margin:6px 0}'+
'#dlOnly{display:flex;align-items:center;justify-content:center;gap:4px}'+
'body.dark-mode .dl{background:#26382c;border-color:#405746;color:#9fd8b4}'+
'body.dark-mode .dlbox{background:#26382c;color:#9fd8b4}';
document.head.appendChild(st);

var delOnly=false;
var orr=window.render;
window.render=function(){
if(delOnly&&Array.isArray(products)){
var orig=products;
products=orig.filter(function(p){return p.delivery;});
try{orr.apply(this,arguments);}finally{products=orig;}
}else{
orr.apply(this,arguments);
}
};

function dlBtn(){
var r=document.getElementById('ltRow');
if(!r)return;
var b=r.querySelector('#dlOnly');
if(!b){
b=document.createElement('button');
b.type='button';
b.id='dlOnly';
r.appendChild(b);
}
b.className=delOnly?'on':'';
b.innerHTML=svg(TRUCK,14)+X[lg()].t;
}
var row=document.getElementById('ltRow');
if(row){
row.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('#dlOnly');
if(!b)return;
e.stopPropagation();
delOnly=!delOnly;
b.classList.toggle('on',delOnly);
window.render();
},true);
new MutationObserver(dlBtn).observe(row,{childList:true});
}

function form(){
var m=document.getElementById('modalbody');
if(!m)return;
var f=m.querySelector('form[onsubmit^="addProduct"]');
if(!f||f.getAttribute('data-dl'))return;
f.setAttribute('data-dl','1');
var html='<label class="dl"><input type="checkbox" name="pdelivery">'+svg(TRUCK,20)+'<span>'+X[lg()].chk+'</span></label>';
var lab=f.querySelector('label');
if(lab){lab.insertAdjacentHTML('beforebegin',html);}
else{
var btn=f.querySelector('button');
if(btn)btn.insertAdjacentHTML('beforebegin',html);
else f.insertAdjacentHTML('beforeend',html);
}
}

function details(){
var m=document.getElementById('modalbody');
if(!m)return;
var pd=m.querySelector('.product-details');
if(!pd||pd.getAttribute('data-dld'))return;
var b=pd.querySelector('button[onclick^="shareProduct("]');
if(!b||typeof products==='undefined'||!Array.isArray(products))return;
var mm=(b.getAttribute('onclick')||'').match(/shareProduct\('([^']+)'\)/);
if(!mm)return;
var p=products.find(function(q){return String(q.id)===mm[1];});
if(!p)return;
pd.setAttribute('data-dld','1');
if(!p.delivery)return;
var pl=pd.querySelector('.place');
var html='<div class="dlbox">'+svg(TRUCK,18)+X[lg()].on+'</div>';
if(pl)pl.insertAdjacentHTML('afterend',html);
else pd.insertAdjacentHTML('afterbegin',html);
}

function decorate(root){
if(!root||typeof products==='undefined'||!Array.isArray(products))return;
var x=X[lg()];
root.querySelectorAll('.item').forEach(function(it){
if(it.getAttribute('data-dlc')||!it.getAttribute('data-cb'))return;
var m=(it.getAttribute('onclick')||'').match(/openProduct\('([^']+)'\)/);
if(!m)return;
var p=products.find(function(q){return String(q.id)===m[1];});
if(!p)return;
it.setAttribute('data-dlc','1');
if(!p.delivery)return;
var tg=it.querySelector('.ctags');
if(tg){
tg.insertAdjacentHTML('beforeend','<span class="ctag ct-del">'+svg(TRUCK,12)+x.t+'</span>');
}else{
var pr=it.querySelector('.price');
if(pr)pr.insertAdjacentHTML('afterend','<div class="dlbox" style="font-size:12px;padding:5px 9px;display:inline-flex">'+svg(TRUCK,13)+x.t+'</div>');
}
});
}

var homeList=document.getElementById('list');
var pv=document.getElementById('pv');
var pend=false;
function schedule(){
if(pend)return;
pend=true;
requestAnimationFrame(function(){
pend=false;
decorate(homeList);
decorate(pv);
});
}
[homeList,pv].forEach(function(el){
if(el)new MutationObserver(schedule).observe(el,{childList:true,subtree:true});
});

var mb=document.getElementById('modalbody');
if(mb)new MutationObserver(function(){form();details();}).observe(mb,{childList:true,subtree:true});

var of=sb.from;
sb.from=function(t){
var q=of.apply(sb,arguments);
if(t==='products'){
var oi=q.insert;
q.insert=function(v){
try{
var f=document.querySelector('#modalbody form[data-dl]');
if(f&&v&&!Array.isArray(v)){
var c=f.elements['pdelivery'];
if(c&&c.checked)v.delivery=true;
}
}catch(e){}
return oi.apply(this,[v].concat(Array.prototype.slice.call(arguments,1)));
};
}
return q;
};

dlBtn();
form();
schedule();
})();

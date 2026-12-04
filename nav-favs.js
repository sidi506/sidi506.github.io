(function(){
var K='mersa-favs';
var L={
ar:{h:'الرئيسية',f:'المفضلة',s:'المتاجر',a:'إضافة',u:'حسابي',t:'المفضلة',e:'لا توجد مفضلات بعد. اضغط على القلب في أي منتج لحفظه هنا.',ad:'أُضيف إلى المفضلة',rm:'أُزيل من المفضلة',ld:'جارٍ التحميل...'},
fr:{h:'Accueil',f:'Favoris',s:'Boutiques',a:'Ajouter',u:'Compte',t:'Favoris',e:"Aucun favori pour le moment. Touchez le cœur d'un produit pour l'enregistrer ici.",ad:'Ajouté aux favoris',rm:'Retiré des favoris',ld:'Chargement...'},
en:{h:'Home',f:'Favorites',s:'Stores',a:'Add',u:'Account',t:'Favorites',e:'No favorites yet. Tap the heart on any product to save it here.',ad:'Added to favorites',rm:'Removed from favorites',ld:'Loading...'}
};
var P={
home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/>',
user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
};
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
function lg(){var l=document.documentElement.lang;return L[l]?l:'ar';}

var cache=null;
function favs(){
if(cache)return cache;
try{var a=JSON.parse(localStorage.getItem(K)||'[]');cache=Array.isArray(a)?a.map(String):[];}
catch(e){cache=[];}
return cache;
}
function save(a){
cache=a;
try{localStorage.setItem(K,JSON.stringify(a));}catch(e){}
}

var st=document.createElement('style');
st.textContent=
'body{padding-bottom:calc(76px + env(safe-area-inset-bottom))}'+
'#more{z-index:700!important}'+
'#pv .pvb{padding-bottom:96px}'+
'.mnav{position:fixed;left:0;right:0;bottom:0;z-index:600;display:flex;align-items:flex-end;justify-content:space-around;background:#fff;border-top:1px solid #e5ece6;box-shadow:0 -4px 16px rgba(5,47,32,.08);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}'+
'.mnav.hide{display:none}'+
'.mn{flex:1;background:none;border:0;padding:6px 0 2px;margin:0;display:flex;flex-direction:column;align-items:center;gap:2px;color:#7a857e}'+
'.mn small{font-size:11px;font-weight:700}'+
'.mn.on{color:#075b35}'+
'.mn-add{flex:0 0 68px;background:none;border:0;padding:0;margin:-26px 0 0}'+
'.mn-add span{display:flex;align-items:center;justify-content:center;width:56px;height:56px;margin:0 auto;border-radius:50%;background:linear-gradient(135deg,#064d2b,#0a7d3b);color:#fff;border:4px solid #f1f5f2;box-shadow:0 4px 12px rgba(5,77,43,.35)}'+
'.item{position:relative}'+
'.fav{position:absolute;top:14px;inset-inline-end:14px;width:34px;height:34px;padding:0;margin:0;border:0;border-radius:50%;background:#fff;color:#6b756f;box-shadow:0 2px 8px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;z-index:2}'+
'.fav.on{color:#e0245e}'+
'.fav.on svg{fill:currentColor}'+
'.favgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'+
'.favempty{text-align:center;color:#6b756f;padding:60px 20px;line-height:1.9}'+
'.favempty svg{color:#c9d3cc;margin-bottom:8px}'+
'body.dark-mode .mnav{background:#1b2a20;border-color:#354b3b}'+
'body.dark-mode .mn{color:#9fb3a5}'+
'body.dark-mode .mn.on{color:#9fd8b4}'+
'body.dark-mode .mn-add span{border-color:#101a14}';
document.head.appendChild(st);

var nav=document.createElement('nav');
nav.className='mnav';
document.body.appendChild(nav);
var tab='home';

function build(){
var x=L[lg()];
var items=[['home',x.h,P.home],['fav',x.f,P.heart],['add',x.a,P.plus],['stores',x.s,P.store],['acct',x.u,P.user]];
nav.innerHTML=items.map(function(i){
if(i[0]==='add'){
return '<button type="button" class="mn-add" data-t="add" aria-label="'+i[1]+'"><span>'+svg(P.plus,26)+'</span></button>';
}
return '<button type="button" class="mn'+(tab===i[0]?' on':'')+'" data-t="'+i[0]+'">'+svg(i[2],22)+'<small>'+i[1]+'</small></button>';
}).join('');
}

var pv=document.getElementById('pv');
var homeList=document.getElementById('list');
function pvShown(){return !!pv&&pv.style.display==='block';}

var seq=0;
async function renderFav(){
var my=++seq,x=L[lg()];
var b=document.querySelector('#pv .pvb');
if(!b)return;
var ids=favs().slice().reverse();
var empty='<div class="favempty">'+svg(P.heart,46)+'<p>'+x.e+'</p></div>';
if(!ids.length){b.innerHTML=empty;return;}
var all=(typeof products!=='undefined'&&Array.isArray(products))?products:null;
if(!all){
b.innerHTML='<p class="favempty">'+x.ld+'</p>';
setTimeout(function(){if(my===seq&&tab==='fav'&&pvShown())renderFav();},800);
return;
}
var miss=ids.filter(function(id){return !all.some(function(p){return String(p.id)===id;});});
if(miss.length){
try{
var r=await sb.from('products').select('*').in('id',miss);
if(!r.error&&r.data)r.data.forEach(function(p){all.push(p);});
}catch(e){}
if(my!==seq||tab!=='fav'||!pvShown())return;
}
var list=ids.map(function(id){return all.find(function(p){return String(p.id)===id;});}).filter(Boolean);
b.innerHTML=list.length?'<div class="favgrid">'+list.map(function(p){return card(p);}).join('')+'</div>':empty;
}

function toast(m){
var t=document.getElementById('toast');
if(!t)return;
t.textContent=m;
t.style.display='block';
clearTimeout(toast.h);
toast.h=setTimeout(function(){t.style.display='none';},1800);
}

function toggle(id){
var a=favs().slice();
var i=a.indexOf(id);
var add=i<0;
if(add)a.push(id);else a.splice(i,1);
save(a);
document.querySelectorAll('.fav').forEach(function(b){
if(b.getAttribute('data-id')===id)b.classList.toggle('on',add);
});
var x=L[lg()];
toast(add?x.ad:x.rm);
if(!add&&tab==='fav'&&pvShown())renderFav();
}

document.addEventListener('click',function(e){
var b=e.target.closest&&e.target.closest('.fav');
if(!b)return;
e.stopPropagation();
e.preventDefault();
toggle(b.getAttribute('data-id'));
},true);

function inject(root){
if(!root)return;
var fv=favs();
root.querySelectorAll('.item').forEach(function(it){
if(it.querySelector('.fav'))return;
var m=(it.getAttribute('onclick')||'').match(/openProduct\('([^']+)'\)/);
if(!m)return;
var b=document.createElement('button');
b.type='button';
b.className='fav'+(fv.indexOf(m[1])>-1?' on':'');
b.setAttribute('data-id',m[1]);
b.setAttribute('aria-label',L[lg()].f);
b.innerHTML=svg(P.heart,19);
it.appendChild(b);
});
}
var pend=false;
function schedule(){
if(pend)return;
pend=true;
requestAnimationFrame(function(){
pend=false;
inject(homeList);
inject(pv);
});
}
[homeList,pv].forEach(function(el){
if(el)new MutationObserver(schedule).observe(el,{childList:true,subtree:true});
});

function sync(){
var t=document.getElementById('pvtitle');
var next=(pvShown()&&t&&t.textContent===L[lg()].t)?'fav':'home';
if(next!==tab){tab=next;build();}
}
if(pv){
new MutationObserver(sync).observe(pv,{attributes:true,attributeFilter:['style'],childList:true,subtree:true,characterData:true});
}

function go(t){
var x=L[lg()];
if(t==='home'){
tab='home';
if(window.MersaPages)window.MersaPages.close();
window.scrollTo({top:0,behavior:'smooth'});
build();
}else if(t==='fav'){
if(!window.MersaPages)return;
tab='fav';
window.MersaPages.open('fav',x.t);
renderFav();
build();
}else if(t==='add'){
openModal();
}else if(t==='stores'){
if(typeof window.showAllStores==='function')window.showAllStores();
}else if(t==='acct'){
var logged=(typeof user!=='undefined'&&user);
var ab=document.querySelector('.acctBtn');
if(logged&&ab&&getComputedStyle(ab).display!=='none')ab.click();
else openModal();
}
}
nav.addEventListener('click',function(e){
var b=e.target.closest('button');
if(b)go(b.getAttribute('data-t'));
});

document.addEventListener('focusin',function(e){
if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))nav.classList.add('hide');
});
document.addEventListener('focusout',function(){
setTimeout(function(){
var a=document.activeElement;
if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))nav.classList.remove('hide');
},150);
});

new MutationObserver(function(){build();sync();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

build();
schedule();
})();

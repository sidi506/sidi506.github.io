(function(){
if(typeof window.render!=='function')return;

var X={
ar:{sale:'للبيع',rent:'للإيجار',nw:'جديد',us:'مستعمل',now:'الآن',n:'الترتيب: الأحدث',l:'الترتيب: الأرخص أولاً',h:'الترتيب: الأغلى أولاً'},
fr:{sale:'À vendre',rent:'À louer',nw:'Neuf',us:'Occasion',now:"À l'instant",n:'Tri : plus récents',l:'Tri : prix croissant',h:'Tri : prix décroissant'},
en:{sale:'For sale',rent:'For rent',nw:'New',us:'Used',now:'Just now',n:'Sort: newest',l:'Sort: price low to high',h:'Sort: price high to low'}
};
function lg(){var l=document.documentElement.lang;return X[l]?l:'ar';}
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var CAM='<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>';
var CLK='<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>';

function arAgo(n,u){
var one=['دقيقة','ساعة','يوم','أسبوع','شهر'];
var two=['دقيقتين','ساعتين','يومين','أسبوعين','شهرين'];
var pl=['دقائق','ساعات','أيام','أسابيع','أشهر'];
var ac=['دقيقة','ساعة','يوماً','أسبوعاً','شهراً'];
if(n===1)return 'منذ '+one[u];
if(n===2)return 'منذ '+two[u];
if(n<=10)return 'منذ '+n+' '+pl[u];
return 'منذ '+n+' '+ac[u];
}
function ago(d,l){
var s=Math.floor((Date.now()-new Date(d).getTime())/1000);
if(isNaN(s))return '';
if(s<60)return X[l].now;
var n,u;
if(s<3600){n=Math.floor(s/60);u=0;}
else if(s<86400){n=Math.floor(s/3600);u=1;}
else if(s<604800){n=Math.floor(s/86400);u=2;}
else if(s<2592000){n=Math.floor(s/604800);u=3;}
else{n=Math.floor(s/2592000);u=4;}
if(l==='ar')return arAgo(n,u);
if(l==='fr')return 'Il y a '+n+' '+['min','h','j','sem','mois'][u];
return n+' '+['min','h','d','w','mo'][u]+' ago';
}

var st=document.createElement('style');
st.textContent=
'.item{position:relative}'+
'.cimg{position:relative;margin-bottom:8px}'+
'.cimg img{margin-bottom:0!important}'+
'.ctags{position:absolute;top:8px;inset-inline-start:8px;display:flex;flex-direction:column;gap:4px;align-items:flex-start;pointer-events:none}'+
'.ctag{font-size:11px;font-weight:800;padding:3px 9px;border-radius:10px;line-height:1.4}'+
'.ct-sale{background:#075b35;color:#fff}'+
'.ct-rent{background:#d6ad4b;color:#2b2108}'+
'.ct-new{background:#e6f6ec;color:#0a7d3b}'+
'.ct-used{background:#eeeeee;color:#555}'+
'.ccnt{position:absolute;bottom:8px;inset-inline-start:8px;display:flex;align-items:center;gap:4px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:700;padding:3px 9px;border-radius:10px;pointer-events:none}'+
'.ago{display:flex;align-items:center;gap:4px;font-size:12px;color:#7a857e;margin:2px 0 4px}'+
'.sortsel{width:100%;margin-top:8px;padding:11px 14px;border:1px solid #e5ece6;border-radius:12px;background:#fff;color:#1b2b21;font-size:14px;font-weight:700}'+
'body.dark-mode .ago{color:#9fb3a5}'+
'body.dark-mode .sortsel{background:#26382c;color:#e8f0e9;border-color:#405746}';
document.head.appendChild(st);

var sort='new';
var orr=window.render;
window.render=function(){
if(sort!=='new'&&Array.isArray(products)){
var orig=products;
var c=orig.slice();
c.sort(function(a,b){
var d=Number(a.price)-Number(b.price);
return sort==='low'?d:-d;
});
products=c;
try{orr.apply(this,arguments);}finally{products=orig;}
}else{
orr.apply(this,arguments);
}
};

function paintSort(){
var s=document.getElementById('sortSel');
if(!s)return;
var x=X[lg()];
s.innerHTML=[['new',x.n],['low',x.l],['high',x.h]].map(function(i){
return '<option value="'+i[0]+'"'+(sort===i[0]?' selected':'')+'>'+i[1]+'</option>';
}).join('');
}
function sortRow(){
var host=document.getElementById('ltRow')||document.getElementById('cats');
if(!host||document.getElementById('sortSel'))return;
var s=document.createElement('select');
s.id='sortSel';
s.className='sortsel';
host.insertAdjacentElement('afterend',s);
s.onchange=function(){sort=s.value;window.render();};
paintSort();
}

function decorate(root){
if(!root)return;
if(typeof products==='undefined'||!Array.isArray(products))return;
var l=lg(),x=X[l];
root.querySelectorAll('.item').forEach(function(it){
if(it.getAttribute('data-cb'))return;
var m=(it.getAttribute('onclick')||'').match(/openProduct\('([^']+)'\)/);
if(!m)return;
var p=products.find(function(q){return String(q.id)===m[1];});
if(!p)return;
it.setAttribute('data-cb','1');
var img=it.querySelector(':scope > img');
var tags='<span class="ctag '+(p.listing_type==='rent'?'ct-rent':'ct-sale')+'">'+(p.listing_type==='rent'?x.rent:x.sale)+'</span>';
if(p.condition==='new')tags+='<span class="ctag ct-new">'+x.nw+'</span>';
else if(p.condition==='used')tags+='<span class="ctag ct-used">'+x.us+'</span>';
var n=Array.isArray(p.image_urls)?p.image_urls.filter(Boolean).length:0;
if(img){
var w=document.createElement('div');
w.className='cimg';
it.insertBefore(w,img);
w.appendChild(img);
w.insertAdjacentHTML('beforeend','<div class="ctags">'+tags+'</div>'+(n>1?'<div class="ccnt">'+svg(CAM,13)+n+'</div>':''));
}
var pl=it.querySelector('.place');
if(pl&&p.created_at){
var t=ago(p.created_at,l);
if(t)pl.insertAdjacentHTML('afterend','<div class="ago">'+svg(CLK,12)+t+'</div>');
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
new MutationObserver(function(){paintSort();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

sortRow();
schedule();
})();

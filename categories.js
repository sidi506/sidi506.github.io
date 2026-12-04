(function(){
if(typeof T==='undefined'||typeof sb==='undefined'||typeof window.render!=='function')return;

var C={
ar:{homes:'منازل',land:'أراضي',shops:'محلات',cars:'سيارات',phones:'هواتف',electronics:'إلكترونيات',devices:'أجهزة',clothes:'ملابس',services:'خدمات',other:'أخرى'},
fr:{homes:'Maisons',land:'Terrains',shops:'Locaux commerciaux',cars:'Voitures',phones:'Téléphones',electronics:'Électronique',devices:'Électroménager',clothes:'Vêtements',services:'Services',other:'Autres'},
en:{homes:'Homes',land:'Land',shops:'Shops',cars:'Cars',phones:'Phones',electronics:'Electronics',devices:'Appliances',clothes:'Clothes',services:'Services',other:'Other'}
};
['ar','fr','en'].forEach(function(l){if(T[l])T[l].cats=C[l];});

var LB={
ar:{all:'الكل',sale:'للبيع',rent:'للإيجار',cn:'الحالة (غير محددة)',cnew:'جديد',cused:'مستعمل'},
fr:{all:'Tout',sale:'À vendre',rent:'À louer',cn:'État (non précisé)',cnew:'Neuf',cused:'Occasion'},
en:{all:'All',sale:'For sale',rent:'For rent',cn:'Condition (not specified)',cnew:'New',cused:'Used'}
};

var I={
all:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
homes:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
land:'<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
shops:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/>',
cars:'<path d="M3 17v-4l2-6h14l2 6v4z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/><line x1="3" y1="13" x2="21" y2="13"/>',
phones:'<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
electronics:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
devices:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
clothes:'<path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
services:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
other:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>'
};
function svg(p,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
function lg(){var l=document.documentElement.lang;return LB[l]?l:'ar';}

var st=document.createElement('style');
st.textContent=
'.cats button svg{vertical-align:-3px;margin-inline-end:6px}'+
'.lt{display:flex;gap:6px;margin-top:8px}'+
'.lt button{flex:1;border:1px solid #dce8df;background:#fff;color:#075b35;padding:8px 6px;border-radius:12px;font-weight:700;font-size:13px}'+
'.lt button.on{background:#d6ad4b;color:#2b2108;border-color:#d6ad4b}'+
'body.dark-mode .lt button{background:#26382c;color:#e8f0e9;border-color:#405746}'+
'body.dark-mode .lt button.on{background:#d6ad4b;color:#2b2108}';
document.head.appendChild(st);

var lt='all';

var orr=window.render;
window.render=function(){
if(lt!=='all'&&Array.isArray(products)){
var orig=products;
products=orig.filter(function(p){return (p.listing_type||'sale')===lt;});
try{orr.apply(this,arguments);}finally{products=orig;}
}else{
orr.apply(this,arguments);
}
};

function chips(){
var c=document.getElementById('cats');
if(!c)return;
c.querySelectorAll('button').forEach(function(b){
if(b.querySelector('svg'))return;
var m=(b.getAttribute('onclick')||'').match(/setCat\('([^']+)'\)/);
var k=m?m[1]:'all';
b.insertAdjacentHTML('afterbegin',svg(I[k]||I.other,16));
});
}

function paintRow(){
var r=document.getElementById('ltRow');
if(!r)return;
var x=LB[lg()];
r.innerHTML=[['all',x.all],['sale',x.sale],['rent',x.rent]].map(function(i){
return '<button type="button" data-v="'+i[0]+'" class="'+(lt===i[0]?'on':'')+'">'+i[1]+'</button>';
}).join('');
}
function row(){
var host=document.getElementById('cats');
if(!host||document.getElementById('ltRow'))return;
var r=document.createElement('div');
r.id='ltRow';
r.className='lt';
host.insertAdjacentElement('afterend',r);
r.addEventListener('click',function(e){
var b=e.target.closest('button');
if(!b)return;
lt=b.getAttribute('data-v');
paintRow();
window.render();
});
paintRow();
}

function form(){
var m=document.getElementById('modalbody');
if(!m)return;
var f=m.querySelector('form[onsubmit^="addProduct"]');
if(!f||f.getAttribute('data-cat2'))return;
var city=f.elements['pcity'];
if(!city)return;
f.setAttribute('data-cat2','1');
var x=LB[lg()];
city.insertAdjacentHTML('afterend',
'<select name="plisting"><option value="sale">'+x.sale+'</option><option value="rent">'+x.rent+'</option></select>'+
'<select name="pcond"><option value="">'+x.cn+'</option><option value="new">'+x.cnew+'</option><option value="used">'+x.cused+'</option></select>');
}

var of=sb.from.bind(sb);
sb.from=function(t){
var q=of(t);
if(t==='products'){
var oi=q.insert;
q.insert=function(v){
try{
var f=document.querySelector('#modalbody form[data-cat2]');
if(f&&v&&!Array.isArray(v)){
v.listing_type=f.elements['plisting'].value||'sale';
var c=f.elements['pcond'].value;
if(c)v.condition=c;
}
}catch(e){}
return oi.apply(this,[v].concat(Array.prototype.slice.call(arguments,1)));
};
}
return q;
};

var cats=document.getElementById('cats');
if(cats)new MutationObserver(chips).observe(cats,{childList:true});
var mb=document.getElementById('modalbody');
if(mb)new MutationObserver(form).observe(mb,{childList:true,subtree:true});
new MutationObserver(function(){paintRow();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

row();
window.render();
chips();
form();
})();

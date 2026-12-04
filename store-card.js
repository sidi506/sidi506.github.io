(function(){
var m=document.getElementById('modalbody');
if(!m)return;
var X={ar:{s:'البائع',v:'زيارة المتجر ←'},fr:{s:'Vendeur',v:'Voir la boutique →'},en:{s:'Seller',v:'Visit store →'}};
var st=document.createElement('style');
st.textContent='.sc{display:flex;align-items:center;gap:12px;background:#f7faf7;border:1px solid #e5ece6;border-inline-start:5px solid #075b35;border-radius:14px;padding:10px 12px;cursor:pointer;margin:4px 0}'+
'.sc img,.sc .sl{width:54px;height:54px;border-radius:12px;flex:0 0 54px}'+
'.sc img{object-fit:cover;background:#edf3ee}'+
'.sc .sl{background:#edf3ee;display:flex;align-items:center;justify-content:center;color:#075b35;font-weight:800;font-size:20px}'+
'.sc .si{flex:1;min-width:0}'+
'.sc small{display:block;color:#7a857e;font-size:11px}'+
'.sc b{display:block;color:#14241a;font-size:15px;overflow-wrap:anywhere}'+
'.sc em{font-style:normal;display:block;color:#5f6b64;font-size:12px;margin-top:2px}'+
'.sc .sg{color:#075b35;font-size:12px;font-weight:700;white-space:nowrap}'+
'.product-details>button[onclick^="openStore("]{display:none!important}'+
'body.dark-mode .sc{background:#26382c;border-color:#354b3b}'+
'body.dark-mode .sc b{color:#e8f0e9}'+
'body.dark-mode .sc .sg{color:#9fd8b4}';
document.head.appendChild(st);
async function fix(){
var pd=m.querySelector('.product-details');
if(!pd||pd.getAttribute('data-sc'))return;
var b=pd.querySelector('button[onclick^="openStore("]');
if(!b)return;
var mm=(b.getAttribute('onclick')||'').match(/openStore\('([^']+)'/);
if(!mm)return;
pd.setAttribute('data-sc','1');
var id=mm[1],s=null;
try{
if(typeof stores!=='undefined'&&Array.isArray(stores)){
s=stores.find(function(x){return String(x.id)===id;});
}
}catch(e){}
if(!s){
var r=await sb.from('seller_stores').select('*').eq('id',id).maybeSingle();
if(r.error||!r.data)return;
s=r.data;
}
if(!document.body.contains(pd))return;
var l=document.documentElement.lang;
var x=X[l]||X.ar;
var T0=(typeof T!=='undefined'&&T[l])?T[l]:null;
var city=(T0&&T0.cities&&T0.cities[s.city])||s.city||'';
var col=/^#[0-9a-fA-F]{6}$/.test(s.theme_color||'')?s.theme_color:'#075b35';
var logo=s.logo_url?'<img src="'+esc(s.logo_url)+'" alt="">':'<div class="sl">'+esc((s.store_name||'?').trim().charAt(0))+'</div>';
var d=document.createElement('div');
d.className='sc';
d.style.borderInlineStartColor=col;
d.setAttribute('onclick',"openStore('"+esc(id)+"')");
d.innerHTML=logo+'<div class="si"><small>'+x.s+'</small><b>'+esc(s.store_name)+'</b><em>'+esc(city)+'</em></div><span class="sg">'+x.v+'</span>';
var pl=pd.querySelector('.place');
if(pl)pl.insertAdjacentElement('afterend',d);
else pd.insertBefore(d,pd.querySelector('a.btn'));
}
new MutationObserver(function(){fix();}).observe(m,{childList:true,subtree:true});
fix();
})();

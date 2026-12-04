(function(){
if(!window.MersaPages)return;
var tab='overview',q='',seq=0,cur=[];
var st=document.createElement('style');
st.textContent='.adm-tabs{display:flex;gap:6px;overflow-x:auto;padding:4px 0 12px;scrollbar-width:none}'+
'.adm-tab{flex:0 0 auto;border:1px solid #dce8df;background:#fff;color:#075b35;padding:8px 14px;border-radius:20px;font-weight:700;font-size:14px}'+
'.adm-tab.on{background:#075b35;color:#fff;border-color:#d6ad4b}'+
'.adm-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'+
'.adm-stat{background:#fff;border:1px solid #e5ece6;border-radius:14px;padding:12px 6px;text-align:center}'+
'.adm-stat b{display:block;font-size:24px;color:#075b35}'+
'.adm-stat span{font-size:12px;color:#5f6b64}'+
'.adm-search{width:100%;padding:12px 14px;border:1px solid #e5ece6;border-radius:12px;font-size:15px;margin-bottom:10px;background:#fff}'+
'.adm-card{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #e5ece6;border-radius:14px;padding:10px;margin-bottom:10px}'+
'.adm-card img,.adm-ph{width:64px;height:64px;border-radius:10px;object-fit:cover;flex:0 0 64px;background:#edf3ee}'+
'.adm-info{flex:1;min-width:0}'+
'.adm-info h3{margin:0 0 3px;font-size:15px;color:#14241a;overflow-wrap:anywhere}'+
'.adm-info p{margin:2px 0;font-size:12px;color:#5f6b64;overflow-wrap:anywhere}'+
'.adm-badge{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:10px;margin-inline-end:4px}'+
'.adm-ok{background:#e6f6ec;color:#0a7d3b}.adm-bad{background:#fdecee;color:#b00020}.adm-gold{background:#fff3d6;color:#795512}.adm-off{background:#eee;color:#555}'+
'.adm-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}'+
'.adm-acts button{border:1px solid #075b35;background:#fff;color:#075b35;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:700}'+
'.adm-acts button.d{border-color:#b00020;color:#b00020}'+
'.adm-empty{text-align:center;color:#6b756f;padding:30px 10px}'+
'body.dark-mode .adm-stat,body.dark-mode .adm-card,body.dark-mode .adm-tab,body.dark-mode .adm-search{background:#1b2a20;color:#e8f0e9;border-color:#354b3b}'+
'body.dark-mode .adm-info h3,body.dark-mode .adm-info p{color:#e8f0e9}'+
'body.dark-mode .adm-tab.on{background:#075b35}';
document.head.appendChild(st);
var TABS=[['overview','نظرة عامة'],['stores','المتاجر'],['products','المنتجات'],['users','المستخدمون']];
function root(){return document.querySelector('#pv .pvb');}
function frame(){
var r=root();if(!r)return;
r.innerHTML='<div class="adm-tabs">'+TABS.map(function(t){
return '<button class="adm-tab'+(t[0]===tab?' on':'')+'" onclick="admTab(\''+t[0]+'\')">'+t[1]+'</button>';
}).join('')+'</div><div id="admBody"><p class="adm-empty">جارٍ التحميل...</p></div>';
}
function card(l,n,t){
return '<div class="adm-stat" onclick="admTab(\''+t+'\')"><b>'+(n==null?0:n)+'</b><span>'+l+'</span></div>';
}
function line(l,n){
return '<p style="display:flex;justify-content:space-between;margin:6px 0;font-size:14px"><span>'+l+'</span><b>'+n+'</b></p>';
}
async function ovw(b,tok){
var s=await sb.rpc('admin_dashboard_stats');
var r=await sb.from('seller_stores').select('id,is_featured,is_suspended,is_published').limit(500);
if(tok!==seq)return;
if(s.error)throw s.error;
var d=(s.data&&s.data[0])||{};
var L=r.data||[];
var feat=L.filter(function(x){return x.is_featured;}).length;
var susp=L.filter(function(x){return x.is_suspended;}).length;
var unp=L.filter(function(x){return !x.is_published&&!x.is_suspended;}).length;
b.innerHTML='<div class="adm-stats">'+card('المتاجر',d.stores_count,'stores')+card('المنتجات',d.products_count,'products')+card('المستخدمون',d.users_count,'users')+'</div>'+
'<div class="adm-card" style="margin-top:12px;display:block"><h3 style="margin:0 0 8px;font-size:15px">حالة المتاجر</h3>'+line('متاجر مميزة',feat)+line('متاجر موقوفة',susp)+line('متاجر غير منشورة',unp)+'</div>';
}
function storeRow(s){
var cn=(T.ar&&T.ar.cities&&T.ar.cities[s.city])||s.city||'';
var bd=s.is_suspended?'<span class="adm-badge adm-bad">موقوف</span>':(s.is_published?'<span class="adm-badge adm-ok">منشور</span>':'<span class="adm-badge adm-off">غير منشور</span>');
if(s.is_featured)bd+='<span class="adm-badge adm-gold">مميز</span>';
var img=s.logo_url?'<img src="'+esc(s.logo_url)+'" alt="">':'<div class="adm-ph"></div>';
return '<div class="adm-card">'+img+'<div class="adm-info"><h3>'+esc(s.store_name)+'</h3><p>'+esc(cn)+'</p><div>'+bd+'</div><div class="adm-acts">'+
'<button onclick="admFeature(\''+esc(s.id)+'\','+(!s.is_featured)+')">'+(s.is_featured?'إزالة التمييز':'تمييز')+'</button>'+
'<button class="'+(s.is_suspended?'':'d')+'" onclick="adminToggleStore(\''+esc(s.id)+'\','+(!s.is_suspended)+')">'+(s.is_suspended?'إعادة النشر':'إيقاف')+'</button>'+
'</div></div></div>';
}
function prodRow(p){
var im=p.image_url||(Array.isArray(p.image_urls)&&p.image_urls[0])||'';
var img=im?'<img src="'+esc(im)+'" alt="">':'<div class="adm-ph"></div>';
var cn=(T.ar&&T.ar.cities&&T.ar.cities[p.city])||p.city||'';
return '<div class="adm-card">'+img+'<div class="adm-info"><h3>'+esc(p.title)+'</h3><p>'+esc(p.price)+' أوقية - '+esc(cn)+'</p><div class="adm-acts">'+
'<button onclick="openProduct(\''+esc(p.id)+'\')">عرض</button>'+
'<button class="d" onclick="adminDeleteProduct(\''+esc(p.id)+'\')">حذف</button>'+
'</div></div></div>';
}
function userRow(u){
var d='';
try{d=new Date(u.created_at).toLocaleDateString('fr-FR');}catch(e){}
return '<div class="adm-card"><div class="adm-info"><h3 style="direction:ltr;text-align:right">'+esc(u.email||'بدون بريد')+'</h3><p>تاريخ التسجيل: '+esc(d)+'</p></div></div>';
}
function paint(){
var box=document.getElementById('admList');
if(!box)return;
var qq=q.trim().toLowerCase();
var fn=tab==='stores'?storeRow:(tab==='products'?prodRow:userRow);
var items=cur.filter(function(x){return !qq||x._s.indexOf(qq)>-1;});
box.innerHTML=items.length?items.map(fn).join(''):'<p class="adm-empty">لا توجد نتائج</p>';
}
function list(b,rows,ph){
cur=rows;
b.innerHTML='<input class="adm-search" placeholder="'+ph+'" oninput="admSearch(this.value)"><div id="admList"></div>';
paint();
}
async function show(t){
if(!isAdmin)return;
var tok=++seq;
tab=t||tab;q='';cur=[];
frame();
var pv=document.getElementById('pv');
if(pv)pv.scrollTop=0;
var b=document.getElementById('admBody');
if(!b)return;
try{
if(tab==='overview'){await ovw(b,tok);return;}
var r;
if(tab==='stores'){
r=await sb.from('seller_stores').select('*').order('created_at',{ascending:false}).limit(200);
if(tok!==seq)return;
if(r.error)throw r.error;
list(b,(r.data||[]).map(function(x){x._s=((x.store_name||'')+' '+(x.city||'')).toLowerCase();return x;}),'ابحث عن متجر');
}else if(tab==='products'){
r=await sb.from('products').select('*').order('created_at',{ascending:false}).limit(200);
if(tok!==seq)return;
if(r.error)throw r.error;
var rows=r.data||[];
if(Array.isArray(products)){rows.forEach(function(p){if(!products.some(function(x){return String(x.id)===String(p.id);}))products.push(p);});}
list(b,rows.map(function(x){x._s=((x.title||'')+' '+(x.description||'')+' '+(x.place||'')).toLowerCase();return x;}),'ابحث عن منتج');
}else{
r=await sb.rpc('admin_list_users');
if(tok!==seq)return;
if(r.error)throw r.error;
list(b,(r.data||[]).map(function(x){x._s=(x.email||'').toLowerCase();return x;}),'ابحث بالبريد');
}
}catch(e){
if(tok===seq)b.innerHTML='<p class="adm-empty">تعذر التحميل: '+esc(e.message||'')+'</p>';
}
}
function enter(t){
if(!isAdmin)return;
MersaPages.open('admin','لوحة المدير');
return show(t);
}
window.admTab=function(t){show(t);};
window.admSearch=function(v){q=v;paint();};
window.admFeature=async function(id,f){
await toggleFeaturedStore(id,f);
show('stores');
};
window.openAdmin=function(){return enter('overview');};
window.adminShowStores=function(){return enter('stores');};
window.adminShowProducts=function(){return enter('products');};
window.adminShowUsers=function(){return enter('users');};
})();

(function(){
var st=document.createElement('style');
st.textContent='.store-tag{font-size:12px;color:#075b35;font-weight:700;margin:2px 0 4px}body.dark-mode .store-tag{color:#9fd8b4}';
document.head.appendChild(st);
function fix(){
var P=(typeof products!=='undefined'&&Array.isArray(products))?products:[];
var S=(typeof stores!=='undefined'&&Array.isArray(stores))?stores:[];
document.querySelectorAll('#list .item').forEach(function(el){
if(el.getAttribute('data-sn'))return;
var m=(el.getAttribute('onclick')||'').match(/openProduct\('([^']+)'/);
if(!m)return;
var p=P.find(function(x){return String(x.id)===m[1];});
if(!p)return;
var s=S.find(function(x){return x.user_id===p.user_id;});
if(!s||!s.store_name)return;
el.setAttribute('data-sn','1');
var d=document.createElement('div');
d.className='store-tag';
d.textContent=s.store_name;
var h=el.querySelector('h3');
if(h)h.parentNode.insertBefore(d,h.nextSibling);
});
}
['list','storesList'].forEach(function(id){
var e=document.getElementById(id);
if(e)new MutationObserver(fix).observe(e,{childList:true});
});
fix();
})();

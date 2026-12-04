(function(){
var css='.product-details{display:flex;flex-wrap:wrap;gap:8px}'+
'.product-details>.price{flex:0 0 auto}'+
'.product-details>*{flex:1 1 100%;min-width:0}'+
'.product-details>a.btn:not(.map){background:#075b35;box-shadow:none;margin:0;padding:14px 12px;font-size:16px}'+
'.product-details>button.btn,.product-details>a.btn.map{flex:1 1 30%;width:auto;margin:0;padding:10px 6px;font-size:13px;background:#fff!important;color:#075b35!important;border:1.5px solid #075b35;box-shadow:none}';
var st=document.createElement('style');
st.textContent=css;
document.head.appendChild(st);
var re=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu;
function fix(m){
m.querySelectorAll('.product-details>.btn').forEach(function(el){
var t=el.textContent.replace(re,'').trim();
if(t.indexOf('زيارة')>-1)t='زيارة المتجر';
else if(t.indexOf('مشاركة')>-1)t='مشاركة';
if(t!==el.textContent)el.textContent=t;
});
}
var m=document.getElementById('modalbody');
if(!m)return;
new MutationObserver(function(){fix(m);}).observe(m,{childList:true,subtree:true});
})();

(function(){
var m=document.getElementById('modalbody');
if(!m)return;
var st=document.createElement('style');
st.textContent=
'.pg{position:relative;width:100%;aspect-ratio:1/1;max-height:340px;background:linear-gradient(145deg,#f8faf8,#edf3ee);border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center}'+
'.pg #productMainImage{width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;border-radius:0!important}'+
'.pg>div{position:absolute!important;top:0;left:0;right:0;bottom:0;display:block!important;margin:0!important;pointer-events:none}'+
'.pg>div button{position:absolute;top:50%;width:38px;height:38px;padding:0;margin:0;transform:translateY(-50%);border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:16px;line-height:1;pointer-events:auto;box-shadow:none;display:flex;align-items:center;justify-content:center}'+
'.pg>div button:first-child{inset-inline-start:8px}'+
'.pg>div button:last-child{inset-inline-end:8px}'+
'.pg>div span{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.5);color:#fff;padding:3px 12px;border-radius:12px;font-size:12px;direction:ltr;white-space:nowrap}'+
'.product-details h2{margin:6px 0 0;font-size:19px;color:#075b35}'+
'.product-details>p{margin:0;color:#44514a;line-height:1.8;font-size:15px}'+
'.product-details>.place{flex:1 1 0;min-width:0;font-size:14px}'+
'body.dark-mode .product-details h2{color:#9fd8b4}'+
'body.dark-mode .product-details>p{color:#d3dfd6}'+
'#modal .box>button.x{position:fixed;top:20px;left:max(20px,calc(50vw - 242px));z-index:10}'+
'#modal .box:has(.product-details){padding-top:58px}';
document.head.appendChild(st);
function fix(){
var img=m.querySelector('#productMainImage');
if(!img)return;
var g=img.parentNode;
if(g.classList.contains('pg'))return;
g.classList.add('pg');
var x0=0;
g.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
g.addEventListener('touchend',function(e){
var d=e.changedTouches[0].clientX-x0;
if(Math.abs(d)<50)return;
if(window.productImages&&window.productImages.length>1&&window.showProductImage){
window.showProductImage(d<0?1:-1);
}
},{passive:true});
}
new MutationObserver(fix).observe(m,{childList:true,subtree:true});
fix();
})();

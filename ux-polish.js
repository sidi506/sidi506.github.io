(function(){
var X={
ar:'اضغط رجوع مرة أخرى للخروج',
fr:'Appuyez encore sur retour pour quitter',
en:'Press back again to exit'
};
function lg(){var l=document.documentElement.lang;return X[l]?l:'ar';}

var st=document.createElement('style');
st.textContent=
'@keyframes mdrR{from{transform:translateX(100%)}to{transform:none}}'+
'@keyframes mdrL{from{transform:translateX(-100%)}to{transform:none}}'+
'#more #moresheet{top:0;bottom:0;height:100%;width:min(86vw,340px);max-width:none;max-height:none;margin:0;border-radius:0;border-top:0;padding:20px 16px 28px;overflow-y:auto}'+
'html[dir="rtl"] #more #moresheet{right:0;left:auto;border-left:3px solid #d6ad4b;animation:mdrR .25s ease}'+
'html[dir="ltr"] #more #moresheet{left:0;right:auto;border-right:3px solid #d6ad4b;animation:mdrL .25s ease}';
document.head.appendChild(st);

var tt=document.createElement('div');
tt.style.cssText='display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:96px;background:#14241a;color:#fff;padding:10px 20px;border-radius:22px;z-index:3000;font-size:14px;max-width:90vw;text-align:center';
document.body.appendChild(tt);

var guarded=false,armed=false,timer=null;

function arm(){
if(guarded)return;
guarded=true;
history.pushState({mersaGuard:true},'',location.href);
}
document.addEventListener('click',arm,{capture:true,once:true});

window.addEventListener('popstate',function(){
if(!guarded)return;
var s=history.state;
if(s&&(s.mersaGuard||s.mersaOverlay||s.pv||s.pg))return;
if(armed){
armed=false;
clearTimeout(timer);
tt.style.display='none';
history.back();
return;
}
armed=true;
tt.textContent=X[lg()];
tt.style.display='block';
history.pushState({mersaGuard:true},'',location.href);
timer=setTimeout(function(){
armed=false;
tt.style.display='none';
},2000);
});
})();

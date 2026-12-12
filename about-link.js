(function(){
var L={ar:"من نحن",fr:"À propos",en:"About us"};
function lg(){try{return localStorage.getItem("lang")||"ar"}catch(e){return "ar"}}

function init(){
  if(document.getElementById("senvo-about"))return;
  var a=document.createElement("a");
  a.id="senvo-about";
  a.href="about.html";
  a.style.cssText="display:flex;align-items:center;justify-content:center;gap:6px;width:max-content;max-width:calc(100% - 28px);margin:-14px auto 10px;padding:7px 16px;background:#fff;color:#0755D9;font-weight:700;font-size:13px;text-decoration:none;border-radius:999px;border:1px solid #D2E2FF;box-shadow:0 3px 10px rgba(7,85,217,.15);position:relative;z-index:3";
  function upd(){a.textContent="ⓘ  "+(L[lg()]||L.ar)}
  upd();

  var n=0,t=setInterval(function(){
    var b=document.getElementById("senvo-banner");
    if(b&&b.parentNode){
      b.parentNode.insertBefore(a,b.nextSibling);
      clearInterval(t);
    }else if(++n>40){
      var h=document.querySelector("header");
      if(h&&h.parentNode)h.parentNode.insertBefore(a,h.nextSibling);
      clearInterval(t);
    }
  },250);

  setInterval(upd,1000);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",init)}
else{init()}
})();

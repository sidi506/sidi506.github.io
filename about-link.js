(function(){
var L={ar:"من نحن",fr:"À propos",en:"About us"};
function lg(){try{return localStorage.getItem("lang")||"ar"}catch(e){return "ar"}}

function init(){
  if(document.getElementById("senvo-about"))return;
  var a=document.createElement("a");
  a.id="senvo-about";
  a.href="about.html";
  a.style.cssText="display:block;text-align:center;margin:18px 14px 110px;padding:12px;color:#0755D9;font-weight:700;font-size:15px;text-decoration:none;background:#EAF2FF;border-radius:14px";
  function upd(){a.textContent="ⓘ  "+(L[lg()]||L.ar)}
  upd();
  document.body.appendChild(a);
  setInterval(upd,1000);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",init)}
else{init()}
})();

(function(){
var svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 72' preserveAspectRatio='none'>"+
"<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='0'>"+
"<stop offset='0' stop-color='#FFB300'/><stop offset='.5' stop-color='#FFE08A'/><stop offset='1' stop-color='#FF9A1F'/>"+
"</linearGradient></defs>"+
"<path d='M0 0H360V30C300 12 230 8 170 28C110 48 50 56 0 40Z' fill='#0946B6'/>"+
"<path d='M360 30C300 12 230 8 170 28C110 48 50 56 0 40' fill='none' stroke='url(#g)' stroke-width='5' vector-effect='non-scaling-stroke'/>"+
"<path d='M360 39C300 21 230 17 170 37C110 57 50 65 0 49' fill='none' stroke='#FF7900' stroke-width='2' opacity='.9' vector-effect='non-scaling-stroke'/>"+
"</svg>";

var css=
".senvo-hdr{background:linear-gradient(180deg,#0755D9 0%,#0946B6 60%,#0946B6 100%)!important;border-bottom:0!important}"+
"#senvo-banner{box-shadow:0 12px 26px rgba(7,21,47,.38)!important}"+
  "#senvo-banner{margin-left:calc(50% - 50vw)!important;margin-right:calc(50% - 50vw)!important;border-radius:0 0 26px 26px!important}"+
"#senvo-banner::before{content:'';position:absolute;left:0;right:0;top:0;height:clamp(44px,15vw,72px);z-index:3;pointer-events:none;"+
"background:url(\"data:image/svg+xml,"+encodeURIComponent(svg)+"\") no-repeat;background-size:100% 100%}";

var s=document.createElement("style");
s.id="senvo-curve";
s.textContent=css;
document.head.appendChild(s);

var n=0,t=setInterval(function(){
  var b=document.getElementById("senvo-banner");
  if(b&&b.previousElementSibling){
    b.previousElementSibling.classList.add("senvo-hdr");
    clearInterval(t);
  }
  if(++n>40)clearInterval(t);
},250);
})();

(function(){
var css=
"#storesList .store-card{position:relative!important;overflow:hidden!important;background:linear-gradient(180deg,#FFFFFF 0%,#EAF2FF 100%)!important;border:1px solid #D2E2FF!important;border-radius:20px!important;padding:20px 12px 14px!important;box-shadow:0 8px 20px rgba(7,85,217,.14)!important;text-align:center!important;transition:transform .15s}"+
"#storesList .store-card:active{transform:scale(.97)}"+
"#storesList .store-card::before{content:'';position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,#0755D9,#087FFF,#FF7900)}"+
"#storesList .store-card>img,#storesList .store-card .store-logo{width:100px!important;height:100px!important;border-radius:50%!important;object-fit:cover!important;border:3px solid #fff!important;box-shadow:0 0 0 3px #FFB300,0 8px 16px rgba(7,21,47,.25)!important;margin:6px auto 12px!important;display:block!important}"+
"#storesList .store-card h3{color:#07152F!important;font-size:17px!important;font-weight:800!important;margin:6px 0!important;line-height:1.35}"+
"#storesList .store-card p{display:inline-block!important;background:#E1EDFF!important;color:#0755D9!important;padding:4px 12px!important;border-radius:999px!important;font-size:13px!important;font-weight:700!important;margin:2px 0!important}"+
"#storesList .store-card button{margin-top:10px!important;border:0!important;border-radius:999px!important;padding:8px 14px!important;background:#FFF1DC!important;color:#B45F00!important;font-weight:700!important;font-size:12px!important}"+
"#storesList .store-card.is-feat{border-color:#FFB300!important;box-shadow:0 10px 24px rgba(255,121,0,.28)!important}"+
"#storesList .store-card.is-feat::after{content:attr(data-feat);position:absolute;top:12px;left:10px;background:linear-gradient(135deg,#FFB300,#FF7900);color:#fff;font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px;z-index:2}";

var s=document.createElement("style");
s.id="senvo-stores-style";
s.textContent=css;
document.head.appendChild(s);

var LAB={ar:"مميز",fr:"En vedette",en:"Featured"};

function mark(){
  var box=document.getElementById("storesList");
  if(!box)return;
  var list,lg="ar";
  try{list=stores}catch(e){return}
  try{lg=lang}catch(e){}
  if(!list||!list.length)return;
  box.querySelectorAll(".store-card").forEach(function(c){
    var m=(c.getAttribute("onclick")||"").match(/openStore\('([^']+)'\)/);
    if(!m)return;
    var st=list.find(function(x){return String(x.id)===m[1]});
    if(st&&st.is_featured){
      c.classList.add("is-feat");
      c.setAttribute("data-feat",LAB[lg]||LAB.ar);
    }
  });
}

var n=0,t=setInterval(function(){
  var box=document.getElementById("storesList");
  if(box){
    clearInterval(t);
    new MutationObserver(mark).observe(box,{childList:true});
    mark();
  }
  if(++n>60)clearInterval(t);
},250);
})();

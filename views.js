(function(){
var LAB={ar:"مشاهدة",fr:"vues",en:"views"};
function lg(){try{return localStorage.getItem("lang")||"ar"}catch(e){return "ar"}}
function txt(n){return n+" "+(LAB[lg()]||LAB.ar)}

var EYE='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';

async function process(box){
  if(box.getAttribute("data-views"))return;
  var btn=box.querySelector('[onclick*="shareProduct"]');
  if(!btn)return;
  var m=(btn.getAttribute("onclick")||"").match(/shareProduct\('([^']+)'\)/);
  if(!m)return;
  var id=m[1];
  box.setAttribute("data-views","1");

  var badge=document.createElement("div");
  badge.className="senvo-views";
  badge.style.cssText="display:inline-flex;align-items:center;gap:6px;background:#EAF2FF;color:#0755D9;padding:5px 12px;border-radius:999px;font-size:13px;font-weight:700;margin:6px 0";
  badge.innerHTML=EYE+"<span></span>";
  var anchor=box.querySelector(".place")||box.querySelector(".price");
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(badge,anchor.nextSibling);
  else box.appendChild(badge);

  var n=null,key="senvo_seen_"+id,now=Date.now(),last=0;
  try{last=parseInt(localStorage.getItem(key)||"0",10)||0}catch(e){}

  try{
    if(now-last>6*3600*1000){
      var r=await sb.rpc("increment_product_views",{pid:String(id)});
      if(!r.error&&typeof r.data==="number"){
        n=r.data;
        try{localStorage.setItem(key,String(now))}catch(e){}
      }
    }
    if(n===null){
      var q=await sb.from("products").select("views").eq("id",id).maybeSingle();
      if(!q.error&&q.data&&typeof q.data.views==="number")n=q.data.views;
    }
  }catch(e){}

  if(n===null){badge.remove();return}
  badge.setAttribute("data-n",String(n));
  badge.lastChild.textContent=txt(n);
}

function scan(){
  var b=document.getElementById("modalbody");
  if(!b)return;
  var d=b.querySelector(".product-details");
  if(d)process(d);
}

var tries=0,t=setInterval(function(){
  var b=document.getElementById("modalbody");
  if(b){
    clearInterval(t);
    new MutationObserver(scan).observe(b,{childList:true,subtree:true});
    scan();
  }
  if(++tries>60)clearInterval(t);
},250);

setInterval(function(){
  var e=document.querySelector(".senvo-views[data-n]");
  if(e)e.lastChild.textContent=txt(e.getAttribute("data-n"));
},1000);
})();

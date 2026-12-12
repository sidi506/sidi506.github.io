(function(){
function lg(){try{return localStorage.getItem("lang")||"ar"}catch(e){return "ar"}}
function ttl(b){var l=lg();return b["title_"+l]||b.title_ar||""}

async function init(){
  if(document.getElementById("senvo-banner"))return;
  if(typeof sb==="undefined")return;
  var res;
  try{
    res=await sb.from("banners").select("*").eq("is_active",true).order("sort_order",{ascending:true});
  }catch(e){return}
  var rows=res&&res.data;
  if(!rows||!rows.length)return;

  var st=document.createElement("style");
  st.textContent=
    "#senvo-banner{margin-bottom:26px!important}"+
    "#senvo-banner{margin-top:-70px!important;z-index:2;box-shadow:0 10px 24px rgba(7,21,47,.35)}"+
  "#senvo-banner{position:relative;margin:12px;border-radius:16px;overflow:hidden;background:#07152F;direction:ltr}"+
  "#senvo-banner .sb-track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}"+
  "#senvo-banner .sb-track::-webkit-scrollbar{display:none}"+
  "#senvo-banner .sb-slide{flex:0 0 100%;scroll-snap-align:center;position:relative;aspect-ratio:2/1}"+
  "#senvo-banner img{width:100%;height:100%;object-fit:cover;display:block}"+
  "#senvo-banner .sb-title{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 12px;color:#fff;font-weight:700;font-size:16px;text-align:center;background:linear-gradient(transparent,rgba(7,21,47,.85))}"+
  "#senvo-banner .sb-dots{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;gap:6px;pointer-events:none}"+
  "#senvo-banner .sb-dot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.5)}"+
  "#senvo-banner .sb-dot.on{background:#FF7900;width:18px;border-radius:4px}";
  document.head.appendChild(st);

  var wrap=document.createElement("div");
  wrap.id="senvo-banner";
  var track=document.createElement("div");
  track.className="sb-track";
  var dots=document.createElement("div");
  dots.className="sb-dots";
  var titles=[];

  rows.forEach(function(b,i){
    var s=document.createElement("div");
    s.className="sb-slide";
    var im=document.createElement("img");
    im.src=b.image_url;
    im.alt="SENVO";
    if(i>0)im.loading="lazy";
    s.appendChild(im);
    var t=document.createElement("div");
    t.className="sb-title";
    t.dir=(lg()==="ar")?"rtl":"ltr";
    t.textContent=ttl(b);
    t.style.display=t.textContent?"block":"none";
    s.appendChild(t);
    titles.push({el:t,row:b});
    if(b.link_url&&/^https?:\/\//i.test(b.link_url)){
      s.style.cursor="pointer";
      s.addEventListener("click",function(){window.open(b.link_url,"_blank")});
    }
    track.appendChild(s);
    var d=document.createElement("span");
    d.className="sb-dot"+(i===0?" on":"");
    dots.appendChild(d);
  });

  wrap.appendChild(track);
  if(rows.length>1)wrap.appendChild(dots);

  var h=document.querySelector("header");
  if(h&&h.parentNode){h.parentNode.insertBefore(wrap,h.nextSibling)}
  else{document.body.insertBefore(wrap,document.body.firstChild)}

  var idx=0,pause=0;
  function mark(){
    var n=Math.round(track.scrollLeft/(track.clientWidth||1));
    if(n<0)n=0;
    if(n>=rows.length)n=rows.length-1;
    idx=n;
    for(var k=0;k<dots.children.length;k++){
      dots.children[k].className="sb-dot"+(k===n?" on":"");
    }
  }
  track.addEventListener("scroll",mark);
  track.addEventListener("touchstart",function(){pause=Date.now()+8000},{passive:true});

  if(rows.length>1){
    setInterval(function(){
      if(Date.now()<pause)return;
      var next=(idx+1)%rows.length;
      track.scrollTo({left:next*track.clientWidth,behavior:"smooth"});
    },4500);
  }

  var last=lg();
  setInterval(function(){
    var now=lg();
    if(now===last)return;
    last=now;
    titles.forEach(function(x){
      x.el.dir=(now==="ar")?"rtl":"ltr";
      x.el.textContent=ttl(x.row);
      x.el.style.display=x.el.textContent?"block":"none";
    });
  },1000);
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",init)}
else{init()}
})();

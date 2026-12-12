(function(){
var T={
ar:{title:"التقييمات والتعليقات",none:"لا توجد تقييمات بعد. كن أول من يقيّم هذا المنتج!",rate:"قيّم هذا المنتج",mine:"تقييمك",ph:"اكتب تعليقك (اختياري)",send:"نشر التقييم",upd:"تحديث تقييمي",del:"حذف",login:"سجّل الدخول من «حسابي» لتقييم المنتج وترك تعليق.",pick:"اختر عدد النجوم أولاً",ok:"تم الحفظ ✓",err:"حدث خطأ، حاول مرة أخرى",conf:"هل تريد حذف هذا التقييم؟",cust:"عميل",cnt:"تقييم"},
fr:{title:"Avis et commentaires",none:"Aucun avis pour l'instant. Soyez le premier à noter ce produit !",rate:"Notez ce produit",mine:"Votre avis",ph:"Écrivez votre commentaire (facultatif)",send:"Publier l'avis",upd:"Mettre à jour mon avis",del:"Supprimer",login:"Connectez-vous depuis « Mon compte » pour noter ce produit et commenter.",pick:"Choisissez d'abord le nombre d'étoiles",ok:"Enregistré ✓",err:"Une erreur est survenue, réessayez",conf:"Supprimer cet avis ?",cust:"Client",cnt:"avis"},
en:{title:"Ratings and comments",none:"No ratings yet. Be the first to rate this product!",rate:"Rate this product",mine:"Your rating",ph:"Write your comment (optional)",send:"Post rating",upd:"Update my rating",del:"Delete",login:"Log in from \"My account\" to rate this product and comment.",pick:"Choose the number of stars first",ok:"Saved ✓",err:"Something went wrong, try again",conf:"Delete this rating?",cust:"Customer",cnt:"ratings"}
};
var ACTIVE=null;

function lg(){try{return localStorage.getItem("lang")||"ar"}catch(e){return "ar"}}
function tt(){return T[lg()]||T.ar}
function el(tag,css,txt){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
function stars(n){var s="";for(var i=1;i<=5;i++)s+=(i<=Math.round(n)?"★":"☆");return s}
function adm(){try{return typeof isAdmin!=="undefined"&&isAdmin===true}catch(e){return false}}

async function getUid(){
  try{
    var s=await sb.auth.getSession();
    return (s&&s.data&&s.data.session)?s.data.session.user.id:null;
  }catch(e){return null}
}

async function loadRows(id){
  try{
    var r=await sb.from("product_reviews").select("*").eq("product_id",id).order("created_at",{ascending:false}).limit(50);
    return r.error?null:(r.data||[]);
  }catch(e){return null}
}

function render(S){
  var L=tt(),sec=S.sec,rows=S.rows||[];
  S.lang=lg();
  sec.textContent="";
  sec.dir=(S.lang==="ar")?"rtl":"ltr";
  sec.appendChild(el("h3","margin:0 0 8px;font-size:17px;color:#07152F",L.title));

  if(rows.length){
    var sum=rows.reduce(function(a,r){return a+r.rating},0)/rows.length;
    var line=el("div","display:flex;align-items:center;gap:8px;margin-bottom:10px");
    line.appendChild(el("span","color:#FFB300;font-size:20px;letter-spacing:2px",stars(sum)));
    line.appendChild(el("b","color:#07152F;font-size:16px",(Math.round(sum*10)/10).toFixed(1)));
    line.appendChild(el("span","color:#6b7a90;font-size:13px","("+rows.length+" "+L.cnt+")"));
    sec.appendChild(line);
  }else{
    sec.appendChild(el("div","color:#6b7a90;font-size:14px;margin-bottom:10px",L.none));
  }

  if(S.uid){
    var mine=rows.find(function(r){return r.user_id===S.uid});
    if(S.sel===undefined)S.sel=mine?mine.rating:0;
    var form=el("div","background:#F4F8FF;border:1px solid #D9E6FA;border-radius:14px;padding:12px;margin-bottom:12px");
    form.appendChild(el("div","font-weight:700;color:#07152F;margin-bottom:6px",mine?L.mine:L.rate));

    var row=el("div","display:flex;gap:6px;direction:ltr;justify-content:center;margin:4px 0 8px");
    var st=[];
    for(var i=1;i<=5;i++){
      (function(n){
        var s=el("span","font-size:36px;line-height:1;cursor:pointer;padding:2px;user-select:none","★");
        s.onclick=function(){S.sel=n;paint()};
        st.push(s);row.appendChild(s);
      })(i);
    }
    function paint(){
      for(var k=0;k<st.length;k++){st[k].style.color=(k<S.sel)?"#FFB300":"#C9D6EA"}
    }
    paint();
    form.appendChild(row);

    var ta=document.createElement("textarea");
    ta.maxLength=500;ta.rows=3;ta.placeholder=L.ph;
    ta.value=(S.txt!==undefined)?S.txt:((mine&&mine.comment)||"");
    ta.style.cssText="width:100%;box-sizing:border-box;border:1px solid #CFDAEC;border-radius:12px;padding:10px;font-size:15px;font-family:inherit;background:#fff;resize:vertical";
    ta.addEventListener("input",function(){S.txt=ta.value});
    form.appendChild(ta);

    var msg=el("div","min-height:18px;font-size:13px;margin-top:6px;color:#0755D9",S.flash||"");
    S.flash="";
    form.appendChild(msg);

    var btn=el("button","width:100%;border:0;border-radius:12px;padding:12px;background:#FF7900;color:#fff;font-weight:800;font-size:16px;cursor:pointer;margin-top:4px",mine?L.upd:L.send);
    btn.type="button";
    btn.onclick=async function(){
      if(!S.sel){msg.style.color="#c0392b";msg.textContent=L.pick;return}
      btn.disabled=true;
      var r=await sb.from("product_reviews").upsert({
        product_id:S.id,user_id:S.uid,rating:S.sel,
        comment:(ta.value.trim()||null),author:"#"+S.uid.slice(0,4)
      },{onConflict:"product_id,user_id"});
      if(r.error){msg.style.color="#c0392b";msg.textContent=L.err;btn.disabled=false;return}
      var nr=await loadRows(S.id);
      if(nr)S.rows=nr;
      S.txt=undefined;S.sel=undefined;S.flash=L.ok;
      render(S);
    };
    form.appendChild(btn);
    sec.appendChild(form);
  }else{
    sec.appendChild(el("div","background:#EAF2FF;color:#0755D9;border-radius:12px;padding:12px;font-size:14px;font-weight:700;margin-bottom:12px",L.login));
  }

  rows.forEach(function(r){
    var c=el("div","background:#fff;border:1px solid #E1EAF7;border-radius:14px;padding:10px 12px;margin-bottom:8px");
    var top=el("div","display:flex;align-items:center;justify-content:space-between;gap:8px");
    var who=el("div","font-weight:700;color:#07152F;font-size:14px",L.cust+" "+(r.author||""));
    var stx=el("span","color:#FFB300;font-size:16px;letter-spacing:1px;direction:ltr",stars(r.rating));
    top.appendChild(who);top.appendChild(stx);
    c.appendChild(top);
    if(r.comment){
      c.appendChild(el("div","margin-top:6px;font-size:15px;line-height:1.7;color:#1c2a44;white-space:pre-wrap;word-break:break-word",r.comment));
    }
    var foot=el("div","display:flex;align-items:center;justify-content:space-between;margin-top:6px");
    var d="";
    try{d=new Date(r.created_at).toLocaleDateString(S.lang==="ar"?"ar":S.lang)}catch(e){}
    foot.appendChild(el("span","font-size:12px;color:#8a97ab",d));
    if(r.user_id===S.uid||S.admin){
      var del=el("button","border:0;background:transparent;color:#c0392b;font-weight:700;font-size:13px;cursor:pointer;padding:4px 8px",L.del);
      del.type="button";
      del.onclick=async function(){
        if(!confirm(L.conf))return;
        var x=await sb.from("product_reviews").delete().eq("id",r.id);
        if(x.error){alert(L.err);return}
        var nr=await loadRows(S.id);
        if(nr)S.rows=nr;
        S.sel=undefined;S.txt=undefined;
        render(S);
      };
      foot.appendChild(del);
    }
    c.appendChild(foot);
    sec.appendChild(c);
  });
}

async function process(box){
  if(box.getAttribute("data-rev"))return;
  var b=box.querySelector('[onclick*="shareProduct"]');
  if(!b)return;
  var m=(b.getAttribute("onclick")||"").match(/shareProduct\('([^']+)'\)/);
  if(!m)return;
  box.setAttribute("data-rev","1");
  var sec=el("div","margin-top:18px;padding-top:14px;border-top:1px solid #E1EAF7");
  box.appendChild(sec);
  var S={id:m[1],sec:sec,rows:[],uid:null,admin:false,lang:lg()};
  S.uid=await getUid();
  S.admin=adm();
  var rows=await loadRows(S.id);
  S.rows=rows||[];
  ACTIVE=S;
  render(S);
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
  if(ACTIVE&&ACTIVE.sec&&ACTIVE.sec.isConnected&&ACTIVE.lang!==lg())render(ACTIVE);
},1000);
})();

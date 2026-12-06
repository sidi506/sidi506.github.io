(function(){
var TH=[
{n:{ar:"زمرّد",fr:"Émeraude",en:"Emerald"},a:"#0a7d3b",b:"#f2b705"},
{n:{ar:"ملكي",fr:"Royal",en:"Royal"},a:"#1d4ed8",b:"#f59e0b"},
{n:{ar:"غروب",fr:"Coucher de soleil",en:"Sunset"},a:"#ea580c",b:"#fbbf24"},
{n:{ar:"بنفسجي",fr:"Violet",en:"Purple"},a:"#7c3aed",b:"#f472b6"},
{n:{ar:"وردي",fr:"Rose",en:"Rose"},a:"#db2777",b:"#fde047"},
{n:{ar:"تركواز",fr:"Turquoise",en:"Teal"},a:"#0d9488",b:"#f97316"},
{n:{ar:"صحراء",fr:"Désert",en:"Desert"},a:"#a16207",b:"#166534"},
{n:{ar:"ليلي",fr:"Nuit",en:"Night"},a:"#0f172a",b:"#f2b705"}
];
var X={
ar:{t:"ثيمات جاهزة (اضغط على لون)",p:"معاينة",h:"بعد الاختيار اضغط زر الحفظ"},
fr:{t:"Thèmes prêts à l'emploi (touchez une couleur)",p:"Aperçu",h:"Après le choix, enregistrez"},
en:{t:"Ready-made themes (tap a color)",p:"Preview",h:"After choosing, press save"}
};
function lang(){var l=document.documentElement.lang;return X[l]?l:"ar";}

var st=document.createElement("style");
st.textContent="input[type=color]{height:54px!important;padding:4px!important;cursor:pointer;background:#fff}"+
".thm{margin:8px 0 14px}.thm .tt{font-weight:bold;font-size:15px;margin-bottom:8px;color:#14241a}"+
".thm .row{display:flex;flex-wrap:wrap;gap:10px}"+
".thm .sw{width:54px;text-align:center;font-size:11px;color:#44514a;cursor:pointer;background:none;border:0;padding:0}"+
".thm .dot{display:block;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #cfd8d2,0 3px 8px rgba(0,0,0,.2)}"+
".thm .sw.on .dot{box-shadow:0 0 0 3px #14241a,0 3px 8px rgba(0,0,0,.25)}"+
".thm .pv{margin-top:12px;border-radius:14px;height:64px;display:flex;align-items:flex-end;justify-content:space-between;padding:8px 12px;color:#fff;font-weight:bold;font-size:13px;text-shadow:0 1px 3px rgba(0,0,0,.5)}"+
".thm .hint{font-size:12px;color:#5f6b64;margin-top:6px}";
document.head.appendChild(st);

function fire(el){
["input","change"].forEach(function(t){try{el.dispatchEvent(new Event(t,{bubbles:true}));}catch(e){}});
}

function build(c1,c2){
var x=X[lang()];
var box=document.createElement("div");
box.className="thm";
var h='<div class="tt">'+x.t+'</div><div class="row">';
TH.forEach(function(t,i){
h+='<button type="button" class="sw" data-i="'+i+'"><span class="dot" style="background:linear-gradient(135deg,'+t.a+' 55%,'+t.b+' 55%)"></span>'+t.n[lang()]+'</button>';
});
h+='</div><div class="pv"><span>'+x.p+'</span><span>●</span></div><div class="hint">'+x.h+'</div>';
box.innerHTML=h;
var pv=box.querySelector(".pv");
function paint(){
pv.style.background="linear-gradient(135deg,"+c1.value+","+c2.value+")";
var sws=box.querySelectorAll(".sw");
for(var i=0;i<sws.length;i++){
var t=TH[i];
sws[i].className="sw"+((c1.value.toLowerCase()===t.a&&c2.value.toLowerCase()===t.b)?" on":"");
}
}
box.addEventListener("click",function(e){
var b=e.target.closest?e.target.closest(".sw"):null;
if(!b)return;
var t=TH[+b.getAttribute("data-i")];
c1.value=t.a;c2.value=t.b;
fire(c1);fire(c2);
paint();
});
c1.addEventListener("input",paint);
c2.addEventListener("input",paint);
paint();
return box;
}

function scan(){
var cs=document.querySelectorAll("input[type=color]");
for(var i=0;i<cs.length-1;i++){
var c1=cs[i],c2=cs[i+1];
if(c1.__th||c2.__th)continue;
c1.__th=1;c2.__th=1;
var anchor=c1.closest("label");
if(!anchor){var p=c1.previousElementSibling;anchor=(p&&p.tagName==="LABEL")?p:c1;}
if(!anchor.parentNode)continue;
anchor.parentNode.insertBefore(build(c1,c2),anchor);
i++;
}
}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
scan();
})();

(function(){
var KEY="marsa_draft_v1",TTL=3*24*3600*1000;
var L={
ar:{note:"يُحفظ ما تكتبه تلقائياً",clear:"مسح المسودة"},
fr:{note:"Votre saisie est enregistrée automatiquement",clear:"Effacer le brouillon"},
en:{note:"Your input is saved automatically",clear:"Clear draft"}
};
var restoring=false;

function lang(){var l=document.documentElement.lang;return L[l]?l:"ar";}
function load(){try{var d=JSON.parse(localStorage.getItem(KEY)||"null");if(d&&d.t&&Date.now()-d.t<TTL&&d.v)return d.v;}catch(e){}return null;}
function save(v){try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),v:v}));}catch(e){}}
function clear(){try{localStorage.removeItem(KEY);}catch(e){}}
function isAdd(f){return (f.getAttribute("onsubmit")||"").indexOf("addProduct")>-1;}

function collect(f){
var v={},txt=false;
for(var i=0;i<f.elements.length;i++){
var e=f.elements[i];
if(!e.name||/^(file|password|submit|button)$/.test(e.type))continue;
if(e.type==="radio"){if(e.checked)v[e.name]=e.value;}
else if(e.type==="checkbox"){v[e.name]=e.checked;}
else{v[e.name]=e.value;if(e.type!=="select-one"&&String(e.value).trim())txt=true;}
}
return {v:v,txt:txt};
}

function restore(f,v){
restoring=true;
try{
Object.keys(v).forEach(function(n){
var el=f.elements[n];
if(!el)return;
if(el.length&&!el.tagName){
for(var i=0;i<el.length;i++){if(el[i].type==="radio"){el[i].checked=(el[i].value===v[n]);}}
return;
}
if(el.type==="checkbox"){el.checked=!!v[n];return;}
if(el.tagName==="SELECT"){
var ok=false;
for(var j=0;j<el.options.length;j++){if(el.options[j].value===v[n]){ok=true;break;}}
if(!ok)return;
}
if(el.value!==v[n]){
el.value=v[n];
try{el.dispatchEvent(new Event("change",{bubbles:true}));}catch(e){}
}
});
}catch(e){}
restoring=false;
}

function persist(f){
if(restoring)return;
var c=collect(f);
if(c.txt)save(c.v);else clear();
}

function watchSubmit(f){
var b=f.querySelector("button[type=submit]")||f.querySelector("button");
if(!b||!b.disabled)return;
var n=0;
var t=setInterval(function(){
n++;
if(!b.disabled||n>150){clearInterval(t);return;}
var m=document.getElementById("modal");
var closed=!f.isConnected||(m&&getComputedStyle(m).display==="none");
if(closed){clearInterval(t);clear();f.__stale=1;}
},400);
}

function attach(f){
f.__dr=1;
f.__lang=lang();
var v=load();
if(v)restore(f,v);
var l=L[lang()];
var d=document.createElement("div");
d.style.cssText="font-size:13px;color:#5f6b64;margin:2px 0 6px;display:flex;justify-content:space-between;gap:8px";
var a=document.createElement("span");
a.textContent=l.note;
var c=document.createElement("span");
c.textContent=l.clear;
c.style.cssText="color:#b00020;font-weight:bold;cursor:pointer;text-decoration:underline";
c.onclick=function(){clear();restoring=true;try{f.reset();}catch(e){}restoring=false;};
d.appendChild(a);d.appendChild(c);
f.insertBefore(d,f.firstChild);
f.addEventListener("input",function(){persist(f);});
f.addEventListener("change",function(){persist(f);});
f.addEventListener("submit",function(){watchSubmit(f);});
}

function scan(){
var fs=document.querySelectorAll("form");
for(var i=0;i<fs.length;i++){if(!fs[i].__dr&&isAdd(fs[i]))attach(fs[i]);}
}

new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
scan();

/* لا تعيد بناء نموذج الإضافة وهو مفتوح (مثلاً عند العودة للتطبيق) */
var ro=window.renderModal;
if(typeof ro==="function"){
window.renderModal=function(){
try{
var m=document.getElementById("modal");
var f=document.querySelector("#modalbody form");
if(m&&m.style.display==="block"&&f&&f.__dr&&!f.__stale&&f.__lang===lang()&&isAdd(f)&&typeof user!=="undefined"&&user){return;}
}catch(e){}
return ro.apply(this,arguments);
};
}
})();

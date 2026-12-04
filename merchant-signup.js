(function(){
var K='mersa-want-store';
var mb=document.getElementById('modalbody');
if(!mb)return;
var st=document.createElement('style');
st.textContent='.m-or{text-align:center;color:#7a857e;font-size:13px;margin:14px 0 2px}.box button.m-btn{background:linear-gradient(135deg,#b8892b,#d6ad4b);color:#2b2108}';
document.head.appendChild(st);
function fix(){
var a=document.getElementById('aemail');
if(!a||document.getElementById('mBtn'))return;
var b=mb.querySelectorAll('button');
var last=b[b.length-1];
if(!last)return;
last.insertAdjacentHTML('afterend','<div class="m-or">هل أنت تاجر؟</div><button id="mBtn" class="m-btn" onclick="merchantSignup()">إنشاء حساب تاجر</button>');
}
function note(){
var h=mb.querySelector('h2');
if(!h||h.textContent.indexOf('إنشاء متجري')<0||document.getElementById('mNote'))return;
h.insertAdjacentHTML('afterend','<p id="mNote" style="background:#e6f6ec;color:#075b35;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.8">أهلاً بك تاجراً في المرصة. أدخل بيانات متجرك، وسيظهر للزوار مباشرة بعد الإنشاء، ويمكنك تعديله في أي وقت.</p>');
}
new MutationObserver(function(){fix();note();}).observe(mb,{childList:true,subtree:true});
fix();
window.merchantSignup=function(){
try{localStorage.setItem(K,'1');}catch(e){}
window.authAct('signup');
};
function check(u){
var f=null;
try{f=localStorage.getItem(K);}catch(e){}
if(!f||!u)return;
var fresh=true;
try{fresh=(Date.now()-new Date(u.created_at).getTime())<3*86400000;}catch(e){}
if(!fresh){try{localStorage.removeItem(K);}catch(e){}return;}
setTimeout(async function(){
if(typeof user==='undefined'||!user)return;
var r=await sb.from('seller_stores').select('id').eq('user_id',user.id).maybeSingle();
if(r.error)return;
try{localStorage.removeItem(K);}catch(e){}
if(!r.data)window.openMyStore();
},600);
}
sb.auth.onAuthStateChange(function(e,s){
if(s&&s.user)check(s.user);
});
})();

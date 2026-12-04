(function(){
var st=document.createElement('style');
st.textContent='.header-actions .acctBtn{background:rgba(255,255,255,.13);color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:12px;height:38px;padding:0 12px;font-size:14px;font-weight:bold;display:none}';
document.head.appendChild(st);
var acct=document.getElementById('acct');
var box=document.querySelector('.header-actions');
if(!acct||!box)return;
var re=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
var btn=document.createElement('button');
btn.className='acctBtn';
btn.textContent='حسابي';
box.insertBefore(btn,box.firstChild);
function update(){
var n=acct.querySelectorAll('button').length;
if(n>1){acct.style.display='none';btn.style.display='inline-block';}
else{acct.style.display='';btn.style.display='none';}
}
new MutationObserver(update).observe(acct,{childList:true,subtree:true});
update();
btn.onclick=function(){
var h='<div class="mh">حسابي</div>';
var src=acct.querySelectorAll('button');
src.forEach(function(b,i){
h+='<button class="mrow" data-i="'+i+'">'+b.textContent.replace(re,'').trim()+'</button>';
});
h+='<button class="mrow mclose" data-i="x">إغلاق</button>';
var sheet=document.getElementById('moresheet');
sheet.innerHTML=h;
sheet.querySelectorAll('button').forEach(function(r){
r.onclick=function(){
document.getElementById('more').style.display='none';
var i=r.getAttribute('data-i');
if(i!=='x')src[i].click();
};
});
document.getElementById('more').style.display='block';
};
})();

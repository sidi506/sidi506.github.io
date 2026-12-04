(function(){
function lum(c){
var m=c.match(/\d+(\.\d+)?/g);
if(!m||m.length<3)return null;
if(m.length>=4&&parseFloat(m[3])<0.5)return null;
return (m[0]*299+m[1]*587+m[2]*114)/1000;
}
function fix(root){
root.querySelectorAll('button,a').forEach(function(el){
if(el.classList.contains('x'))return;
var cs=getComputedStyle(el);
var bg=lum(cs.backgroundColor);
if(bg===null)return;
var fg=lum(cs.color);
if(fg!==null&&Math.abs(bg-fg)<90){
el.style.setProperty('color',bg>150?'#1b2b21':'#ffffff','important');
}
});
}
var m=document.getElementById('modalbody');
if(!m)return;
new MutationObserver(function(){fix(m);}).observe(m,{childList:true,subtree:true});
var st=document.createElement('style');
st.textContent='.products-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}';
document.head.appendChild(st);
})();

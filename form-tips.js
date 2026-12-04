(function(){
var m=document.getElementById('modalbody');
if(!m)return;
var X={
ar:{d:'اكتب الحالة (جديد أو مستعمل) والمقاس أو الأبعاد وأي تفاصيل مهمة',t:'نصيحة: صوّر المنتج في ضوء النهار على خلفية فارغة، والمنتج في المنتصف. الصور الواضحة تبيع أسرع. الحد الأقصى 5 صور.'},
fr:{d:"Indiquez l'état (neuf ou occasion), la taille ou les dimensions et les détails utiles",t:"Conseil : photographiez le produit en lumière du jour sur un fond vide, au centre. Des photos nettes se vendent plus vite. 5 photos maximum."},
en:{d:'Write the condition (new or used), size or dimensions and any key details',t:'Tip: photograph the product in daylight on a plain background, centered. Clear photos sell faster. Up to 5 photos.'}
};
function fix(){
var f=m.querySelector('input[name="ptitle"]');
if(!f||!f.form||f.form.getAttribute('data-tips'))return;
var form=f.form;
form.setAttribute('data-tips','1');
var x=X[document.documentElement.lang]||X.ar;
var d=form.elements['pdesc'];
if(d){d.required=true;d.minLength=15;d.placeholder=x.d;}
var img=form.elements['pimages'];
if(img){
var tip=document.createElement('p');
tip.style.cssText='background:#fff7df;color:#795512;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.8;margin:6px 0';
tip.textContent=x.t;
img.parentNode.insertBefore(tip,img);
}
}
new MutationObserver(fix).observe(m,{childList:true,subtree:true});
fix();
})();

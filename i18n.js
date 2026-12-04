(function(){
var D=[
["متاجر مميزة","Boutiques en vedette","Featured stores"],
["اكتشف متاجر التجار ومنتجاتهم","Découvrez les boutiques et leurs produits","Discover merchants' stores and their products"],
["عرض الكل ←","Voir tout →","View all →"],
["جارٍ تحميل المتاجر...","Chargement des boutiques...","Loading stores..."],
["لا توجد متاجر منشورة حالياً","Aucune boutique publiée pour le moment","No published stores yet"],
["الإعدادات","Paramètres","Settings"],
["اللغة ▾","Langue ▾","Language ▾"],
["الإشعارات","Notifications","Notifications"],
["المظهر","Apparence","Appearance"],
["ستصلك هنا تنبيهات المرصة المهمة، مثل تحديثات المنتجات والأنشطة الجديدة.","Vous recevrez ici les alertes importantes d'Al Mersa, comme les mises à jour des produits et les nouveautés.","You will receive important Al Mersa alerts here, such as product updates and new activity."],
["سيتم تفعيل نظام الإشعارات عند اكتمال ربطه بالخلفية.","Le système de notifications sera activé une fois relié au serveur.","Notifications will be enabled once connected to the backend."],
["حسناً","OK","OK"],
["مظهر التطبيق","Apparence de l'application","App appearance"],
["الوضع الفاتح","Mode clair","Light mode"],
["الوضع الداكن","Mode sombre","Dark mode"],
["إغلاق","Fermer","Close"],
["حسابي","Mon compte","My account"],
["لوحة التحكم","Tableau de bord","Dashboard"],
["لوحة متجري","Ma boutique","My store"],
["رجوع","Retour","Back"],
["المتجر","Boutique","Store"],
["لوحة المدير","Espace administrateur","Admin panel"],
["زيارة المتجر","Voir la boutique","Visit store"],
["زيارة متجر البائع","Voir la boutique","Visit store"],
["مشاركة","Partager","Share"],
["مشاركة المنتج","Partager le produit","Share product"],
["المنتج غير متاح","Produit indisponible","Product unavailable"],
["رابط المتجر غير متاح","Lien de la boutique indisponible","Store link unavailable"],
["تم نسخ رابط المتجر بنجاح","Lien de la boutique copié","Store link copied"],
["انسخ رابط المتجر:","Copiez le lien de la boutique :","Copy the store link:"],
["انسخ معلومات المنتج:","Copiez les informations du produit :","Copy the product details:"],
["تم نسخ رابط ومعلومات المنتج","Lien et informations du produit copiés","Product link and details copied"],
["هذا المنتج غير متاح حالياً","Ce produit n'est pas disponible actuellement","This product is currently unavailable"],
["هذا المتجر غير متاح حالياً","Cette boutique n'est pas disponible actuellement","This store is currently unavailable"],
["تعذر فتح الرابط حالياً","Impossible d'ouvrir le lien pour le moment","Unable to open the link right now"],
["جارٍ تحميل المتجر...","Chargement de la boutique...","Loading store..."],
["تعذر تحميل منتجات المتجر.","Impossible de charger les produits de la boutique.","Could not load the store products."],
["متجر على المرصة","Boutique sur Al Mersa","Store on Al Mersa"],
["مرحباً بكم في متجرنا","Bienvenue dans notre boutique","Welcome to our store"],
["واتساب المتجر","WhatsApp de la boutique","Store WhatsApp"],
["مشاركة المتجر","Partager la boutique","Share store"],
["منتجات المتجر","Produits de la boutique","Store products"],
["اكتشف ما يقدمه هذا المتجر","Découvrez ce que propose cette boutique","Discover what this store offers"],
["لا توجد منتجات في هذا المتجر حالياً","Aucun produit dans cette boutique pour le moment","No products in this store yet"],
["جميع المتاجر","Toutes les boutiques","All stores"],
["تعديل","Modifier","Edit"],
["يجب تسجيل الدخول أولاً","Vous devez d'abord vous connecter","Please log in first"],
["جارٍ تحميل بيانات متجرك...","Chargement des données de votre boutique...","Loading your store data..."],
["جارٍ تحميل لوحة متجرك...","Chargement de votre tableau de bord...","Loading your store dashboard..."],
["لوحة إدارة متجرك","Gestion de votre boutique","Manage your store"],
["منتجات متجرك","Produits de votre boutique","Your store products"],
["تعديل بيانات المتجر","Modifier les infos de la boutique","Edit store details"],
["＋ إضافة منتج جديد","＋ Ajouter un produit","＋ Add a product"],
["منتجاتي","Mes produits","My products"],
["لم تضف أي منتجات بعد.","Vous n'avez encore ajouté aucun produit.","You haven't added any products yet."],
["إغلاق لوحة البائع","Fermer","Close"],
["إنشاء متجري","Créer ma boutique","Create my store"],
["اسم المتجر","Nom de la boutique","Store name"],
["رابط المتجر المختصر","Lien court de la boutique","Short store link"],
["وصف المتجر","Description de la boutique","Store description"],
["رقم واتساب","Numéro WhatsApp","WhatsApp number"],
["المدينة","Ville","City"],
["هوية المتجر","Identité de la boutique","Store identity"],
["شعار المتجر","Logo de la boutique","Store logo"],
["صورة غلاف المتجر","Photo de couverture","Store cover photo"],
["إنشاء المتجر","Créer la boutique","Create store"],
["إلغاء","Annuler","Cancel"],
["مثلاً: متجر آبو","Ex : Boutique Abou","e.g. Abou Store"],
["عرّف الزبائن بمتجرك","Présentez votre boutique aux clients","Tell customers about your store"],
["نواكشوط","Nouakchott","Nouakchott"],
["نواذيبو","Nouadhibou","Nouadhibou"],
["جارٍ رفع الصور وإنشاء المتجر...","Envoi des images et création...","Uploading images and creating the store..."],
["🎉 تم إنشاء متجرك!","🎉 Votre boutique est créée !","🎉 Your store has been created!"],
["أصبح متجرك منشوراً الآن! 🎉 ويمكن للزوار اكتشافه والتواصل معك.","Votre boutique est maintenant publiée ! 🎉 Les visiteurs peuvent la découvrir et vous contacter.","Your store is now live! 🎉 Visitors can discover it and contact you."],
["تعديل متجري","Modifier ma boutique","Edit my store"],
["ألوان وهوية المتجر","Couleurs et identité","Store colors and identity"],
["اللون الأساسي","Couleur principale","Primary color"],
["اللون الثانوي","Couleur secondaire","Accent color"],
["الشعار الحالي","Logo actuel","Current logo"],
["لا يوجد شعار حالياً","Aucun logo pour le moment","No logo yet"],
["تغيير الشعار","Changer le logo","Change logo"],
["صورة الغلاف الحالية","Couverture actuelle","Current cover"],
["لا توجد صورة غلاف حالياً","Aucune couverture pour le moment","No cover yet"],
["تغيير صورة الغلاف","Changer la couverture","Change cover"],
["🟢 المتجر منشور","🟢 Boutique publiée","🟢 Store published"],
["⚪ المتجر غير منشور","⚪ Boutique non publiée","⚪ Store not published"],
["👁 معاينة متجري","👁 Aperçu de ma boutique","👁 Preview my store"],
["حفظ التعديلات","Enregistrer les modifications","Save changes"],
["جارٍ رفع الصور وحفظ التعديلات...","Envoi des images et enregistrement...","Uploading images and saving..."],
["✅ تم تحديث متجرك","✅ Boutique mise à jour","✅ Your store was updated"],
["تم حفظ البيانات والصور بنجاح.","Les données et les images ont été enregistrées.","Data and images were saved successfully."],
["الحد الأقصى 5 صور","5 photos maximum","Maximum 5 photos"],
["هل أنت تاجر؟","Vous êtes commerçant ?","Are you a merchant?"],
["إنشاء حساب تاجر","Créer un compte marchand","Create a merchant account"],
["أهلاً بك تاجراً في المرصة. أدخل بيانات متجرك، وسيظهر للزوار مباشرة بعد الإنشاء، ويمكنك تعديله في أي وقت.","Bienvenue sur Al Mersa. Renseignez votre boutique : elle sera visible immédiatement et vous pourrez la modifier à tout moment.","Welcome to Al Mersa. Enter your store details; it will be visible right after creation and you can edit it anytime."]
];
var M=Object.create(null);
D.forEach(function(r){M[r[0]]={fr:r[1],en:r[2]};});
var P=[
[/^(\d+) منتج$/,"$1 produit(s)","$1 product(s)"],
[/^تعذر إنشاء المتجر: ([\s\S]*)$/,"Impossible de créer la boutique : $1","Could not create the store: $1"],
[/^تعذر حفظ التعديلات: ([\s\S]*)$/,"Impossible d'enregistrer : $1","Could not save changes: $1"]
];
var AR=/[\u0600-\u06FF]/;
var st=document.createElement('style');
st.textContent='html[dir="ltr"] #pvback svg{transform:scaleX(-1)}';
document.head.appendChild(st);
function lang(){var l=document.documentElement.lang;return l==='fr'||l==='en'?l:'ar';}
function tr(s,l){
var t=s.trim();
if(!t)return null;
var k=t.replace(/\uFE0F/g,'').replace(/\s+/g,' ');
var out=null;
if(M[k]){out=M[k][l];}
else{
for(var i=0;i<P.length;i++){
if(P[i][0].test(k)){out=k.replace(P[i][0],P[i][l==='fr'?1:2]);break;}
}
}
if(out==null)return null;
var a=s.indexOf(t);
return s.slice(0,a)+out+s.slice(a+t.length);
}
var ts=new WeakMap();
function doText(n,l){
var p=n.parentNode;
if(p&&(p.nodeName==='TEXTAREA'||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'))return;
var v=n.nodeValue,s=ts.get(n);
if(!s||s.v!==v){
if(!s&&!AR.test(v))return;
s={o:v,v:v};
ts.set(n,s);
}
var w=l==='ar'?s.o:(tr(s.o,l)||s.o);
if(w!==v){n.nodeValue=w;s.v=w;}
}
var AT=['placeholder','aria-label','title'];
var as=new WeakMap();
function doAttr(el,l){
AT.forEach(function(a){
var v=el.getAttribute(a);
if(v==null)return;
var m=as.get(el);
if(!m){m={};as.set(el,m);}
var s=m[a];
if(!s||s.v!==v){
if(!s&&!AR.test(v))return;
s={o:v,v:v};
m[a]=s;
}
var w=l==='ar'?s.o:(tr(s.o,l)||s.o);
if(w!==v){el.setAttribute(a,w);s.v=w;}
});
}
function walk(r,l){
if(r.nodeType===3){doText(r,l);return;}
if(r.nodeType!==1)return;
if(r.nodeName==='SCRIPT'||r.nodeName==='STYLE')return;
doAttr(r,l);
var w=document.createTreeWalker(r,5,{acceptNode:function(n){
return (n.nodeType===1&&(n.nodeName==='SCRIPT'||n.nodeName==='STYLE'))?2:1;
}});
var n;
while((n=w.nextNode())){
if(n.nodeType===3)doText(n,l);else doAttr(n,l);
}
}
var tm=null;
function run(){tm=null;walk(document.body,lang());}
function sched(){if(tm)return;tm=setTimeout(run,30);}
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,characterData:true});
new MutationObserver(sched).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
['alert','confirm','prompt'].forEach(function(k){
var o=window[k];
window[k]=function(m){
var a=Array.prototype.slice.call(arguments);
if(typeof m==='string'&&lang()!=='ar'){
var t=tr(m,lang());
if(t)a[0]=t;
}
return o.apply(window,a);
};
});
run();
})();

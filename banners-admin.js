(function(){
var changed=false,panel=null,btn=null,rows=[],st=null,list=null;

function adm(){try{return typeof isAdmin!=="undefined"&&isAdmin===true}catch(e){return false}}
function el(tag,css,txt){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
function msg(t,bad){if(!st)return;st.textContent=t;st.style.color=bad?"#c0392b":"#0755D9"}
function mk(txt,bg,fn){
  var b=el("button","border:0;border-radius:10px;padding:9px 12px;font-size:14px;font-weight:700;color:#fff;background:"+bg+";cursor:pointer",txt);
  b.type="button";b.onclick=fn;return b;
}
function field(ph){
  var i=document.createElement("input");
  i.placeholder=ph;
  i.style.cssText="width:100%;box-sizing:border-box;padding:10px;margin:4px 0;border:1px solid #cfd8e6;border-radius:10px;font-size:14px;background:#fff";
  return i;
}

function shrink(file){
  return new Promise(function(ok,no){
    var u=URL.createObjectURL(file),im=new Image();
    im.onload=function(){
      var W=1200,H=600,c=document.createElement("canvas");
      c.width=W;c.height=H;
      var x=c.getContext("2d"),s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s;
      x.drawImage(im,(W-w)/2,(H-h)/2,w,h);
      URL.revokeObjectURL(u);
      c.toBlob(function(b){b?ok(b):no(new Error("blob"))},"image/jpeg",0.82);
    };
    im.onerror=function(){URL.revokeObjectURL(u);no(new Error("img"))};
    im.src=u;
  });
}

async function load(){
  msg("جارٍ التحميل...");
  var r=await sb.from("banners").select("*").order("sort_order",{ascending:true});
  if(r.error){msg("تعذر تحميل الصور",1);return}
  rows=r.data||[];
  msg("");
  draw();
}

function draw(){
  list.innerHTML="";
  if(!rows.length){list.appendChild(el("div","padding:20px;text-align:center;color:#666","لا توجد صور بعد"));return}
  rows.forEach(function(b,i){
    var card=el("div","background:#fff;border-radius:14px;padding:10px;margin-bottom:12px;box-shadow:0 2px 8px rgba(7,21,47,.12)");
    var im=el("img","width:100%;aspect-ratio:2/1;object-fit:cover;border-radius:10px;display:block;background:#dfe6f1");
    im.src=b.image_url;
    card.appendChild(im);
    var t=b.title_ar||b.title_fr||b.title_en||"بدون عنوان";
    card.appendChild(el("div","margin:8px 0 4px;font-weight:700;color:#07152F",(i+1)+". "+t+(b.is_active?"":"  (مخفية)")));
    var row=el("div","display:flex;gap:6px;flex-wrap:wrap");
    row.appendChild(mk("أعلى","#0755D9",function(){move(i,-1)}));
    row.appendChild(mk("أسفل","#0755D9",function(){move(i,1)}));
    row.appendChild(mk(b.is_active?"إخفاء":"إظهار","#6b7a90",function(){toggle(b)}));
    row.appendChild(mk("حذف","#c0392b",function(){remove(b)}));
    card.appendChild(row);
    list.appendChild(card);
  });
}

async function move(i,d){
  var j=i+d;
  if(j<0||j>=rows.length)return;
  var a=rows.slice(),t=a[i];a[i]=a[j];a[j]=t;
  msg("جارٍ الحفظ...");
  for(var k=0;k<a.length;k++){
    if(a[k].sort_order!==k+1){
      var r=await sb.from("banners").update({sort_order:k+1}).eq("id",a[k].id);
      if(r.error){msg("فشل الحفظ",1);return}
    }
  }
  changed=true;
  load();
}

async function toggle(b){
  msg("جارٍ الحفظ...");
  var r=await sb.from("banners").update({is_active:!b.is_active}).eq("id",b.id);
  if(r.error){msg("فشل الحفظ",1);return}
  changed=true;
  load();
}

async function remove(b){
  if(!confirm("هل تريد حذف هذه الصورة؟"))return;
  msg("جارٍ الحذف...");
  var r=await sb.from("banners").delete().eq("id",b.id);
  if(r.error){msg("فشل الحذف",1);return}
  var m="/object/public/banners/",i=(b.image_url||"").indexOf(m);
  if(i>=0){
    try{await sb.storage.from("banners").remove([decodeURIComponent(b.image_url.slice(i+m.length))])}catch(e){}
  }
  changed=true;
  load();
}

function openPanel(){
  if(panel)return;
  panel=el("div","position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:#f4f7fb;overflow:auto;direction:rtl;padding:14px 14px 90px;box-sizing:border-box");
  var top=el("div","display:flex;justify-content:space-between;align-items:center;margin-bottom:10px");
  top.appendChild(el("div","font-size:18px;font-weight:700;color:#07152F","إدارة صور الشريط"));
  top.appendChild(mk("إغلاق","#07152F",closePanel));
  panel.appendChild(top);

  st=el("div","min-height:22px;margin:6px 0;font-size:14px");
  panel.appendChild(st);

  var form=el("div","background:#fff;border-radius:14px;padding:12px;margin-bottom:14px;box-shadow:0 2px 8px rgba(7,21,47,.12)");
  form.appendChild(el("div","font-weight:700;margin-bottom:6px;color:#07152F","إضافة صورة جديدة"));
  var file=document.createElement("input");
  file.type="file";file.accept="image/*";
  file.style.cssText="width:100%;margin:6px 0";
  var tAr=field("العنوان بالعربية (اختياري)");
  var tFr=field("Titre en français (facultatif)");
  var tEn=field("Title in English (optional)");
  var lk=field("رابط عند الضغط على الصورة (اختياري)");
  lk.style.direction="ltr";
  form.appendChild(file);form.appendChild(tAr);form.appendChild(tFr);form.appendChild(tEn);form.appendChild(lk);
  form.appendChild(el("div","font-size:12px;color:#6b7a90;margin:4px 0 8px","تُصغَّر الصورة تلقائياً إلى 1200×600 لتكون خفيفة."));
  form.appendChild(mk("رفع ونشر","#FF7900",async function(){
    var f=file.files&&file.files[0];
    if(!f){msg("اختر صورة أولاً",1);return}
    if(!/^image\//.test(f.type)){msg("الملف ليس صورة",1);return}
    var link=lk.value.trim();
    if(link&&!/^https?:\/\//i.test(link)){msg("الرابط يجب أن يبدأ بـ https://",1);return}
    msg("جارٍ التجهيز والرفع...");
    try{
      var blob=await shrink(f);
      var path=Date.now()+".jpg";
      var up=await sb.storage.from("banners").upload(path,blob,{contentType:"image/jpeg",upsert:false});
      if(up.error){msg("فشل الرفع: "+up.error.message,1);return}
      var url=sb.storage.from("banners").getPublicUrl(path).data.publicUrl;
      var max=rows.reduce(function(m,r){return Math.max(m,r.sort_order||0)},0);
      var ins=await sb.from("banners").insert({
        image_url:url,
        title_ar:tAr.value.trim()||null,
        title_fr:tFr.value.trim()||null,
        title_en:tEn.value.trim()||null,
        link_url:link||null,
        sort_order:max+1
      });
      if(ins.error){msg("فشل الحفظ: "+ins.error.message,1);return}
      file.value="";tAr.value="";tFr.value="";tEn.value="";lk.value="";
      changed=true;
      msg("تمت الإضافة ✓");
      var r2=await sb.from("banners").select("*").order("sort_order",{ascending:true});
      rows=r2.data||[];
      draw();
    }catch(e){msg("حدث خطأ، حاول مرة أخرى",1)}
  }));
  panel.appendChild(form);

  list=el("div");
  panel.appendChild(list);
  document.body.appendChild(panel);
  load();
}

function closePanel(){
  if(panel){panel.remove();panel=null}
  if(changed){changed=false;location.reload()}
}

setInterval(function(){
  if(adm()){
    if(!btn){
      btn=el("button","position:fixed;bottom:96px;left:12px;z-index:9000;border:0;border-radius:22px;padding:10px 14px;background:#FF7900;color:#fff;font-weight:700;font-size:13px;box-shadow:0 4px 12px rgba(7,21,47,.3);cursor:pointer","صور الشريط");
      btn.onclick=openPanel;
      document.body.appendChild(btn);
    }
  }else if(btn){btn.remove();btn=null}
},1500);
})();

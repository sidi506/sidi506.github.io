(function(){
  var W=1080,H=1920,R=1008,L=72;

  function rr(c,x,y,w,h,r){
    c.beginPath();
    c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
  }
  function fit(c,t,max){
    if(c.measureText(t).width<=max)return t;
    while(t.length>1&&c.measureText(t+'…').width>max)t=t.slice(0,-1);
    return t+'…';
  }
  var F='"Segoe UI",Tahoma,"Noto Sans Arabic",sans-serif';

  function draw(title,price,img){
    var cv=document.createElement('canvas');cv.width=W;cv.height=H;
    var c=cv.getContext('2d');
    c.fillStyle='#0755D9';c.fillRect(0,0,W,H);
    c.textBaseline='middle';

    c.direction='ltr';c.textAlign='right';c.fillStyle='#fff';
    c.font='800 60px '+F;c.fillText('SENVO',R,124);

    c.direction='rtl';c.font='700 32px '+F;
    var pw=c.measureText('متجر جديد').width+64;
    c.fillStyle='#FF7900';rr(c,L,88,pw,72,36);c.fill();
    c.fillStyle='#07152F';c.textAlign='center';c.fillText('متجر جديد',L+pw/2,124);

    c.textAlign='right';c.fillStyle='#fff';c.font='800 92px '+F;
    c.fillText('متجرك على الإنترنت',R,284);
    c.fillText('جاهز في دقائق',R,404);
    c.fillStyle='#FF7900';rr(c,R-168,488,168,12,6);c.fill();

    c.fillStyle='#fff';c.font='500 40px '+F;
    c.fillText('اعرض منتجاتك واستقبل طلبات زبائنك',R,558);
    c.fillText('مباشرة على واتساب',R,618);

    c.fillStyle='#fff';rr(c,L,704,936,952,48);c.fill();

    c.save();rr(c,104,736,872,540,32);c.clip();
    c.fillStyle='#E8F0FE';c.fillRect(104,736,872,540);
    if(img){
      var s=Math.min(872/img.width,540/img.height);
      var iw=img.width*s,ih=img.height*s;
      c.drawImage(img,104+(872-iw)/2,736+(540-ih)/2,iw,ih);
    }
    c.restore();

    c.textAlign='right';c.fillStyle='#07152F';c.font='800 48px '+F;
    c.fillText(fit(c,title,872),976,1307);
    c.fillStyle='#0755D9';c.font='800 56px '+F;
    c.fillText(fit(c,price,872),976,1391);
    c.fillStyle='#07152F';c.font='500 32px '+F;
    c.fillText('متوفر الآن على SENVO',976,1470);

    c.fillStyle='#0a7d3b';rr(c,104,1512,872,112,28);c.fill();
    c.fillStyle='#fff';c.textAlign='center';c.font='700 40px '+F;
    c.fillText('تواصل عبر واتساب',540,1568);

    c.textAlign='right';c.font='800 40px '+F;
    c.fillText('أنشئ متجرك مجاناً',R,1810);
    c.direction='ltr';c.textAlign='left';c.font='500 32px '+F;
    c.fillText('sidi506.github.io',L,1810);
    return cv;
  }

  function make(d,btn){
    var h2=d.querySelector('h2'),pr=d.querySelector('.price'),im=d.querySelector('#productMainImage');
    var title=h2?h2.textContent.trim():'';
    var price=pr?pr.textContent.trim():'';
    var link='';
    var sb=d.querySelector('[onclick^="shareProduct"]');
    if(sb){
      var m=(sb.getAttribute('onclick')||'').match(/shareProduct\('([^']+)'\)/);
      if(m)link=location.origin+location.pathname+'?product='+encodeURIComponent(m[1]);
    }
    var old=btn.textContent;btn.textContent='جارٍ التحضير...';btn.disabled=true;
    function finish(img){
      var cv=draw(title,price,img);
      cv.toBlob(function(b){
        btn.textContent=old;btn.disabled=false;
        if(!b){alert('تعذّر إنشاء الإعلان');return;}
        var f=new File([b],'senvo-ad.png',{type:'image/png'});
        var data={files:[f],text:(title+' '+link).trim()};
        if(navigator.canShare&&navigator.canShare(data)){
          navigator.share(data).catch(function(){});
        }else{
          var a=document.createElement('a');
          a.href=URL.createObjectURL(b);a.download='senvo-ad.png';
          document.body.appendChild(a);a.click();a.remove();
        }
      },'image/png');
    }
    if(im&&im.src){
      var i=new Image();i.crossOrigin='anonymous';
      i.onload=function(){finish(i);};
      i.onerror=function(){finish(null);};
      i.src=im.src;
    }else{finish(null);}
  }

  function add(){
    var d=document.querySelector('#modalbody .product-details');
    if(!d||d.querySelector('#adBtn'))return;
    var pr=d.querySelector('.price');
    if(!pr)return;
    var b=document.createElement('button');
    b.id='adBtn';b.className='btn';b.textContent='🖼️ إنشاء إعلان';
    b.onclick=function(){make(d,b);};
    pr.insertAdjacentElement('afterend',b);
  }

  document.addEventListener('DOMContentLoaded',function(){
    var mb=document.getElementById('modalbody');
    if(!mb)return;
    new MutationObserver(add).observe(mb,{childList:true,subtree:true});
  });
})();

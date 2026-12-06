(function(){
function dd(t){
var seen={};
return String(t).replace(/https?:\/\/[^\s]+/g,function(u){
if(seen[u])return "";
seen[u]=1;
return u;
}).replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
}

if(typeof navigator.share==="function"){
var os=navigator.share.bind(navigator);
navigator.share=function(d){
try{
if(d){
d=Object.assign({},d);
if(d.text){d.text=dd(d.text);}
if(d.url&&d.text&&d.text.indexOf(d.url)>-1){delete d.url;}
}
}catch(e){}
return os(d);
};
}

var ow=window.open;
window.open=function(u){
try{
if(typeof u==="string"&&/(wa\.me|whatsapp\.com)/.test(u)){
var m=u.match(/([?&]text=)([^&]*)/);
if(m){
u=u.replace(m[0],m[1]+encodeURIComponent(dd(decodeURIComponent(m[2]))));
}
}
}catch(e){}
return ow.apply(window,[u].concat([].slice.call(arguments,1)));
};
})();

(()=>{
const $=i=>document.getElementById(i),logo=$("logo");let n=0,i=0,timer;logo.src=IMG.logo;
function go(k){i=n?k%n:0;const im=$("track").children[i];if(!im)return;$("track").style.transform=`translateX(-${i*100}%)`;$("win").style.height=im.offsetHeight+"px";[...$("dots").children].forEach((d,j)=>d.className=j==i?"on":"")}
db.collection("media").onSnapshot(s=>{const d=s.docs.map(x=>({id:x.id,src:x.data().src})).filter(x=>x.src?.startsWith("data:image/"));
const l=d.find(x=>x.id=="logo");logo.src=l?l.src:IMG.logo;
let b=d.filter(x=>x.id!="logo");if(!b.length&&FREE())b=[{src:IMG.banner}];n=b.length;ban.hidden=!n;$("track").replaceChildren(...b.map(x=>{const m=new Image();m.alt="Offer banner";m.onload=()=>go(i);m.src=x.src;return m}));
$("dots").innerHTML=n>1?"<i></i>".repeat(n):"";clearInterval(timer);if(n>1)timer=setInterval(()=>go(i+1),10000);go(0)});
addEventListener("resize",()=>go(i));
})();

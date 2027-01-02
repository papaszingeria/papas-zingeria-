(()=>{
const $=i=>document.getElementById(i),logo=$("logo");let n=0,i=0,timer;logo.src=IMG.logo;
function auto(wait){clearTimeout(timer);if(n>1)timer=setTimeout(()=>{go(i+1);auto()},wait||4000)}
function go(k){i=n?(k%n+n)%n:0;const im=$("track").children[i];if(!im)return;$("track").style.transform=`translateX(-${i*100}%)`;$("win").style.height=im.offsetHeight+"px";[...$("dots").children].forEach((d,j)=>d.className=j==i?"on":"")}
db.collection("media").onSnapshot(s=>{const m=s.docs.map(x=>({id:x.id,src:x.data().src,link:x.data().link})).filter(x=>x.src?.startsWith("data:image/"));
for(const k in PHOTOS)delete PHOTOS[k];m.filter(x=>x.id.startsWith("p_")).forEach(x=>PHOTOS[x.id]=x.src);draw();
const d=m.filter(x=>!x.id.startsWith("p_")).sort((a,b)=>a.id.localeCompare(b.id));
const l=d.find(x=>x.id=="logo");logo.src=l?l.src:IMG.logo;
let b=d.filter(x=>x.id!="logo");if(!b.length&&FREE())b=[{src:IMG.banner}];n=b.length;ban.hidden=!n;$("track").replaceChildren(...b.map(x=>{const m=new Image();m.alt="Offer banner";m.draggable=false;m.onload=()=>go(i);if(x.link){m.style.cursor="pointer";m.onclick=()=>goDish(x.link)}m.src=x.src;return m}));
$("dots").innerHTML=n>1?"<i></i>".repeat(n):"";go(0);auto()});
// swipe with a finger (or drag with a mouse)
const win=$("win"),track=$("track");let x0=null,dx=0,moved=false;
win.addEventListener("pointerdown",e=>{x0=e.clientX;dx=0;moved=false;clearTimeout(timer)});
addEventListener("pointermove",e=>{if(x0===null||n<2)return;dx=e.clientX-x0;if(Math.abs(dx)>8){moved=true;track.style.transition="none";track.style.transform=`translateX(calc(-${i*100}% + ${dx}px))`}});
const end=e=>{if(x0===null)return;x0=null;track.style.transition="";const step=e.type=="pointerup"&&Math.abs(dx)>40?(dx<0?1:-1):0;go(i+step);auto(moved?8000:4000)};
addEventListener("pointerup",end);addEventListener("pointercancel",end);
win.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
addEventListener("resize",()=>go(i));
})();

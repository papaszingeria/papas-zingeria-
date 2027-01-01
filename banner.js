(()=>{
const h=document.querySelector("header"),box=document.createElement("div"),logo=document.createElement("img");
box.append(...h.childNodes);logo.alt="Papa’s Zingeria logo";logo.hidden=true;h.append(logo,box);
const css=document.createElement("style");
css.textContent=`header{display:flex;align-items:center;gap:12px;text-align:left;padding:16px}header h1{font-size:clamp(26px,8vw,44px)}
header>img{width:76px!important;height:76px;object-fit:contain;margin:0!important;border:3px solid #ffcf4a!important;border-radius:16px!important;background:#fff;flex:none}header>img[hidden]{display:none}
#ban{max-width:640px;margin:12px auto 0;padding:0 12px}#win{overflow:hidden;border-radius:16px;box-shadow:0 8px 20px #0005;transition:height .6s}
#track{display:flex;align-items:flex-start;transition:transform .8s ease}#track img{flex:0 0 100%;width:100%;height:auto}
#dots{text-align:center}#dots i{display:inline-block;width:8px;height:8px;margin:6px 3px;border-radius:9px;background:#8886}#dots i.on{width:22px;background:#e8431f}`;
document.head.append(css);
const ban=document.createElement("div");ban.id="ban";ban.hidden=true;ban.innerHTML='<div id="win"><div id="track"></div></div><div id="dots"></div>';h.after(ban);
const $=i=>document.getElementById(i);let n=0,i=0,timer;
function go(k){i=n?k%n:0;const im=$("track").children[i];if(!im)return;$("track").style.transform=`translateX(-${i*100}%)`;$("win").style.height=im.offsetHeight+"px";[...$("dots").children].forEach((d,j)=>d.className=j==i?"on":"")}
db.collection("media").onSnapshot(s=>{const d=s.docs.map(x=>({id:x.id,src:x.data().src})).filter(x=>x.src?.startsWith("data:image/"));
const l=d.find(x=>x.id=="logo");logo.hidden=!l;if(l)logo.src=l.src;
const b=d.filter(x=>x.id!="logo");n=b.length;ban.hidden=!n;$("track").replaceChildren(...b.map(x=>{const m=new Image();m.alt="Offer banner";m.onload=()=>go(i);m.src=x.src;return m}));
$("dots").innerHTML=n>1?"<i></i>".repeat(n):"";clearInterval(timer);if(n>1)timer=setInterval(()=>go(i+1),10000);go(0)});
addEventListener("resize",()=>go(i));
})();

(()=>{
const pick={},links={};let banners=[],logo="",tab="";
const view=()=>document.getElementById("view"),fail=e=>alert("Error: "+e.message);
const card=(k,label,src)=>`<div class="c"><div data-open="${k}" style="width:180px;height:180px;border:2px dashed #ffb627;display:flex;align-items:center;justify-content:center;border-radius:10px;overflow:hidden">${src?`<img src="${src}" style="max-width:100%;max-height:100%">`:label}</div>
<div id="ch" hidden><button data-from="cam">Take A Photo</button><button data-from="file">Browse From Media</button></div>
<button data-msave="${k}">Save</button><button data-mdel="${k}">Remove</button></div>`;
function draw(){if(view().dataset.m!="1")return;
view().innerHTML=`<div><button data-tab="logo">Logo</button><button data-tab="banner">Banner</button></div>`
+(tab=="logo"?card("logo","Upload Logo",pick.logo||logo):"")
+(tab=="banner"?card("banner","Upload Banner",pick.banner)+banners.map((b,n)=>{const k=b.id in links?links[b.id]:b.link,x=all.find(x=>x.k==k);return`<div class="c"><b>Frame ${n+1}</b><img src="${b.src}" style="width:100%;display:block;margin:6px 0"><p style="margin:4px">${x?"🔗 "+esc(x.n):"Not linked"}${b.id in links?" (press Save)":""}</p><button data-link="${b.id}">Linked</button><button data-lsave="${b.id}">Save</button><button data-mdel="${b.id}">Remove</button></div>`}).join(""):"")}
let started=false;
function start(){if(started)return;started=true;db.collection("media").onSnapshot(s=>{const d=s.docs.filter(x=>!x.id.startsWith("p_")).map(x=>({id:x.id,src:x.data().src,link:x.data().link}));logo=d.find(x=>x.id=="logo")?.src||"";banners=d.filter(x=>x.id!="logo").sort((a,b)=>a.id.localeCompare(b.id));draw()},fail)}
function shrink(file,max,limit=700000){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{let w=Math.min(max,im.width),q=.85,u;do{const c=document.createElement("canvas");c.width=w;c.height=Math.round(im.height*w/im.width);c.getContext("2d").drawImage(im,0,0,c.width,c.height);u=c.toDataURL("image/webp",q);w=Math.round(w*.85);q-=.05}while(u.length>limit);URL.revokeObjectURL(im.src);ok(u)};im.onerror=()=>no(new Error("Could not open this picture"));im.src=URL.createObjectURL(file)})}
function choose(cam){const f=document.createElement("input");f.type="file";f.accept="image/*";if(cam)f.capture="environment";
f.onchange=()=>{if(f.files[0])shrink(f.files[0],tab=="logo"?400:1280).then(u=>{pick[tab]=u;draw()}).catch(fail)};f.click()}
const close=()=>document.querySelector(".over")?.remove();
function over(html){close();const o=document.createElement("div");o.className="over";o.innerHTML=`<div>${html}<button class="plain" data-close="1">Cancel</button></div>`;document.body.append(o)}
function photo(key,cam){const f=document.createElement("input");f.type="file";f.accept="image/*";if(cam)f.capture="environment";
f.onchange=()=>{if(f.files[0])shrink(f.files[0],500,90000).then(src=>db.collection("media").doc(photoId(key)).set({src})).then(()=>alert("Picture saved.")).catch(fail)};f.click()}
function dishes(id){over(`<h3 style="margin:0">Choose a dish for this banner</h3><button class="red" data-dish="" data-b="${id}">No link</button>`+catList().map(c=>{const l=ITEMS[c].filter(x=>!live[x.k]?.hide);return l.length?`<h4>${esc(catName(c))}</h4>`+l.map(x=>`<button class="dish" data-dish="${all.indexOf(x)}" data-b="${id}">${esc(x.n)} (Rs. ${esc(live[x.k]?.p??x.p)})</button>`).join(""):""}).join(""))}
document.addEventListener("click",e=>{
const u=e.target.closest("[data-photo],[data-pfrom],[data-prm],[data-link],[data-dish],[data-lsave],[data-close]");
if(u){const g=u.dataset;
if(g.photo){const i=+g.photo;over(`<h3 style="margin:0">${esc(all[i].n)}</h3><button data-pfrom="cam" data-p="${i}">Take A Photo</button><button data-pfrom="file" data-p="${i}">Browse From Media</button>${photos[photoId(all[i].k)]?`<button class="red" data-prm="${i}">Remove picture</button>`:""}`)}
if(g.pfrom){close();photo(all[g.p].k,g.pfrom=="cam")}
if(g.prm){close();db.collection("media").doc(photoId(all[g.prm].k)).delete().catch(fail)}
if(g.link)dishes(g.link);
if(g.dish!==undefined){links[g.b]=g.dish===""?"":all[g.dish].k;close();draw()}
if(g.lsave){const id=g.lsave;if(!(id in links))return alert("Press Linked and choose a dish first.");db.collection("media").doc(id).set({link:links[id]},{merge:true}).then(()=>{delete links[id];draw();alert("Saved.")}).catch(fail)}
if(g.close)close();return}
if(e.target.closest("[data-v]")){view().dataset.m=e.target.dataset.v=="b"?"1":"";if(e.target.dataset.v=="b"){start();draw()}return}
const t=e.target.closest("[data-tab],[data-open],[data-from],[data-msave],[data-mdel]");if(!t)return;const d=t.dataset;
if(d.tab){tab=d.tab;draw()}
if(d.open)document.getElementById("ch").hidden=false;
if(d.from)choose(d.from=="cam");
if(d.msave){const k=d.msave,src=pick[k];if(!src)return alert("Choose a picture first.");db.collection("media").doc(k=="logo"?"logo":"b"+Date.now()).set({src}).then(()=>{delete pick[k];draw();alert("Saved.")}).catch(fail)}
if(d.mdel){const k=d.mdel;if(k=="banner"||(k=="logo"&&pick.logo)){delete pick[k];return draw()}if(confirm("Remove this?"))db.collection("media").doc(k).delete().catch(fail)}
});
})();

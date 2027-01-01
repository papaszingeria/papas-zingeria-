(()=>{
const pick={};let banners=[],logo="",tab="";
const view=()=>document.getElementById("view"),fail=e=>alert("Error: "+e.message);
const card=(k,label,src)=>`<div class="c"><div data-open="${k}" style="width:180px;height:180px;border:2px dashed #ffb627;display:flex;align-items:center;justify-content:center;border-radius:10px;overflow:hidden">${src?`<img src="${src}" style="max-width:100%;max-height:100%">`:label}</div>
<div id="ch" hidden><button data-from="cam">Take A Photo</button><button data-from="file">Browse From Media</button></div>
<button data-msave="${k}">Save</button><button data-mdel="${k}">Remove</button></div>`;
function draw(){if(view().dataset.m!="1")return;
view().innerHTML=`<div><button data-tab="logo">Logo</button><button data-tab="banner">Banner</button></div>`
+(tab=="logo"?card("logo","Upload Logo",pick.logo||logo):"")
+(tab=="banner"?card("banner","Upload Banner",pick.banner)+banners.map(b=>`<div class="c"><img src="${b.src}" style="width:100%"><button data-mdel="${b.id}">Remove</button></div>`).join(""):"")}
let started=false;
function start(){if(started)return;started=true;db.collection("media").onSnapshot(s=>{const d=s.docs.map(x=>({id:x.id,src:x.data().src}));logo=d.find(x=>x.id=="logo")?.src||"";banners=d.filter(x=>x.id!="logo");draw()},fail)}
function shrink(file,max){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>{let w=Math.min(max,im.width),q=.85,u;do{const c=document.createElement("canvas");c.width=w;c.height=Math.round(im.height*w/im.width);c.getContext("2d").drawImage(im,0,0,c.width,c.height);u=c.toDataURL("image/webp",q);w=Math.round(w*.85);q-=.05}while(u.length>700000);URL.revokeObjectURL(im.src);ok(u)};im.onerror=()=>no(new Error("Ye picture nahi khuli"));im.src=URL.createObjectURL(file)})}
function choose(cam){const f=document.createElement("input");f.type="file";f.accept="image/*";if(cam)f.capture="environment";
f.onchange=()=>{if(f.files[0])shrink(f.files[0],tab=="logo"?400:1280).then(u=>{pick[tab]=u;draw()}).catch(fail)};f.click()}
document.addEventListener("click",e=>{
if(e.target.closest("[data-v]")){view().dataset.m=e.target.dataset.v=="b"?"1":"";if(e.target.dataset.v=="b"){start();draw()}return}
const t=e.target.closest("[data-tab],[data-open],[data-from],[data-msave],[data-mdel]");if(!t)return;const d=t.dataset;
if(d.tab){tab=d.tab;draw()}
if(d.open)document.getElementById("ch").hidden=false;
if(d.from)choose(d.from=="cam");
if(d.msave){const k=d.msave,src=pick[k];if(!src)return alert("Pehle picture chunein.");db.collection("media").doc(k=="logo"?"logo":"b"+Date.now()).set({src}).then(()=>{delete pick[k];draw();alert("Save ho gaya.")}).catch(fail)}
if(d.mdel){const k=d.mdel;if(k=="banner"||(k=="logo"&&pick.logo)){delete pick[k];return draw()}if(confirm("Remove karein?"))db.collection("media").doc(k).delete().catch(fail)}
});
})();

const M={
Deals:"Zinger Burger + Small Fries:500|Zinger Burger + 345ml Cold Drink:500|Chicken Spaghetti + 345ml Cold Drink:550|1 Zinger Roll + 1 Zinger Burger:600|Chicken Spaghetti + Chicken Macaroni:650|1 Zinger Burger + 1 Spaghetti:650|1 Zinger Roll (Puri Special) + 1 Zinger Roll (Paratha Special):700|Double Patty Zinger + Plain Fries:750|Regular Zinger + Chilli Fries:750|Buy 2 Zinger Rolls, Get 1 Zinger Roll FREE:850|Buy 1 Get 1 FREE Zinger Burger:850|2 Zinger Burgers + 2 Cold Drinks (345ml):900|1 Zinger Burger + 6 Fried Momos:900|2 Hot & Spicy Zinger Burgers:950|Buy 2 Zinger Burgers, Get 1 Zinger Roll FREE:950|1 Cheese Zinger + 1 Regular Zinger:1000|Buy 2 Spaghetti, Get 1 Zinger Burger FREE:1000|Buy 2 Get 1 FREE Zinger Roll:1000|6 Steam Momos + 6 Fried Momos:1200|5 Zinger Rolls (Without Side & Beverage):1450|2 Spaghetti + 2 Macaroni (Serving 4 Persons):1500|Buy 3 Zinger Burgers, Get 2 Zinger Burgers FREE:1500|3 Regular Zinger Burgers + 3 Cold Drinks (345ml):1600|3 Zinger Burgers + 3 Zinger Rolls (Without Side & Beverage):1950|3 Zinger Burgers + 2 Zinger Rolls:1950|3 Zinger Burgers + 2 Zinger Rolls:1950|3 Zinger Burgers + 2 Zinger Rolls:1950|3 Zinger Burgers + 2 Zinger Rolls:1950",
Frieszaria:"Plain Fries (starting):50|Tikka Masala Fries (starting):100|Mix Masala Fries (starting):150|Coated Fries:250|Chilli Fries:350",
Burgeriya:"Mini Zinger’s:350|Regular Zinger:400|Hot & Spicy Zinger:500|Cheese Zinger:600|Double Patty’s Zinger:650|Double Cheese Single Patty Zinger:700|Double Patty Single Cheese Zinger:700|Double Dhamka Zinger:750|Double Patty Double Cheese Zinger:850",
"Rock and Rolls":"Anda Paratha Roll:250|Zinger Roll (Puri Special):350|Zinger Roll (Paratha Special):400|Veg. Zinger Roll (Puri Special):400|Veg. Zinger Roll (Paratha Special):450|Cheese Zinger Roll (Puri Special):450|Cheese Zinger Roll (Paratha Special):500|Veg & Cheese Zinger Roll (Puri Special):500|Veg & Cheese Zinger Roll (Paratha Special):550",
"Spag & Mac":["Spaghetti","macaroni","Screw Pasta","Salenty Pasta"].map(p=>`Spicy Veg ${p}:350|Spicy Veg & Chicken ${p}:400|Spicy Veg & Chicken ${p} (mayo):450`).join("|"),
Noodles:"Knorr Chicken Noodles (No Soupy):200|Knorr Chatpatta Noodles (No Soupy):250|Blazin Noodles 2x Spicy:350|Blazin Noodles (Veg) Special:400|Blazin Noodles (Chicken & Veg) Special:450|Hot & Spicy (Simple):350|Hot & Spicy (Vegetable Special):400|Hot & Spicy (Chicken & Veg Special):450|Papa’s Zingeria Special Noodles:500",
"Momo’s Mania":"Chicken & Veg Momos, 6 Steam:500|Chicken & Veg Momos, 6 Fried:450",
"Anda Ka Funda":"Boiled Egg:120|Half / Full Fry Egg:150|Anda Ghottala:200|Tahalka Omelette:300",
"Desi Adda":"Puri Paratha:100|Paratha:100|Chapati:50|Tandoori Roti:50|Biryani 1 Pao:300|Beef Pulao 1 Pao:300",
"Chill Kar Yar":"345ml Drink:100|500ml Drink:150|1 Liter Drink:250|1.5 Liter Drink:350"};
const ITEMS={};for(const k in M)ITEMS[k]=M[k].split("|").map((t,i)=>{const c=t.lastIndexOf(":");const n=(k=="Deals"?`Deal ${i+1}: `:"")+t.slice(0,c);return{n,k:n,p:+t.slice(c+1)}});
firebase.initializeApp({apiKey:"AIzaSyDo_wS5D9maMKFRFzrhsPBx9pZxSG0wJ6c",authDomain:"papas-zingeria.firebaseapp.com",projectId:"papas-zingeria",storageBucket:"papas-zingeria.firebasestorage.app",messagingSenderId:"932642830975",appId:"1:932642830975:web:b91de63127e0649dbe5d4a"});
const db=firebase.firestore();
db.settings({experimentalForceLongPolling:true,merge:true});
let ORDER=[];
const catList=()=>{const r=k=>{const i=ORDER.indexOf(k);return i<0?1e9:i};return Object.keys(ITEMS).sort((a,b)=>r(a)-r(b))};
const photoId=k=>"p_"+encodeURIComponent(k);
function sync(live,all){ORDER=live._order?.cats||[];for(const n in live){const e=live[n];if(e.newcat)ITEMS[e.newcat]??=[];if(e.cat&&!all.some(x=>x.k==n)){const x={n,k:n,p:e.p};(ITEMS[e.cat]??=[]).push(x);all.push(x)}}
for(const x of all)x.n=live[x.k]?.name||x.k}

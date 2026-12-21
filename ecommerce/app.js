const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=760&q=72`;
const CATS=[
 {n:"Phones & Tablets",i:"📱",img:U("1511707171634-5f897ff02aa9")},
 {n:"Electronics",i:"🎧",img:U("1505740420928-5e560c06d30e")},
 {n:"Fashion",i:"👟",img:U("1542291026-7eec264c27ff")},
 {n:"Home & Kitchen",i:"🏠",img:U("1555041469-a586c61ea9bc")},
 {n:"Beauty",i:"💄",img:U("1596462502278-27bfdc403348")},
 {n:"Groceries",i:"🛒",img:U("1542838132-92c53300491e")}];
const P=[
[1,"Aurora X14 Pro Smartphone — 256GB, 8GB RAM, 5G","Evansdev Mobile","Phones & Tablets",289900,379900,4.8,2314,U("1511707171634-5f897ff02aa9"),"6.7-inch AMOLED display, 108MP triple camera, 5,000mAh battery with 65W fast charging and dual SIM.",["Midnight Black","Ocean Blue","Pearl White"],14],
[2,"PulsePods Pro Wireless Earbuds with Noise Cancellation","PulseAudio","Electronics",34900,58900,4.7,5120,U("1590658268037-6bf12165a8df"),"Active noise cancellation, 36 hours of total playtime, crystal-clear calls and fast USB-C charging.",["White","Black"],32],
[3,"StudioMax Over-Ear Headphones — Deep Bass Edition","PulseAudio","Electronics",52900,84900,4.9,1876,U("1505740420928-5e560c06d30e"),"Plush memory-foam cushions, 60-hour battery, Bluetooth 5.3 and studio-tuned 40mm drivers.",["Charcoal","Cream"],9],
[4,"Chrono Steel Smartwatch — AMOLED, Calls & Fitness","Chrono","Electronics",67400,99000,4.6,943,U("1523275335684-37898b6baf30"),"Bright AMOLED screen, Bluetooth calls, heart-rate and sleep tracking, 10-day battery life.",["Silver","Black","Gold"],21],
[5,"Velocity Runner Sneakers — Featherlight Knit","Velocity","Fashion",44900,72000,4.8,3260,U("1542291026-7eec264c27ff"),"Breathable knit upper, responsive foam sole and all-day comfort for the city or the track.",["40","41","42","43","44","45"],18],
[6,"Milano Leather Handbag — Structured Tote","Milano","Fashion",68500,115000,4.9,764,U("1548036328-c9fa89d128fa"),"Premium structured tote with gold-tone hardware, suede-lined interior and detachable strap.",["Tan","Black","Burgundy"],7],
[7,"Solstice Polarised Sunglasses — UV400","Solstice","Fashion",18900,34000,4.5,1108,U("1572635196237-14b3f281503f"),"Polarised UV400 lenses in a timeless frame, with hard case and microfibre cloth included.",["Black","Tortoise"],44],
[8,"Essential Cotton Tee — Pack of 3","Evansdev Basics","Fashion",16500,27000,4.6,8930,U("1521572163474-6864f9cf17ab"),"Heavyweight 220gsm combed cotton tees that keep their shape wash after wash.",["S","M","L","XL","XXL"],60],
[9,"Rider Leather Jacket — Slim Fit","Rider","Fashion",89900,145000,4.8,521,U("1551028719-00167b16eac5"),"Buttery-soft leather, quilted lining and antique zips. A jacket that gets better with age.",["M","L","XL"],5],
[10,"Scarlet Evening Dress — Satin Finish","Atelier","Fashion",57400,92000,4.7,438,U("1595777457583-95e059d581b8"),"Flowing satin-finish dress with an elegant drape, made for evenings that matter.",["S","M","L"],11],
[11,"Court Classic White Sneakers","Velocity","Fashion",39800,61000,4.7,2740,U("1549298916-b41d501d3772"),"Clean minimalist court sneakers in full-grain leather with cushioned insole.",["40","41","42","43","44"],26],
[12,"Voyager Canvas Backpack — 15.6-inch Laptop Sleeve","Voyager","Fashion",31200,48000,4.8,1590,U("1553062407-98eeb64c6a62"),"Water-resistant canvas, padded laptop sleeve, anti-theft pocket and USB charging port.",["Brown","Grey","Black"],19],
[13,"Noir Essence Eau de Parfum — 100ml","Noir","Beauty",46200,78000,4.9,2210,U("1541643600914-78b084683601"),"Bergamot, oud and amber in a long-lasting signature scent. 8–12 hours of wear.",["100ml","50ml"],16],
[14,"GlowLab Vitamin C Brightening Serum — 30ml","GlowLab","Beauty",14800,24500,4.6,6710,U("1620916566398-39f1143ab7be"),"15% vitamin C with hyaluronic acid for visibly brighter, even-toned skin in 4 weeks.",["30ml"],38],
[15,"Velvet Matte Lipstick & Palette Set","Velvet","Beauty",21900,36000,4.5,1345,U("1596462502278-27bfdc403348"),"12 richly pigmented shades with a weightless matte finish that lasts all day.",["Warm Nudes","Bold Reds"],23],
[16,"Lumière Salon Hair Care Ritual Set","Lumière","Beauty",28400,45000,4.7,987,U("1522338242992-e1a54906a8da"),"Shampoo, mask and leave-in treatment for silk-soft, salon-finished hair at home.",["Standard"],15],
[17,"SlimBook 14 Laptop — 16GB RAM, 512GB SSD","SlimBook","Electronics",689000,845000,4.8,612,U("1496181133206-80ce9b88a853"),"2.8K display, all-day 18-hour battery, backlit keyboard and a featherlight aluminium body.",["Silver","Space Grey"],6],
[18,"CineView 55-inch 4K Smart TV — HDR10+","CineView","Electronics",524900,699900,4.7,845,U("1593359677879-a4bb92f829d1"),"Stunning 4K HDR picture, voice remote, built-in streaming apps and Dolby Audio.",["55-inch","65-inch"],8],
[19,"OptiShot Mirrorless Camera — 24MP, 4K Video","OptiShot","Electronics",812000,980000,4.9,329,U("1526170375885-4d8ecf77b99f"),"24MP sensor, 4K60 video, in-body stabilisation and a fast 18–55mm kit lens.",["Black"],4],
[20,"Arena Pro Wireless Game Controller","Arena","Electronics",58700,82000,4.8,1980,U("1606813907291-d86efa9b94db"),"Hall-effect sticks with zero drift, remappable buttons and 40-hour battery.",["Black","White"],27],
[21,"BoomBox 360 Bluetooth Speaker — 30W","PulseAudio","Electronics",41900,66000,4.6,1432,U("1608043152269-423dbba4e7e1"),"Room-filling 360° sound, IPX7 waterproofing and 24 hours of playtime.",["Black","Teal"],20],
[22,"TabSlate 11 Tablet — 128GB with Stylus","TabSlate","Phones & Tablets",214500,279000,4.7,733,U("1544244015-0df4b3ffc6b0"),"11-inch 120Hz display, included stylus, quad speakers and all-day battery.",["Grey","Blue"],12],
[23,"Haven 3-Seater Fabric Sofa — Cloud Comfort","Haven","Home & Kitchen",485000,650000,4.8,214,U("1555041469-a586c61ea9bc"),"Deep feather-blend cushions, stain-resistant fabric and solid wood legs. Free room delivery.",["Oat","Slate","Forest"],3],
[24,"Halo Brass Table Lamp — Warm Dimmer","Halo","Home & Kitchen",26800,42000,4.6,564,U("1507473885765-e6ed057f782c"),"Brushed-brass lamp with stepless warm dimming and a linen shade.",["Brass","Matte Black"],17],
[25,"ChefPro 8L Air Fryer Oven — 12-in-1","ChefPro","Home & Kitchen",73900,118000,4.8,3420,U("1570222094114-d054a817e56b"),"Crispy results with 85% less oil. 12 presets, viewing window and easy-clean basket.",["Black","Cream"],13],
[26,"Artisan Kitchen Stand Mixer — 6.5L","Artisan","Home & Kitchen",132400,189000,4.9,689,U("1585515320310-259814833e62"),"Powerful 1000W motor, 6.5L stainless bowl and three attachments for every bake.",["Cream","Red","Black"],9],
[27,"Golden Harvest Raw Honey — 1kg Jar","Golden Harvest","Groceries",9800,14500,4.9,4210,U("1587049352846-4a222e784d38"),"Pure unfiltered raw honey from local apiaries. No added sugar, ever.",["1kg","500g"],52],
[28,"Highland Arabica Coffee Beans — 1kg","Highland","Groceries",24500,34000,4.8,1875,U("1559056199-641a0ac7b55e"),"Single-origin arabica, medium roast, roasted in small batches for peak freshness.",["Whole Bean","Ground"],31],
[29,"Farm Fresh Weekly Grocery Box","Evansdev Fresh","Groceries",35000,48000,4.7,926,U("1542838132-92c53300491e"),"A week's worth of fresh vegetables, fruits, eggs and pantry staples, delivered chilled.",["Standard","Family"],24],
[30,"IronCore Adjustable Dumbbell Set — 24kg","IronCore","Electronics",96500,140000,4.7,458,U("1571019613454-1cb2f99b2d8b"),"Five weights in one with a one-hand dial. Space-saving strength for home gyms.",["24kg Pair"],10]
].map(a=>({id:a[0],name:a[1],brand:a[2],cat:a[3],price:a[4],old:a[5],rating:a[6],reviews:a[7],img:a[8],desc:a[9],opts:a[10],stock:a[11]}));
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ngn=n=>"₦"+Math.round(n).toLocaleString("en-NG");
const store={get(k,d){try{return JSON.parse(localStorage.getItem("evc_"+k))??d}catch(e){return d}},set(k,v){localStorage.setItem("evc_"+k,JSON.stringify(v))}};
let cart=store.get("cart",[]),wish=store.get("wish",[]),orders=store.get("orders",[]),user=store.get("user",null);
const prod=id=>P.find(p=>p.id==id);
const cartCount=()=>cart.reduce((s,i)=>s+i.qty,0);
const cartTotal=()=>cart.reduce((s,i)=>s+prod(i.id).price*i.qty,0);
function toast(m){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2600)}
function stars(r){return "★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r))}
function card(p){const off=Math.round((1-p.price/p.old)*100);return `<article class="card">
 <div class="ph"><span class="off">-${off}%</span><button class="wish ${wish.includes(p.id)?"on":""}" onclick="toggleWish(${p.id},this)" aria-label="Save to wishlist">${wish.includes(p.id)?"♥":"♡"}</button>
 <a href="product.html?id=${p.id}"><img loading="lazy" src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='https://picsum.photos/seed/evc${p.id}/760/760'"></a></div>
 <div class="bd"><span class="brand">${p.brand}</span><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
 <div class="stars">${stars(p.rating)} <span>${p.rating} (${p.reviews.toLocaleString()})</span></div>
 <div><span class="price">${ngn(p.price)}</span><span class="old">${ngn(p.old)}</span></div>
 ${p.stock<=15?`<div class="stock">Only ${p.stock} left — order soon</div><div class="bar"><i style="width:${Math.max(12,p.stock*3)}%"></i></div>`:`<div class="stock" style="color:#15803d">In stock · Fast delivery</div>`}
 <button class="add" onclick="addToCart(${p.id})">🛒 Add to Cart</button></div></article>`}
function addToCart(id,qty=1,opt){const p=prod(id);opt=opt||p.opts[0];const ex=cart.find(i=>i.id==id&&i.opt==opt);ex?ex.qty+=qty:cart.push({id,qty,opt});store.set("cart",cart);syncBadges();toast(`✓ Added to cart — ${p.name.slice(0,42)}…`)}
function toggleWish(id,el){wish=wish.includes(id)?wish.filter(w=>w!=id):[...wish,id];store.set("wish",wish);if(el){el.classList.toggle("on",wish.includes(id));el.textContent=wish.includes(id)?"♥":"♡"}syncBadges();toast(wish.includes(id)?"♥ Saved to your wishlist":"Removed from wishlist")}
function syncBadges(){$$("[data-cart-count]").forEach(e=>{e.textContent=cartCount();e.style.display=cartCount()?"grid":"none"});$$("[data-wish-count]").forEach(e=>{e.textContent=wish.length;e.style.display=wish.length?"grid":"none"})}
function header(){const page=document.body.dataset.page;$("#header").innerHTML=`
<div class="topbar"><div class="wrap"><span>🚚 <b>Free delivery</b> on orders over ₦50,000 · Lagos, Abuja & Port Harcourt</span><span class="r">Use code <b>EVANS10</b> for 10% off · Pay on delivery available</span></div></div>
<header class="site"><div class="wrap"><div class="hrow">
<a class="logo" href="index.html"><span class="mark">e</span><span>evansdev<small>COMMERCE</small></span></a>
<form class="search" action="shop.html"><input name="q" placeholder="Search phones, fashion, electronics, groceries…" aria-label="Search products"><button>Search</button></form>
<div class="hact">
<a href="account.html"><span class="ic">👤</span><span class="lbl">${user?user.name.split(" ")[0]:"Account"}</span></a>
<a href="account.html#wishlist"><span class="ic">♡</span><span class="lbl">Wishlist</span><span class="badge" data-wish-count></span></a>
<a href="orders.html"><span class="ic">📦</span><span class="lbl">Orders</span></a>
<a href="cart.html"><span class="ic">🛒</span><span class="lbl">Cart</span><span class="badge" data-cart-count></span></a>
</div></div></div>
<nav class="cats"><div class="wrap">
<a href="shop.html" class="${page=="shop"?"on":""}">☰ All Products</a>
${CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c.n)}">${c.i} ${c.n}</a>`).join("")}
<a href="deals.html" class="${page=="deals"?"on":""}" style="color:#fdba74">⚡ Flash Deals</a>
<a href="help.html">Help Centre</a></div></nav></header>`;
$("#footer").innerHTML=`<footer class="site"><div class="wrap"><div class="fgrid">
<div><a class="logo" href="index.html" style="color:#fff"><span class="mark">e</span><span>evansdev<small>COMMERCE</small></span></a>
<p style="margin-top:14px;font-size:13.5px;line-height:1.6">Nigeria's friendly online store — genuine products, honest prices, fast delivery and pay-on-delivery you can trust. Built by Evansdev.</p>
<p style="margin-top:12px;font-size:13.5px">📞 0700 EVANSDEV<br>✉️ support@evansdev.example</p></div>
<div><h4>Shop</h4>${CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c.n)}">${c.n}</a>`).join("")}<a href="deals.html">Flash Deals</a></div>
<div><h4>Your Account</h4><a href="account.html">Sign In / Register</a><a href="orders.html">Track Your Order</a><a href="cart.html">Your Cart</a><a href="checkout.html">Checkout</a><a href="help.html">Returns & Refunds</a></div>
<div><h4>Get ₦2,000 Off Your First Order</h4><p style="font-size:13.5px;margin-bottom:12px;line-height:1.55">Join the Evansdev list for flash deals and new arrivals. No spam.</p>
<form class="news" onsubmit="event.preventDefault();toast('🎉 Welcome aboard! Your ₦2,000 code is on its way.');this.reset()"><input type="email" required placeholder="Your email address"><button>Join</button></form>
<p style="font-size:12px;margin-top:14px">💳 Card · Bank Transfer · USSD · Pay on Delivery</p></div>
</div><div class="fbot"><span>© 2026 Evansdev Commerce. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div></div></footer>
<nav class="mnav">
<a href="index.html" class="${page=="home"?"on":""}"><span class="ic">🏠</span>Home</a>
<a href="shop.html" class="${page=="shop"?"on":""}"><span class="ic">🛍️</span>Shop</a>
<a href="deals.html" class="${page=="deals"?"on":""}"><span class="ic">⚡</span>Deals</a>
<a href="cart.html" class="${page=="cart"?"on":""}"><span class="ic">🛒</span>Cart<span class="badge" data-cart-count></span></a>
<a href="account.html" class="${page=="account"?"on":""}"><span class="ic">👤</span>Account</a></nav>`;
syncBadges()}
const qp=new URLSearchParams(location.search);
function countdown(el){const end=new Date();end.setHours(23,59,59,999);const tick=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));const h=String(Math.floor(s/3600)).padStart(2,"0"),m=String(Math.floor(s%3600/60)).padStart(2,"0"),x=String(s%60).padStart(2,"0");el.innerHTML=`<div><b>${h}</b><span>HOURS</span></div><div><b>${m}</b><span>MINS</span></div><div><b>${x}</b><span>SECS</span></div>`};tick();setInterval(tick,1000)}
/* ---------- HOME ---------- */
function home(){
 $("#cats").innerHTML=CATS.map(c=>`<a class="catcard" href="shop.html?cat=${encodeURIComponent(c.n)}"><img loading="lazy" src="${c.img}" alt="${c.n}" onerror="this.src='https://picsum.photos/seed/${c.n}/600/400'"><b>${c.i} ${c.n}</b></a>`).join("");
 $("#catlist").innerHTML=CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c.n)}"><span>${c.i} ${c.n}</span><span>›</span></a>`).join("")+`<a href="deals.html"><span>⚡ Flash Deals</span><span>›</span></a>`;
 const flash=[...P].sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old)).slice(0,5);
 $("#flash").innerHTML=flash.map(card).join("");countdown($("#timer"));
 $("#best").innerHTML=[...P].sort((a,b)=>b.reviews-a.reviews).slice(0,10).map(card).join("");
 $("#fresh").innerHTML=[...P].slice(-5).reverse().map(card).join("");
 let cur=0;const slides=$$(".slide"),dots=$$(".dots button");
 const go=i=>{cur=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle("on",j==cur));dots.forEach((d,j)=>d.classList.toggle("on",j==cur))};
 dots.forEach((d,i)=>d.onclick=()=>go(i));setInterval(()=>go(cur+1),5200);
}
/* ---------- SHOP / DEALS ---------- */
function shop(dealsOnly){
 let cat=qp.get("cat")||"All",q=(qp.get("q")||"").toLowerCase(),sort="pop",max=900000,minRate=0;
 const render=()=>{
  let list=P.filter(p=>(cat=="All"||p.cat==cat)&&(!q||(p.name+" "+p.brand+" "+p.cat).toLowerCase().includes(q))&&p.price<=max&&p.rating>=minRate);
  if(dealsOnly)list=list.filter(p=>(1-p.price/p.old)>=0.3);
  if(sort=="low")list.sort((a,b)=>a.price-b.price);else if(sort=="high")list.sort((a,b)=>b.price-a.price);
  else if(sort=="rate")list.sort((a,b)=>b.rating-a.rating);else if(sort=="off")list.sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old));
  else list.sort((a,b)=>b.reviews-a.reviews);
  $("#results").innerHTML=list.length?list.map(card).join(""):`<div class="empty" style="grid-column:1/-1"><div class="ic">🔍</div><h2>Nothing matched that search</h2><p>Try a different keyword or clear your filters.</p><button class="btn" onclick="location.href='shop.html'">Browse Everything</button></div>`;
  $("#count").textContent=`${list.length} product${list.length==1?"":"s"}${cat!="All"?" in "+cat:""}${q?` for “${q}”`:""}`;
  $$("#chips .chip").forEach(c=>c.classList.toggle("on",c.dataset.cat==cat));
 };
 $("#chips").innerHTML=["All",...CATS.map(c=>c.n)].map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join("");
 $$("#chips .chip").forEach(c=>c.onclick=()=>{cat=c.dataset.cat;render()});
 $("#fcat").innerHTML=["All",...CATS.map(c=>c.n)].map(c=>`<label><input type="radio" name="fc" value="${c}" ${c==cat?"checked":""}> ${c}</label>`).join("");
 $$("input[name=fc]").forEach(r=>r.onchange=()=>{cat=r.value;render()});
 $("#sort").onchange=e=>{sort=e.target.value;render()};
 $("#maxp").oninput=e=>{max=+e.target.value;$("#maxv").textContent=ngn(max);render()};
 $("#rate").onchange=e=>{minRate=+e.target.value;render()};
 if(q)$("#qbox").value=q;
 $("#qbox").oninput=e=>{q=e.target.value.toLowerCase();render()};
 if(dealsOnly)countdown($("#timer"));
 render();
}
/* ---------- PRODUCT ---------- */
function product(){
 const p=prod(qp.get("id"))||P[0];document.title=p.name+" — Evansdev Commerce";
 let opt=p.opts[0],qty=1;
 const off=Math.round((1-p.price/p.old)*100);
 $("#pdp").innerHTML=`
 <div class="gallery"><img class="main" id="mainimg" src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/evc${p.id}/900/900'">
 <div class="thumbs">${[p.img,...P.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,3).map(x=>x.img)].map((s,i)=>`<button class="${i==0?"on":""}" onclick="document.getElementById('mainimg').src='${s}';document.querySelectorAll('.thumbs button').forEach(b=>b.classList.remove('on'));this.classList.add('on')"><img src="${s}" alt=""></button>`).join("")}</div></div>
 <div class="panel pinfo"><span class="brand">${p.brand} · ${p.cat}</span><h1>${p.name}</h1>
 <div class="stars" style="font-size:15px">${stars(p.rating)} <span>${p.rating} · ${p.reviews.toLocaleString()} verified ratings</span></div>
 <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
 <div><span class="price">${ngn(p.price)}</span><span class="old" style="font-size:16px">${ngn(p.old)}</span> <span class="off" style="position:static">-${off}%</span></div>
 <p style="color:var(--mut);font-size:13px;margin-top:5px">or 4 payments of ${ngn(p.price/4)} · + delivery from ₦1,500</p>
 <p class="stock" style="margin-top:10px">${p.stock<=15?`🔥 Only ${p.stock} left in stock — order soon`:"✓ In stock and ready to ship"}</p>
 <div style="margin-top:16px"><b style="font-size:13.5px">Choose option:</b><div class="opts" id="opts">${p.opts.map((o,i)=>`<button class="opt ${i==0?"on":""}" data-o="${o}">${o}</button>`).join("")}</div></div>
 <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
  <span class="qty"><button id="qm">−</button><b id="qv">1</b><button id="qp2">+</button></span>
  <button class="btn" id="addbtn" style="flex:1;min-width:180px">🛒 Add to Cart</button>
  <button class="btn ghost" id="wishbtn">${wish.includes(p.id)?"♥ Saved":"♡ Save"}</button></div>
 <button class="btn dark block" id="buybtn" style="margin-top:12px">⚡ Buy Now — Fast Checkout</button>
 <p style="line-height:1.65;color:#334155;margin-top:18px;font-size:14.5px">${p.desc}</p></div>
 <div class="panel buybox"><h3 style="margin-bottom:8px">Delivery & Returns</h3><ul>
 <li>🚚 <span><b>Fast delivery</b><br><span style="color:var(--mut)">Lagos 1–2 days · Nationwide 2–5 days</span></span></li>
 <li>💵 <span><b>Pay on delivery</b><br><span style="color:var(--mut)">Cash, transfer or card at your door</span></span></li>
 <li>↩️ <span><b>7-day easy returns</b><br><span style="color:var(--mut)">Changed your mind? No wahala.</span></span></li>
 <li>🛡️ <span><b>Evansdev Buyer Protection</b><br><span style="color:var(--mut)">Genuine products, guaranteed</span></span></li>
 <li style="border:0">🏪 <span><b>Sold by Evansdev Official Store</b><br><span style="color:var(--mut)">98.6% positive seller rating</span></span></li></ul></div>`;
 $$("#opts .opt").forEach(b=>b.onclick=()=>{opt=b.dataset.o;$$("#opts .opt").forEach(x=>x.classList.toggle("on",x==b))});
 $("#qm").onclick=()=>{qty=Math.max(1,qty-1);$("#qv").textContent=qty};
 $("#qp2").onclick=()=>{qty=Math.min(p.stock,qty+1);$("#qv").textContent=qty};
 $("#addbtn").onclick=()=>addToCart(p.id,qty,opt);
 $("#buybtn").onclick=()=>{addToCart(p.id,qty,opt);location.href="checkout.html"};
 $("#wishbtn").onclick=e=>{toggleWish(p.id);e.target.textContent=wish.includes(p.id)?"♥ Saved":"♡ Save"};
 const rev=[["Chiamaka O.","Lagos",5,"Exactly as pictured and it arrived in two days. Quality is honestly better than I expected for this price."],["Tunde A.","Abuja",5,"I paid on delivery, the rider was polite, and the product is genuine. Evansdev has earned a repeat customer."],["Fatima B.","Kano",4,"Very good value. Packaging was neat and secure. Delivery took four days but tracking kept me updated."]];
 $("#reviews").innerHTML=rev.map(r=>`<div class="review"><b>${r[0]}</b> <span style="color:var(--mut);font-size:12.5px">· ${r[1]} · ✓ Verified purchase</span><div class="stars">${stars(r[2])}</div><p>${r[3]}</p></div>`).join("");
 $("#spec").innerHTML=[["Brand",p.brand],["Category",p.cat],["Options",p.opts.join(", ")],["Warranty","12 months Evansdev warranty"],["In the box",p.name.split("—")[0].trim()+", user guide, warranty card"],["SKU","EVC-"+String(p.id).padStart(5,"0")]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
 $("#related").innerHTML=P.filter(x=>x.cat==p.cat&&x.id!=p.id).concat(P.filter(x=>x.cat!=p.cat)).slice(0,5).map(card).join("");
}
/* ---------- CART ---------- */
function totals(promo){const sub=cartTotal();const disc=promo=="EVANS10"?sub*0.1:0;const ship=sub==0?0:(sub-disc>=50000?0:2500);return{sub,disc,ship,total:sub-disc+ship}}
function cartPage(){
 const draw=()=>{
  if(!cart.length){$("#cartwrap").innerHTML=`<div class="empty"><div class="ic">🛒</div><h2>Your cart is feeling light</h2><p>Fill it with something you love — flash deals end tonight.</p><a class="btn" href="deals.html">⚡ Shop Flash Deals</a></div>`;return}
  const promo=store.get("promo","");const t=totals(promo);
  $("#cartwrap").innerHTML=`<div class="cols"><div>${cart.map((i,idx)=>{const p=prod(i.id);return `<div class="lineitem">
   <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" onerror="this.src='https://picsum.photos/seed/evc${p.id}/300/300'"></a>
   <div><span class="brand">${p.brand}</span><a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
   <p style="color:var(--mut);font-size:13px;margin:5px 0 10px">Option: ${i.opt} · ${ngn(p.price)} each</p>
   <span class="qty"><button onclick="chgQty(${idx},-1)">−</button><b>${i.qty}</b><button onclick="chgQty(${idx},1)">+</button></span>
   <button class="remove" onclick="rmItem(${idx})">🗑 Remove</button></div>
   <div class="amt" style="text-align:right"><div class="price">${ngn(p.price*i.qty)}</div><div class="old">${ngn(p.old*i.qty)}</div></div></div>`}).join("")}
   <a href="shop.html" style="font-weight:800;color:var(--acc2)">← Continue shopping</a></div>
  <aside class="panel"><h3 style="margin-bottom:10px">Order Summary</h3>
   <div class="promo"><input id="promo" placeholder="Promo code (try EVANS10)" value="${promo}"><button class="btn dark" id="apply">Apply</button></div>
   <div class="sumrow"><span>Subtotal (${cartCount()} items)</span><b>${ngn(t.sub)}</b></div>
   ${t.disc?`<div class="sumrow" style="color:#15803d"><span>Promo discount (10%)</span><b>−${ngn(t.disc)}</b></div>`:""}
   <div class="sumrow"><span>Delivery</span><b>${t.ship==0?"FREE 🎉":ngn(t.ship)}</b></div>
   ${t.ship?`<p style="font-size:12.5px;color:var(--mut)">Add ${ngn(50000-(t.sub-t.disc))} more for free delivery</p>`:""}
   <div class="sumrow total"><span>Total</span><span>${ngn(t.total)}</span></div>
   <a class="btn block" href="checkout.html" style="margin-top:14px">🔒 Secure Checkout</a>
   <p style="font-size:12.5px;color:var(--mut);text-align:center;margin-top:12px;line-height:1.6">🛡️ Buyer protection · Pay on delivery available<br>💳 Card · Transfer · USSD · Cash</p></aside></div>`;
  $("#apply").onclick=()=>{const v=$("#promo").value.trim().toUpperCase();store.set("promo",v);toast(v=="EVANS10"?"🎉 10% discount applied!":"That code is not valid — try EVANS10");draw()};
 };
 window.chgQty=(idx,d)=>{cart[idx].qty+=d;if(cart[idx].qty<1)cart.splice(idx,1);store.set("cart",cart);syncBadges();draw()};
 window.rmItem=idx=>{cart.splice(idx,1);store.set("cart",cart);syncBadges();toast("Removed from cart");draw()};
 draw();
 $("#alsolike").innerHTML=[...P].sort((a,b)=>b.rating-a.rating).slice(0,5).map(card).join("");
}
/* ---------- CHECKOUT ---------- */
function checkout(){
 if(!cart.length&&!qp.get("done")){location.href="cart.html";return}
 const promo=store.get("promo","");const t=totals(promo);let pay="delivery";
 $("#summary").innerHTML=cart.map(i=>{const p=prod(i.id);return `<div style="display:flex;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)"><img src="${p.img}" style="width:56px;height:56px;object-fit:cover;border-radius:10px" onerror="this.src='https://picsum.photos/seed/evc${p.id}/200/200'"><div style="flex:1"><b style="font-size:13.5px;line-height:1.35;display:block">${p.name}</b><span style="color:var(--mut);font-size:12.5px">${i.opt} × ${i.qty}</span></div><b style="font-size:13.5px">${ngn(p.price*i.qty)}</b></div>`}).join("")
 +`<div class="sumrow"><span>Subtotal</span><b>${ngn(t.sub)}</b></div>${t.disc?`<div class="sumrow" style="color:#15803d"><span>Discount</span><b>−${ngn(t.disc)}</b></div>`:""}<div class="sumrow"><span>Delivery</span><b>${t.ship==0?"FREE":ngn(t.ship)}</b></div><div class="sumrow total"><span>Total to pay</span><span>${ngn(t.total)}</span></div>`;
 $$(".payopt").forEach(o=>o.onclick=()=>{pay=o.dataset.pay;$$(".payopt").forEach(x=>x.classList.toggle("on",x==o))});
 if(user){$("#fname").value=user.name;$("#femail").value=user.email}
 $("#coform").onsubmit=e=>{e.preventDefault();
  const name=$("#fname").value.trim(),phone=$("#fphone").value.trim(),addr=$("#faddr").value.trim(),city=$("#fcity").value;
  if(name.length<3||phone.replace(/\D/g,"").length<10||addr.length<8){toast("⚠️ Please complete your name, a valid phone number and full address.");return}
  const btn=$("#place");btn.disabled=true;btn.textContent="Placing your order…";
  setTimeout(()=>{
   const id="EVC"+Date.now().toString().slice(-8);
   orders.unshift({id,date:new Date().toISOString(),items:cart.map(i=>({...i})),total:t.total,status:"Processing",name,city,pay,eta:new Date(Date.now()+3*864e5).toDateString()});
   store.set("orders",orders);cart=[];store.set("cart",cart);store.set("promo","");syncBadges();
   $("#cowrap").innerHTML=`<div class="panel success"><div class="ring">✓</div>
   <h1 style="margin:18px 0 8px">Order placed, ${name.split(" ")[0]}! 🎉</h1>
   <p style="color:var(--mut);line-height:1.65">Order <b style="color:var(--ink)">${id}</b> is confirmed. We will call <b style="color:var(--ink)">${phone}</b> to confirm, and deliver to ${city} within 2–4 days.<br>${pay=="delivery"?"Please keep <b style='color:var(--ink)'>"+ngn(t.total)+"</b> ready for the rider.":"Payment instructions have been sent to your email."}</p>
   <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px"><a class="btn" href="orders.html">📦 Track My Order</a><a class="btn ghost" href="shop.html">Continue Shopping</a></div></div>`;
   scrollTo({top:0,behavior:"smooth"});
  },900)};
}
/* ---------- ACCOUNT / ORDERS ---------- */
function account(){
 const draw=()=>{
  if(!user){$("#acctwrap").innerHTML=`<div style="max-width:460px;margin:26px auto" class="panel">
   <div style="text-align:center;margin-bottom:20px"><span class="mark" style="width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,var(--acc),#fbbf24);display:grid;place-items:center;color:#fff;font-size:30px;font-weight:900;margin:auto">e</span>
   <h1 style="font-size:25px;margin-top:14px">Welcome to Evansdev</h1><p style="color:var(--mut);font-size:13.5px;margin-top:5px">Sign in to track orders, save favourites and check out faster.</p></div>
   <form id="login"><div class="field"><label>Full name</label><input id="lname" required placeholder="e.g. Adaeze Okafor"></div>
   <div class="field"><label>Email address</label><input id="lemail" type="email" required placeholder="you@example.com"></div>
   <div class="field"><label>Password</label><input type="password" required minlength="6" placeholder="At least 6 characters"></div>
   <button class="btn block">Sign In / Create Account</button>
   <p style="font-size:12px;color:var(--mut);text-align:center;margin-top:13px">By continuing you agree to our Terms & Privacy Policy.</p></form></div>`;
   $("#login").onsubmit=e=>{e.preventDefault();user={name:$("#lname").value.trim(),email:$("#lemail").value.trim()};store.set("user",user);header();toast(`👋 Welcome, ${user.name.split(" ")[0]}!`);draw()};return}
  $("#acctwrap").innerHTML=`<div class="acct"><aside class="panel amenu">
   <div style="display:flex;gap:13px;align-items:center;padding-bottom:16px;border-bottom:1px solid var(--line);margin-bottom:10px"><div class="avatar">${user.name[0].toUpperCase()}</div>
   <div><b>${user.name}</b><div style="color:var(--mut);font-size:12.5px">${user.email}</div><span class="pill ok" style="margin-top:5px">⭐ Evansdev Gold Member</span></div></div>
   <a href="account.html" class="on">👤 My Account</a><a href="orders.html">📦 My Orders (${orders.length})</a>
   <a href="#wishlist">♡ Wishlist (${wish.length})</a><a href="cart.html">🛒 My Cart (${cartCount()})</a>
   <a href="help.html">🎧 Help Centre</a><a href="#" id="logout">↩ Sign Out</a></aside>
   <div><div class="perks" style="grid-template-columns:repeat(3,1fr);margin-top:0">
    <div class="perk"><span class="ic">📦</span><div><b>${orders.length} Orders</b><span>placed with us</span></div></div>
    <div class="perk"><span class="ic">♡</span><div><b>${wish.length} Saved</b><span>in your wishlist</span></div></div>
    <div class="perk"><span class="ic">🎟️</span><div><b>EVANS10</b><span>10% off, always on</span></div></div></div>
   <div class="panel" style="margin-bottom:16px"><h3 style="margin-bottom:6px">Delivery Address</h3><p style="color:var(--mut);font-size:14px;line-height:1.6">${user.name}<br>No saved address yet — add one at checkout and we will remember it.</p></div>
   <h2 id="wishlist" style="margin:8px 0 14px">♡ Your Wishlist</h2>
   ${wish.length?`<div class="grid grid4">${wish.map(id=>card(prod(id))).join("")}</div>`:`<div class="empty"><div class="ic">♡</div><h2>Nothing saved yet</h2><p>Tap the heart on any product to keep it here.</p><a class="btn" href="shop.html">Discover Products</a></div>`}
   </div></div>`;
  $("#logout").onclick=e=>{e.preventDefault();user=null;store.set("user",null);header();toast("Signed out. See you soon!");draw()};
 };
 draw();
}
function ordersPage(){
 const demo=[{id:"EVC78451209",date:new Date(Date.now()-6*864e5).toISOString(),items:[{id:2,qty:1,opt:"White"},{id:8,qty:2,opt:"L"}],total:51750,status:"Delivered",city:"Lagos",pay:"delivery",eta:"Delivered"}];
 const list=orders.length?orders:demo;
 const stage=s=>s=="Delivered"?4:s=="Shipped"?3:2;
 $("#orderswrap").innerHTML=(orders.length?"":`<p class="note" style="margin-bottom:16px">👋 This is how your orders will look. Place an order and it will appear here with live tracking.</p>`)
 +list.map(o=>`<div class="order"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
  <div><b>Order ${o.id}</b><div style="color:var(--mut);font-size:12.5px;margin-top:3px">Placed ${new Date(o.date).toDateString()} · Deliver to ${o.city||"Lagos"} · ${o.pay=="delivery"?"Pay on delivery":"Prepaid"}</div></div>
  <div style="text-align:right"><span class="pill ${o.status=="Delivered"?"ok":o.status=="Shipped"?"ship":"proc"}">${o.status}</span><div class="price" style="font-size:16px;margin-top:6px">${ngn(o.total)}</div></div></div>
  <div class="track">${["Confirmed","Processing","Shipped","Out for delivery","Delivered"].map((s,i)=>`<div class="${i<stage(o.status)?"done":""}">${s}</div>`).join("")}</div>
  <div style="margin-top:14px">${o.items.map(i=>{const p=prod(i.id);return `<div style="display:flex;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--line)"><img src="${p.img}" style="width:48px;height:48px;border-radius:9px;object-fit:cover" onerror="this.src='https://picsum.photos/seed/evc${p.id}/200/200'"><a href="product.html?id=${p.id}" style="flex:1;font-size:13.5px;font-weight:600">${p.name}<div style="color:var(--mut);font-weight:500">${i.opt} × ${i.qty}</div></a><button class="chip" onclick="addToCart(${p.id})">Buy again</button></div>`}).join("")}</div>
  <p style="font-size:13px;color:var(--mut);margin-top:10px">📅 ${o.status=="Delivered"?"Delivered — enjoy! Rate your items to earn Evansdev points.":"Estimated delivery: "+o.eta}</p></div>`).join("")
 +`<div style="text-align:center;margin-top:8px"><a class="btn" href="shop.html">🛍️ Continue Shopping</a></div>`;
}
document.addEventListener("DOMContentLoaded",()=>{header();const pg=document.body.dataset.page;
 if(pg=="home")home();else if(pg=="shop")shop(false);else if(pg=="deals")shop(true);
 else if(pg=="product")product();else if(pg=="cart")cartPage();else if(pg=="checkout")checkout();
 else if(pg=="account")account();else if(pg=="orders")ordersPage();});

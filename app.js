(() => {
  const cfg = window.KILIMANJARO_CONFIG || {};
  const menu = window.MENU_ITEMS || [];
  const money = n => `${cfg.currency || "KSh"} ${Number(n || 0).toLocaleString(cfg.currencyLocale || "en-KE")}`;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  let cart = JSON.parse(localStorage.getItem("kilimanjaro-cart") || "[]");

  // Shared shell
  const header = $("#site-header");
  if (header) {
    const page = document.body.dataset.page || "home";
    const links = [["home","Home","index.html"],["about","About","about.html"],["menu","Our Menu","menu.html"],["order","Order Online","menu.html#menu-list"],["offers","Offers","offers.html"],["contact","Contact","contact.html"]];
    header.innerHTML = `<div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="Kilimanjaro Hotel home"><span class="brand-mark">K</span><span><span class="brand-name">Kilimanjaro</span><span class="brand-sub">Restaurant · Narok</span></span></a>
      <nav class="nav-links" id="primary-nav" aria-label="Main navigation">${links.map(([key,label,url])=>`<a class="${page===key?'active':''}" href="${url}">${label}</a>`).join("")}</nav>
      <div class="nav-actions"><button class="cart-trigger" data-open-cart aria-label="Open shopping cart">Your order <span class="cart-count" data-cart-count>0</span></button><a class="btn nav-order" href="menu.html#menu-list">Order now</a><button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button></div>
    </div>`;
    const toggle = $(".menu-toggle");
    toggle.addEventListener("click",()=>{const nav=$("#primary-nav");const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
  }
  const footer = $("#site-footer");
  if (footer) footer.innerHTML = `<div class="container"><div class="footer-grid">
    <div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">K</span><span><span class="brand-name" style="color:white">Kilimanjaro</span><span class="brand-sub" style="color:#b9c0b7">Restaurant · Narok</span></span></a><p>Good food, warm hospitality and moments worth sharing. Visit us in Narok Town.</p></div>
    <div class="footer-col"><h4>Explore</h4><a href="about.html">Our story</a><a href="menu.html">Our menu</a><a href="offers.html">Special offers</a><a href="contact.html">Contact</a></div>
    <div class="footer-col"><h4>Find us</h4><p>${cfg.location || "Narok Town, Narok County, Kenya"}</p><p><a href="tel:${cfg.phone || "0142111221"}">${cfg.phone || "0142111221"}</a></p><a href="${cfg.mapsDirectionsUrl || "#"}" target="_blank" rel="noopener">Get directions ↗</a></div>
    <div class="footer-col"><h4>Opening hours</h4>${(cfg.openingHours||[]).map(x=>`<p>${x.day}<br>${x.hours}</p>`).join("")}</div>
  </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Kilimanjaro Hotel. All rights reserved.</span><span>Restaurant · Dining · Takeaway · Delivery</span></div></div>`;

  // Cart drawer exists on every page.
  const drawer = $("#cart-drawer");
  if (drawer) {
    drawer.innerHTML = `<div class="cart-scrim" data-close-cart></div><aside class="cart-panel" role="dialog" aria-modal="true" aria-label="Your order"><div class="cart-head"><h2>Your order</h2><button class="icon-btn" data-close-cart aria-label="Close cart">×</button></div>
      <div class="cart-items" id="cart-items"></div><div class="cart-total"><span>Subtotal</span><span id="cart-total">${money(0)}</span></div>
      <form class="order-form" id="order-form">
        <div class="field"><label for="customer-name">Your name *</label><input id="customer-name" name="name" required autocomplete="name" placeholder="Name"></div>
        <div class="field"><label for="customer-phone">Phone number *</label><input id="customer-phone" name="phone" required inputmode="tel" autocomplete="tel" placeholder="07XX XXX XXX"></div>
        <div class="field"><label>Order type *</label><div class="radio-row"><label><input type="radio" name="orderType" value="Takeaway" checked> Takeaway</label><label><input type="radio" name="orderType" value="Delivery"> Delivery</label></div></div>
        <div class="field" id="delivery-field" hidden><label for="delivery-location">Delivery location *</label><input id="delivery-location" name="location" placeholder="Estate, building or landmark"></div>
        <div class="field"><label for="order-notes">Special instructions</label><textarea id="order-notes" name="notes" placeholder="Any preferences or helpful details?"></textarea></div>
        <button class="btn" type="submit">Send order via WhatsApp ↗</button>
        <p class="fine-print">This sends an order request to the restaurant. Your order is not confirmed until the restaurant replies. No online payment is taken here.</p>
        <p class="form-message" id="order-message" role="status"></p>
      </form></aside>`;
  }

  function persist(){localStorage.setItem("kilimanjaro-cart",JSON.stringify(cart));renderCart();}
  function renderCart(){
    $$("[data-cart-count]").forEach(el=>el.textContent=cart.reduce((s,x)=>s+x.qty,0));
    const holder=$("#cart-items"); if(!holder)return;
    if(!cart.length){holder.innerHTML='<div class="empty-cart">Your order is empty. Explore the menu and add something delicious.</div>';}
    else holder.innerHTML=cart.map(item=>`<div class="cart-line"><div><strong>${item.name}</strong><small>${money(item.price)} each · ${money(item.price*item.qty)}</small></div><div class="qty-controls"><button type="button" data-qty="${item.id}" data-delta="-1" aria-label="Decrease ${item.name}">−</button><span>${item.qty}</span><button type="button" data-qty="${item.id}" data-delta="1" aria-label="Increase ${item.name}">+</button><button type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button></div></div>`).join("");
    $("#cart-total").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
  }
  function addItem(id){const dish=menu.find(x=>x.id===id);if(!dish||!dish.available)return;const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id:dish.id,name:dish.name,price:dish.price,qty:1});persist();openCart();}
  // Order now sends one selected dish directly to the restaurant's WhatsApp.
  function orderDishNow(id){
    const dish=menu.find(x=>x.id===id);
    if(!dish||!dish.available)return;
    const number=(cfg.whatsappNumber||"").replace(/\D/g,"");
    if(!number){alert("WhatsApp ordering is not configured.");return;}
    const message=`Hello ${cfg.businessName||"Kilimanjaro Restaurant"}, I would like to order:\n\n${dish.name} — ${money(dish.price)}\nQuantity: 1\n\nPlease confirm availability and the order details.`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");
  }
  function openCart(){if(!drawer)return;drawer.classList.add("open");document.body.classList.add("no-scroll");}
  function closeCart(){drawer?.classList.remove("open");document.body.classList.remove("no-scroll");}
  document.addEventListener("click",e=>{
    const add=e.target.closest("[data-add]");if(add)addItem(add.dataset.add);
    const orderNow=e.target.closest("[data-order-now]");if(orderNow)orderDishNow(orderNow.dataset.orderNow);
    if(e.target.closest("[data-open-cart]"))openCart();
    if(e.target.closest("[data-close-cart]"))closeCart();
    const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(x=>x.id===qty.dataset.qty);if(item){item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);persist();}}
    const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);persist();}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
  $("#cart-drawer")?.addEventListener("change",e=>{if(e.target.name==="orderType"){const delivery=e.target.value==="Delivery";$("#delivery-field").hidden=!delivery;$("#delivery-location").required=delivery;}});
  $("#order-form")?.addEventListener("submit",e=>{
    e.preventDefault();const msg=$("#order-message");
    if(!cart.length){msg.textContent="Add at least one item before sending your order.";msg.classList.add("show");return;}
    const number=(cfg.whatsappNumber||"").replace(/\D/g,"");
    if(!number){msg.textContent="WhatsApp is not configured yet. The restaurant must add its verified WhatsApp number in config.js.";msg.classList.add("show");return;}
    const data=new FormData(e.currentTarget);const type=data.get("orderType");const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
    const lines=cart.map(x=>`• ${x.name} × ${x.qty} — ${money(x.price*x.qty)} (each ${money(x.price)})`).join("\n");
    const text=`Hello ${cfg.businessName||"Kilimanjaro Hotel"}, I'd like to make an order request.\n\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nOrder type: ${type}\n${type==="Delivery"?"Delivery location: "+data.get("location")+"\n":""}\nORDER ITEMS\n${lines}\n\nSubtotal: ${money(total)}\nSpecial instructions: ${data.get("notes")||"None"}\n\nPlease confirm availability and the final order details. I understand this is an order request, not a payment confirmation.`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`,"_blank","noopener");
    msg.textContent="Your WhatsApp order message is ready. Send it in WhatsApp, then wait for the restaurant to confirm.";msg.classList.add("show");
  });
  renderCart();

  // Reusable food cards
  function dishCard(d){return `<article class="dish-card ${d.available?'':'unavailable'}"><div class="dish-image"><img loading="lazy" src="${d.image}" alt="${d.name}"><span class="dish-tag">${d.tag||d.category}</span></div><div class="dish-info"><h3>${d.name}</h3><p>${d.description}</p><div class="dish-bottom"><span class="price">${money(d.price)}</span><div class="dish-actions"><button class="order-now-btn" type="button" data-order-now="${d.id}" ${d.available?'':'disabled'}>${d.available?'Order now':'Unavailable'}</button><button class="add-btn" type="button" data-add="${d.id}" ${d.available?'':'disabled'}>Add to cart</button></div></div></div></article>`;}
  const popular=$("#popular-dishes");if(popular)popular.innerHTML=menu.filter(x=>x.available).slice(0,3).map(dishCard).join("");
  const menuGrid=$("#menu-grid");
  if(menuGrid){
    const categories=[...new Set(menu.filter(x=>x.available).map(x=>x.category))];
    const filters=$("#menu-filters");
    filters.innerHTML=["All",...categories].map((c,i)=>`<button class="filter-chip ${i===0?'active':''}" data-category="${c}">${c}</button>`).join("");
    function draw(){const term=($("#menu-search")?.value||"").trim().toLowerCase();const cat=$(".filter-chip.active",filters)?.dataset.category||"All";
      const shown=menu.filter(x=>(cat==="All"||x.category===cat)&&(`${x.name} ${x.description} ${x.category}`).toLowerCase().includes(term));
      menuGrid.innerHTML=shown.length?shown.map(dishCard).join(""):'<p class="empty-cart">No dishes match that search. Try another name or category.</p>';
    }
    filters.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;$$(".filter-chip",filters).forEach(x=>x.classList.toggle("active",x===b));draw();});
    $("#menu-search").addEventListener("input",draw);draw();
  }

  // Offers
  const promoHome=$("#home-promotion");const promoList=$("#promotion-list");
  function promoCard(p,featured=false){return `<article class="promo-card" id="offer-${p.id}"><img loading="lazy" src="${p.image}" alt="${p.title}"><div class="promo-card-body"><span class="eyebrow">${p.eyebrow}</span><h2>${p.title}</h2><p>${p.description}</p>${(p.priceLabel||p.validity)?`<div class="validity">${[p.priceLabel,p.validity].filter(Boolean).join(" · ")}</div>`:""}<a class="text-link" href="menu.html#menu-list">${p.cta} →</a></div></article>`;}
  if(promoHome&&window.PROMOTIONS?.[0]){const p=window.PROMOTIONS[0];promoHome.innerHTML=`<div class="offer-grid"><div class="offer-image"><img loading="lazy" src="${p.image}" alt="${p.title}"></div><div class="offer-copy"><span class="eyebrow">${p.eyebrow}</span><h2>${p.title}</h2><p>${p.description}</p>${(p.priceLabel||p.validity)?`<div class="offer-meta">${[p.priceLabel,p.validity].filter(Boolean).join(" · ")}</div>`:""}<a class="btn btn-light" href="offers.html">Discover the offer</a><a class="text-link" href="offers.html#offer-notifications" style="color:#fff;border-color:#d7bf91;margin-top:18px">Get offer notifications →</a></div></div>`;}
  if(promoList)promoList.innerHTML=(window.PROMOTIONS||[]).map(p=>promoCard(p)).join("");

  // OneSignal web-push subscription: ask only after an explicit visitor click.
  function updatePushButtons() {
    const OneSignal = window.KILIMANJARO_ONESIGNAL;
    if (!OneSignal) return;
    const optedIn = Boolean(OneSignal.User?.PushSubscription?.optedIn);
    $$('[data-onesignal-subscribe]').forEach(button => {
      button.disabled = false;
      button.textContent = optedIn ? 'You’re subscribed ✓' : 'Subscribe to offers';
      const output = $('[data-onesignal-feedback]', button.closest('.push-subscribe-box') || document);
      if (optedIn && output) {
        output.textContent = 'You’re subscribed to Kilimanjaro offers on this browser. You can turn notifications off in your browser settings.';
        output.classList.add('show');
      }
    });
  }

  window.addEventListener('kilimanjaro-onesignal-ready', updatePushButtons);
  $$('[data-onesignal-subscribe]').forEach(button => button.addEventListener('click', async () => {
    const output = $('[data-onesignal-feedback]', button.closest('.push-subscribe-box') || document);
    const setMessage = message => { if (output) { output.textContent = message; output.classList.add('show'); } };
    const appId = window.KILIMANJARO_CONFIG?.oneSignalAppId;
    if (!appId) { setMessage('Offers notifications are not connected yet. The restaurant needs to add its OneSignal App ID.'); return; }
    if (!window.KILIMANJARO_PUSH_READY || !window.KILIMANJARO_ONESIGNAL) { setMessage('Notifications are still loading. Please wait a moment and try again.'); return; }
    const OneSignal = window.KILIMANJARO_ONESIGNAL;
    if (!OneSignal.Notifications.isPushSupported()) { setMessage('This browser does not support web push notifications. Try a supported browser or device.'); return; }
    if (Notification.permission === 'denied') { setMessage('Notifications are blocked for this site. Change this site’s notification permission in your browser settings, then try again.'); return; }
    if (OneSignal.User.PushSubscription.optedIn) { setMessage('You’re already subscribed to Kilimanjaro offers on this browser.'); updatePushButtons(); return; }

    button.disabled = true;
    button.textContent = 'Connecting…';
    try {
      await OneSignal.Notifications.requestPermission();
      if (Notification.permission !== 'granted') {
        setMessage('You have not allowed notifications, so no subscription was created. You can try again whenever you’re ready.');
        return;
      }
      await OneSignal.User.PushSubscription.optIn();
      OneSignal.User.addTag('marketing_interest', 'offers');
      OneSignal.User.addTag('business', 'kilimanjaro-restaurant');
      setMessage('You’re subscribed! We’ll send occasional Kilimanjaro offers and promotions to this browser.');
      button.textContent = 'You’re subscribed ✓';
    } catch (error) {
      console.error('OneSignal subscription failed:', error);
      setMessage('We could not complete your subscription. Please refresh the page and try again.');
      button.textContent = 'Try again';
    } finally {
      button.disabled = false;
      if (button.textContent === 'Connecting…') button.textContent = 'Subscribe to offers';
    }
  }));

  // Forms that still need an inbox/backend: validate locally and disclose demo status.
  $$('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const output=$('[data-form-feedback]',form);if(!form.reportValidity())return;output.textContent='Thanks — this demo form is not connected to an inbox yet. Please contact the restaurant directly.';output.classList.add('show');form.reset();}));

  // Open and visually emphasize a promotion when a notification links to ?offer=<promotion-id>.
  if(document.body.dataset.page==='offers'){
    const offerId=new URLSearchParams(window.location.search).get('offer');
    if(offerId){const target=document.getElementById(`offer-${offerId}`);if(target){target.classList.add('notification-highlight');setTimeout(()=>target.scrollIntoView({behavior:'smooth',block:'center'}),250);}}
  }

  const map=$("#map-embed");if(map&&cfg.mapEmbedUrl)map.src=cfg.mapEmbedUrl;
  const phoneLink=$("[data-phone-link]");if(phoneLink){const phone=cfg.phone||"0142111221";phoneLink.href=`tel:${phone}`;phoneLink.textContent=phone;}
  const waLinks=$$("[data-whatsapp-link]");waLinks.forEach(a=>{if(cfg.whatsappNumber)a.href=`https://wa.me/${cfg.whatsappNumber.replace(/\D/g,"")}`;else a.addEventListener("click",e=>{e.preventDefault();alert("The restaurant's verified WhatsApp number has not been added yet.");});});
})();

// ══════════════════════════════════════════════
//   QuickBite — Zomato-style Food Ordering App
//   Backend: localStorage (simulated database)
//   Images: Unsplash (real food photos)
// ══════════════════════════════════════════════

// ─────────────────────────────────────────────
//  DATABASE: Categories
// ─────────────────────────────────────────────
const categories = [
  { id:'burger',  name:'Burgers',    img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80&auto=format' },
  { id:'pizza',   name:'Pizza',      img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80&auto=format' },
  { id:'biryani', name:'Biryani',    img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80&auto=format' },
  { id:'chinese', name:'Chinese',    img:'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=200&q=80&auto=format' },
  { id:'salad',   name:'Salads',     img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&q=80&auto=format' },
  { id:'dessert', name:'Desserts',   img:'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&q=80&auto=format' },
  { id:'coffee',  name:'Beverages',  img:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=80&auto=format' },
  { id:'sushi',   name:'Sushi',      img:'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&q=80&auto=format' },
];

// ─────────────────────────────────────────────
//  DATABASE: Restaurants (with menu items)
// ─────────────────────────────────────────────
const restaurants = [
  {
    id: 1,
    name: "Burger Republic",
    cuisine: "American, Burgers, Shakes",
    rating: 4.6,
    deliveryTime: 25,
    minOrder: 199,
    avgCost: 350,
    category: "burger",
    promo: "20% OFF up to ₹80",
    tags: ["Top Rated"],
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:101, name:"Classic Smash Burger",   desc:"Double smashed patty, American cheese, pickles & secret sauce on a brioche bun",     price:199, img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80&auto=format", veg:false, bestseller:true },
      { id:102, name:"Crispy Chicken Burger",  desc:"Buttermilk fried chicken, coleslaw, sriracha mayo & pickled jalapeños",               price:189, img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80&auto=format", veg:false, bestseller:false },
      { id:103, name:"Mushroom Swiss Burger",  desc:"Grilled mushroom, Swiss cheese, caramelised onions on a whole wheat bun",             price:179, img:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:104, name:"BBQ Bacon Blast",        desc:"Pulled BBQ pork, crispy bacon, cheddar, onion rings & smoky BBQ aioli",               price:229, img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:105, name:"Loaded Cheese Fries",    desc:"Crispy shoestring fries topped with cheddar sauce, jalapeños & sour cream",           price:129, img:"https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=400&q=80&auto=format", veg:true,  bestseller:false },
    ]
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian, Pizzas, Pasta",
    rating: 4.8,
    deliveryTime: 35,
    minOrder: 249,
    avgCost: 450,
    category: "pizza",
    promo: "Buy 1 Get 1 Free",
    tags: ["Top Rated", "Pure Veg"],
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:201, name:"Margherita Classica",    desc:"San Marzano tomato, buffalo mozzarella, fresh basil & extra virgin olive oil",        price:249, img:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80&auto=format", veg:true,  bestseller:true  },
      { id:202, name:"Pepperoni Inferno",      desc:"Double pepperoni, spicy nduja, mozzarella, crushed chillies & oregano",               price:299, img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:203, name:"BBQ Chicken Pizza",      desc:"Slow-cooked BBQ chicken, caramelised onion, mozzarella & fresh coriander",            price:319, img:"https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80&auto=format", veg:false, bestseller:false },
      { id:204, name:"Truffle Mushroom Pizza", desc:"Wild mushroom, truffle oil, fontina, thyme & crispy shallots",                        price:359, img:"https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:205, name:"Pesto Arrabbiata Pasta", desc:"Penne in arrabbiata sauce, cherry tomatoes, basil pesto & parmesan shavings",         price:229, img:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80&auto=format", veg:true,  bestseller:false },
    ]
  },
  {
    id: 3,
    name: "Biryani House",
    cuisine: "Mughlai, Biryani, Kebabs",
    rating: 4.5,
    deliveryTime: 40,
    minOrder: 299,
    avgCost: 400,
    category: "biryani",
    promo: "₹75 OFF on ₹400+",
    tags: ["Trending"],
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:301, name:"Hyderabadi Dum Biryani",   desc:"Aged basmati rice slow-cooked with tender mutton, whole spices & saffron",         price:349, img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:302, name:"Chicken Tikka Biryani",    desc:"Smoky tandoori chicken pieces layered in fragrant basmati with crispy onions",      price:299, img:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:303, name:"Paneer Dum Biryani",       desc:"Marinated cottage cheese, saffron rice, fried onions & mint chutney",              price:279, img:"https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:304, name:"Seekh Kebab (6 pcs)",      desc:"Minced lamb seekh kebabs, onion rings, mint chutney & lemon",                     price:229, img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80&auto=format", veg:false, bestseller:false },
      { id:305, name:"Dal Makhani",              desc:"Slow-cooked black lentils, cream, butter & a secret spice blend",                 price:199, img:"https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&q=80&auto=format", veg:true,  bestseller:false },
    ]
  },
  {
    id: 4,
    name: "Wok & Roll",
    cuisine: "Chinese, Thai, Pan-Asian",
    rating: 4.3,
    deliveryTime: 30,
    minOrder: 149,
    avgCost: 300,
    category: "chinese",
    promo: "Free Spring Rolls above ₹499",
    tags: ["New"],
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:401, name:"Chicken Chow Mein",       desc:"Wok-tossed egg noodles, chicken, capsicum, spring onions & dark soy sauce",        price:179, img:"https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:402, name:"Hakka Noodles (Veg)",     desc:"Stir-fried noodles with carrots, cabbage, beans & sesame oil",                    price:149, img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:403, name:"Kung Pao Chicken",        desc:"Spicy stir-fried chicken, peanuts, dried chillies & Sichuan peppercorns",         price:219, img:"https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:404, name:"Vegetable Dim Sum (8pc)", desc:"Steamed vegetable dumplings served with soy vinegar dipping sauce",               price:159, img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:405, name:"Thai Green Curry",        desc:"Creamy coconut milk curry with vegetables, Thai basil & jasmine rice",            price:239, img:"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80&auto=format", veg:true,  bestseller:false },
    ]
  },
  {
    id: 5,
    name: "Sushi Zen",
    cuisine: "Japanese, Sushi, Ramen",
    rating: 4.7,
    deliveryTime: 45,
    minOrder: 399,
    avgCost: 700,
    category: "sushi",
    promo: "15% OFF on first order",
    tags: ["Premium"],
    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:501, name:"Salmon Nigiri (4 pcs)",   desc:"Hand-pressed sushi rice topped with fresh Atlantic salmon & wasabi",              price:349, img:"https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:502, name:"Dragon Roll (8 pcs)",     desc:"Tempura prawn inside, avocado on top, tobiko, eel sauce & spicy mayo",           price:449, img:"https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:503, name:"Vegetable Maki Roll",     desc:"Cucumber, avocado, pickled radish & cream cheese in nori & sushi rice",         price:299, img:"https://images.unsplash.com/photo-1617196034302-a7ac2e88bc1c?w=400&q=80&auto=format", veg:true,  bestseller:false },
      { id:504, name:"Tonkotsu Ramen",          desc:"Rich pork bone broth, chashu pork, soft egg, nori, bamboo shoots & spring onion",price:399, img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80&auto=format", veg:false, bestseller:false },
    ]
  },
  {
    id: 6,
    name: "The Garden Bowl",
    cuisine: "Salads, Healthy, Wraps",
    rating: 4.4,
    deliveryTime: 20,
    minOrder: 179,
    avgCost: 320,
    category: "salad",
    promo: "BOGO on Bowls",
    tags: ["Healthy", "Pure Veg"],
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80&auto=format&fit=crop",
    menu: [
      { id:601, name:"Mediterranean Bowl",      desc:"Quinoa, hummus, falafel, roasted red pepper, cucumber, feta & za'atar dressing",  price:249, img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80&auto=format", veg:true,  bestseller:true  },
      { id:602, name:"Caesar Salad",            desc:"Romaine, house-made Caesar dressing, Parmesan, croutons & anchovy crisp",        price:199, img:"https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80&auto=format", veg:false, bestseller:true  },
      { id:603, name:"Poke Bowl",               desc:"Sushi rice, tuna, edamame, cucumber, mango, sesame seeds & ponzu dressing",      price:279, img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80&auto=format", veg:false, bestseller:false },
      { id:604, name:"Green Goddess Wrap",      desc:"Spinach tortilla, grilled paneer, avocado, sprouts, tahini & micro greens",     price:219, img:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80&auto=format", veg:true,  bestseller:false },
    ]
  },
];

// ─────────────────────────────────────────────
//  CART STATE
// ─────────────────────────────────────────────
let cart         = JSON.parse(localStorage.getItem('qb_cart')    || '[]');
let currentRest  = null;
let prevPage     = 'home';
let activeCat    = 'all';

function saveCart() { localStorage.setItem('qb_cart', JSON.stringify(cart)); }
function loadOrders()  { return JSON.parse(localStorage.getItem('qb_orders')  || '[]'); }
function saveOrders(o) { localStorage.setItem('qb_orders', JSON.stringify(o)); }

// ─────────────────────────────────────────────
//  PAGE ROUTER
// ─────────────────────────────────────────────
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  if (page !== 'home') prevPage = page;

  if (page === 'home') {
    document.getElementById('homePage').classList.add('active');
    renderCategories();
    renderRestaurants(restaurants);
  } else if (page === 'cart') {
    document.getElementById('cartPage').classList.add('active');
    renderFullCart();
  } else if (page === 'orders') {
    document.getElementById('ordersPage').classList.add('active');
    renderOrders();
  } else if (page === 'admin') {
    document.getElementById('adminPage').classList.add('active');
    renderAdmin();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() { showPage('home'); }

// ─────────────────────────────────────────────
//  HOME: Categories
// ─────────────────────────────────────────────
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = categories.map(c => `
    <div class="cat-card ${activeCat===c.id?'active-cat':''}" onclick="filterByCategory('${c.id}')">
      <img src="${c.img}" alt="${c.name}" loading="lazy"/>
      <p>${c.name}</p>
    </div>
  `).join('');
}

function filterByCategory(catId) {
  activeCat = activeCat === catId ? 'all' : catId;
  renderCategories();
  const filtered = activeCat === 'all' ? restaurants : restaurants.filter(r => r.category === activeCat);
  renderRestaurants(filtered);
  document.getElementById('restaurantSection').scrollIntoView({ behavior:'smooth' });
}

// ─────────────────────────────────────────────
//  HOME: Restaurants Grid
// ─────────────────────────────────────────────
function renderRestaurants(list) {
  const grid = document.getElementById('restaurantsGrid');
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><h3>No restaurants found</h3><p>Try a different search or category.</p></div>`;
    return;
  }
  grid.innerHTML = list.map(r => `
    <div class="rest-card" onclick="openRestaurant(${r.id})">
      <div class="rest-img-wrap">
        <img src="${r.img}" alt="${r.name}" loading="lazy"/>
        ${r.promo ? `<span class="rest-tag promo">${r.promo}</span>` : ''}
        <button class="rest-save" onclick="event.stopPropagation(); toggleSave(this)" title="Save">♡</button>
      </div>
      <div class="rest-info">
        <div class="rest-name">${r.name}</div>
        <div class="rest-meta">
          <span class="rest-rating ${r.rating>=4.5?'':'low'}">★ ${r.rating}</span>
          <span class="rest-time">${r.deliveryTime} mins</span>
          <span>₹${r.avgCost} for two</span>
        </div>
        <div class="rest-cuisine">${r.cuisine}</div>
        <div class="rest-footer">
          <span>Min. order: <strong>₹${r.minOrder}</strong></span>
          <span>${r.tags.map(t=>`<span style="background:#fff0f1;color:var(--red);font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;margin-left:4px">${t}</span>`).join('')}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleSave(btn) {
  btn.classList.toggle('saved');
  btn.textContent = btn.classList.contains('saved') ? '♥' : '♡';
  toast(btn.classList.contains('saved') ? 'Added to favourites' : 'Removed from favourites', 'info');
}

function sortRestaurants(by, btn) {
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const list = activeCat === 'all' ? [...restaurants] : restaurants.filter(r => r.category === activeCat);
  list.sort((a,b) => by === 'rating' ? b.rating - a.rating : by === 'deliveryTime' ? a.deliveryTime - b.deliveryTime : a.minOrder - b.minOrder);
  renderRestaurants(list);
}

// ─────────────────────────────────────────────
//  RESTAURANT DETAIL
// ─────────────────────────────────────────────
function openRestaurant(id) {
  currentRest = restaurants.find(r => r.id === id);
  const page  = document.getElementById('restaurantPage');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  page.classList.add('active');

  // Group menu by bestseller / regular
  const best  = currentRest.menu.filter(m => m.bestseller);
  const other = currentRest.menu.filter(m => !m.bestseller);

  page.innerHTML = `
    <img src="${currentRest.img}" alt="${currentRest.name}" class="rest-detail-hero"/>

    <div class="rest-detail-header">
      <div class="rest-detail-header-inner">
        <div>
          <div class="rest-detail-name">${currentRest.name}</div>
          <div class="rest-detail-meta">
            <span class="rating-chip">★ ${currentRest.rating}</span>
            <span class="meta-chip">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${currentRest.deliveryTime} mins
            </span>
            <span class="meta-chip">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>
              ₹${currentRest.avgCost} for two
            </span>
            <span class="meta-chip" style="color:var(--green);font-weight:700">${currentRest.promo}</span>
          </div>
        </div>
        <button class="back-btn" onclick="showPage('home')">← Back to restaurants</button>
      </div>
    </div>

    <div class="rest-detail-body">
      <div class="menu-col">
        ${best.length ? `
          <div class="menu-category">
            <div class="menu-cat-title">Bestsellers</div>
            <div class="menu-items">${best.map(item => menuItemHTML(item)).join('')}</div>
          </div>
        ` : ''}
        ${other.length ? `
          <div class="menu-category">
            <div class="menu-cat-title">All Items</div>
            <div class="menu-items">${other.map(item => menuItemHTML(item)).join('')}</div>
          </div>
        ` : ''}
      </div>

      <div id="cartSidebarWrap">${renderCartSidebar()}</div>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function menuItemHTML(item) {
  const inCart = cart.find(c => c.id === item.id);
  const qty    = inCart ? inCart.qty : 0;
  return `
    <div class="menu-item" id="menuItem${item.id}">
      <div class="menu-item-info">
        <div class="veg-dot ${item.veg ? 'veg' : 'nonveg'}"></div>
        <div class="menu-item-name">${item.name}${item.bestseller ? ' <span style="font-size:11px;background:#fff0f1;color:var(--red);padding:2px 7px;border-radius:4px;font-weight:700;margin-left:4px">Bestseller</span>' : ''}</div>
        <div class="menu-item-desc">${item.desc}</div>
        <div class="menu-item-price">₹${item.price}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px">
        <img src="${item.img}" alt="${item.name}" class="menu-item-img" loading="lazy"/>
        <div class="add-item-btn ${qty===0?'zero':''}" id="addBtn${item.id}">
          <button class="btn-minus" onclick="changeQty(${item.id}, ${currentRest.id}, -1)">−</button>
          <span class="btn-count">${qty}</span>
          <button class="btn-plus" onclick="changeQty(${item.id}, ${currentRest.id}, +1)">${qty===0?'ADD':'+'}</button>
        </div>
      </div>
    </div>
  `;
}

function renderCartSidebar() {
  const restCart = cart.filter(c => c.restId === (currentRest ? currentRest.id : null));
  const subtotal = restCart.reduce((s,i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 299 ? 0 : 40;
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + delivery + tax;

  if (!restCart.length) return `
    <div class="cart-sidebar">
      <div class="cart-sidebar-header">
        <span class="cart-sidebar-title">Your Cart</span>
      </div>
      <div style="padding:40px 20px;text-align:center;color:var(--text-4)">
        <div style="font-size:2rem;margin-bottom:10px">🛒</div>
        <p style="font-size:13px">Your cart is empty.<br/>Add items to get started.</p>
      </div>
    </div>
  `;

  return `
    <div class="cart-sidebar">
      <div class="cart-sidebar-header">
        <span class="cart-sidebar-title">Your Cart</span>
        <span class="cart-sidebar-count">${restCart.reduce((s,i)=>s+i.qty,0)} items</span>
      </div>
      <div class="cart-sidebar-items">
        ${restCart.map(item => `
          <div class="cart-row">
            <img src="${item.img}" alt="${item.name}" class="cart-row-img"/>
            <div class="cart-row-info">
              <div class="cart-row-name">${item.name}</div>
              <div class="cart-row-price">₹${item.price * item.qty}</div>
            </div>
            <div class="cart-row-qty">
              <button onclick="changeQty(${item.id}, ${currentRest.id}, -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${item.id}, ${currentRest.id}, +1)">+</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="cart-sidebar-footer">
        <div class="cart-totals">
          <div class="total-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
          <div class="total-row"><span>Delivery</span><span>${delivery===0?'<span style="color:var(--green);font-weight:700">FREE</span>':'₹'+delivery}</span></div>
          <div class="total-row"><span>GST (5%)</span><span>₹${tax}</span></div>
          <div class="total-row grand"><span>Total</span><span>₹${total}</span></div>
        </div>
        <button class="btn-primary w-full" onclick="showPage('cart')">View Full Cart →</button>
      </div>
    </div>
  `;
}

// ─────────────────────────────────────────────
//  CART LOGIC
// ─────────────────────────────────────────────
function changeQty(itemId, restId, delta) {
  const rest = restaurants.find(r => r.id === restId);
  const menuItem = rest.menu.find(m => m.id === itemId);
  const existing = cart.find(c => c.id === itemId);

  if (existing) {
    existing.qty += delta;
    if (existing.qty <= 0) cart = cart.filter(c => c.id !== itemId);
  } else if (delta > 0) {
    cart.push({ id: menuItem.id, restId, name: menuItem.name, price: menuItem.price, img: menuItem.img, qty: 1 });
    toast(`${menuItem.name} added to cart`, 'success');
  }

  saveCart();
  updateCartCount();

  // Update button in menu
  const btn = document.getElementById(`addBtn${itemId}`);
  if (btn) {
    const inCart = cart.find(c => c.id === itemId);
    const qty = inCart ? inCart.qty : 0;
    btn.className = `add-item-btn ${qty === 0 ? 'zero' : ''}`;
    btn.querySelector('.btn-count').textContent = qty;
    btn.querySelector('.btn-plus').textContent = qty === 0 ? 'ADD' : '+';
  }

  // Refresh sidebar
  const sidebar = document.getElementById('cartSidebarWrap');
  if (sidebar) sidebar.innerHTML = renderCartSidebar();
}

function updateCartCount() {
  const total = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

// ─────────────────────────────────────────────
//  FULL CART PAGE
// ─────────────────────────────────────────────
function renderFullCart() {
  const itemsDiv   = document.getElementById('cartItems');
  const summaryDiv = document.getElementById('cartSummary');

  if (!cart.length) {
    itemsDiv.innerHTML = `
      <div class="empty-state">
        <img src="https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=300&q=80&auto=format" alt="empty"/>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <button class="btn-primary" onclick="showPage('home')">Browse Restaurants</button>
      </div>`;
    summaryDiv.innerHTML = '';
    return;
  }

  const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 299 ? 0 : 40;
  const tax      = Math.round(subtotal * 0.05);
  const total    = subtotal + delivery + tax;
  const savings  = delivery === 0 ? 40 : 0;

  itemsDiv.innerHTML = `
    <div class="cart-items-list">
      ${cart.map(item => `
        <div class="full-cart-item">
          <img src="${item.img}" alt="${item.name}"/>
          <div class="full-cart-item-info">
            <h4>${item.name}</h4>
            <p>₹${item.price} per item</p>
          </div>
          <div class="cart-row-qty">
            <button onclick="changeCartQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeCartQty(${item.id}, +1)">+</button>
          </div>
          <span style="font-weight:800;font-size:15px;min-width:60px;text-align:right">₹${item.price * item.qty}</span>
          <button class="remove-item-btn" onclick="removeCartItem(${item.id})" title="Remove">✕</button>
        </div>
      `).join('')}
    </div>
  `;

  summaryDiv.innerHTML = `
    <div class="cart-summary-box">
      <div class="csb-head"><h3>Bill Details</h3></div>
      <div class="csb-body">
        <div class="csb-row"><span>Item Total</span><span>₹${subtotal}</span></div>
        <div class="csb-row"><span>Delivery Fee</span><span>${delivery===0?'<span style="color:var(--green);font-weight:700">FREE</span>':'₹'+delivery}</span></div>
        <div class="csb-row"><span>GST & Taxes (5%)</span><span>₹${tax}</span></div>
        <div class="csb-row grand"><span>To Pay</span><span>₹${total}</span></div>
        ${savings>0?`<div class="csb-savings">You save ₹${savings} on this order!</div>`:''}
      </div>
      <div class="csb-footer">
        <button class="btn-primary w-full" onclick="openModal(${total})">Proceed to Checkout</button>
      </div>
    </div>
  `;
}

function changeCartQty(itemId, delta) {
  const item = cart.find(c => c.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartCount();
  renderFullCart();
}

function removeCartItem(itemId) {
  cart = cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartCount();
  renderFullCart();
  toast('Item removed', 'info');
}

// ─────────────────────────────────────────────
//  CHECKOUT MODAL
// ─────────────────────────────────────────────
function openModal(total) {
  if (!cart.length) { toast('Cart is empty!', 'error'); return; }
  document.getElementById('modalSummary').innerHTML = `
    <div style="margin-bottom:4px;font-size:13px">${cart.map(i=>`${i.name} ×${i.qty}`).join(', ')}</div>
    <div class="grand-line">Total: ₹${total}</div>
  `;
  document.getElementById('checkoutModal').classList.add('open');
}

function closeModal() {
  document.getElementById('checkoutModal').classList.remove('open');
}

function placeOrder() {
  const name    = document.getElementById('custName').value.trim();
  const phone   = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const payment = document.getElementById('payMethod').value;
  const note    = document.getElementById('custNote').value.trim();

  if (!name || !phone || !address) { toast('Please fill all required fields', 'error'); return; }
  if (!/^\d{10}$/.test(phone))     { toast('Enter a valid 10-digit phone number', 'error'); return; }

  const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const tax      = Math.round(subtotal * 0.05);
  const delivery = subtotal >= 299 ? 0 : 40;
  const total    = subtotal + delivery + tax;

  // Get restaurant name from first cart item
  const restId   = cart[0]?.restId;
  const restObj  = restaurants.find(r => r.id === restId);

  const order = {
    orderId  : 'QB' + Date.now(),
    restId,
    restName : restObj ? restObj.name : 'QuickBite',
    restImg  : restObj ? restObj.img  : '',
    customer : { name, phone, address, note },
    items    : [...cart],
    subtotal, tax, delivery, total,
    payment,
    status   : 'Pending',
    date     : new Date().toLocaleString('en-IN'),
  };

  const orders = loadOrders();
  orders.unshift(order);
  saveOrders(orders);

  cart = [];
  saveCart();
  updateCartCount();
  closeModal();

  // Reset form
  ['custName','custPhone','custAddress','custNote'].forEach(id => document.getElementById(id).value = '');

  toast(`Order placed! ID: ${order.orderId}`, 'success');
  showPage('orders');
}

// ─────────────────────────────────────────────
//  ORDERS PAGE
// ─────────────────────────────────────────────
function renderOrders() {
  const orders = loadOrders();
  const div    = document.getElementById('ordersList');

  if (!orders.length) {
    div.innerHTML = `
      <div class="empty-state">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80&auto=format" alt="no orders"/>
        <h3>No orders yet</h3>
        <p>Your order history will show up here.</p>
        <button class="btn-primary" onclick="showPage('home')">Order Now</button>
      </div>`;
    return;
  }

  div.innerHTML = orders.map(o => `
    <div class="order-card">
      <div class="order-card-header">
        <div class="order-rest-info">
          <img src="${o.restImg}" alt="${o.restName}" class="order-rest-img"/>
          <div>
            <div class="order-rest-name">${o.restName}</div>
            <div class="order-date">${o.date} · #${o.orderId}</div>
          </div>
        </div>
        <span class="status-pill s-${o.status}">${o.status}</span>
      </div>
      <div class="order-card-body">
        <div class="order-items-text">${o.items.map(i=>`${i.name} ×${i.qty}`).join(' • ')}</div>
        <div style="font-size:13px;color:var(--text-3)">📍 ${o.customer.address} &nbsp;|&nbsp; 💳 ${o.payment}</div>
      </div>
      <div class="order-card-footer">
        <div class="order-total-amt">₹${o.total}</div>
        <button class="reorder-btn" onclick="toast('Reorder feature coming soon!','info')">Reorder</button>
      </div>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────
//  ADMIN PANEL
// ─────────────────────────────────────────────
function renderAdmin() {
  const orders  = loadOrders();
  const div     = document.getElementById('adminContent');
  const pending   = orders.filter(o=>o.status==='Pending').length;
  const confirmed = orders.filter(o=>o.status==='Confirmed').length;
  const delivered = orders.filter(o=>o.status==='Delivered').length;
  const revenue   = orders.reduce((s,o)=>s+o.total,0);

  div.innerHTML = `
    <div class="stats-grid">
      <div class="stat-box"><div class="stat-box-num">${orders.length}</div><div class="stat-box-label">Total Orders</div></div>
      <div class="stat-box"><div class="stat-box-num" style="color:#b85c00">${pending}</div><div class="stat-box-label">Pending</div></div>
      <div class="stat-box"><div class="stat-box-num" style="color:var(--green)">${confirmed}</div><div class="stat-box-label">Confirmed</div></div>
      <div class="stat-box"><div class="stat-box-num" style="color:#1a5fa8">${delivered}</div><div class="stat-box-label">Delivered</div></div>
      <div class="stat-box"><div class="stat-box-num">₹${revenue}</div><div class="stat-box-label">Revenue</div></div>
    </div>
    ${!orders.length
      ? `<div class="empty-state"><h3>No orders yet</h3><p>Incoming orders will appear here.</p></div>`
      : `<div class="admin-orders-grid">
          ${orders.map(o => `
            <div class="admin-order-card">
              <div class="aoc-id">#${o.orderId} · ${o.date}</div>
              <div class="aoc-customer">${o.customer.name}</div>
              <div class="aoc-detail">📞 ${o.customer.phone}</div>
              <div class="aoc-detail">📍 ${o.customer.address}</div>
              <div class="aoc-items">${o.items.map(i=>`${i.name} ×${i.qty}`).join(', ')}</div>
              <div class="aoc-footer">
                <div>
                  <span class="status-pill s-${o.status}">${o.status}</span>
                  <span class="aoc-total" style="margin-left:10px">₹${o.total}</span>
                </div>
                <div class="aoc-actions">
                  <button class="aoc-btn confirm"  onclick="updateStatus('${o.orderId}','Confirmed')">Confirm</button>
                  <button class="aoc-btn deliver"  onclick="updateStatus('${o.orderId}','Delivered')">Delivered</button>
                  <button class="aoc-btn cancel"   onclick="updateStatus('${o.orderId}','Cancelled')">Cancel</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>`
    }
  `;
}

function updateStatus(orderId, status) {
  const orders = loadOrders();
  const o = orders.find(o => o.orderId === orderId);
  if (o) { o.status = status; saveOrders(orders); renderAdmin(); toast(`Order ${orderId} → ${status}`, 'success'); }
}

// ─────────────────────────────────────────────
//  SEARCH
// ─────────────────────────────────────────────
function handleSearch(val) {
  const q = val.toLowerCase().trim();
  if (!q) { renderRestaurants(restaurants); return; }
  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.cuisine.toLowerCase().includes(q) ||
    r.menu.some(m => m.name.toLowerCase().includes(q))
  );
  renderRestaurants(filtered);
  document.getElementById('restaurantSection').scrollIntoView({ behavior:'smooth' });
  // Sync both search bars
  document.getElementById('searchInput').value  = val;
  document.getElementById('heroSearch').value   = val;
}

// ─────────────────────────────────────────────
//  TOAST
// ─────────────────────────────────────────────
function toast(msg, type='success') {
  const wrap = document.getElementById('toastWrap');
  const el   = document.createElement('div');
  el.className = `toast-item ${type}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(30px)';
    el.style.transition = 'all 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
window.onload = function() {
  updateCartCount();
  renderCategories();
  renderRestaurants(restaurants);
  document.getElementById('homePage').classList.add('active');
};

/*
 BIKERCHIC - catálogo y carrito
 IMPORTANTE:
 1) El catálogo de abajo es una plantilla editable.
 2) Los precios de ejemplo incluyen +5% sobre precios de referencia.
 3) Para producción, sustituye/añade productos con tu inventario real.
 4) Cambia PAYMENT_LINK por tu enlace real de pago.
*/

const PAYMENT_LINK = "https://TU-ENLACE-DE-PAGO-AQUI.com";

const products = [
 {id:1,name:"Casco HRO 3400EVO Solid",category:"Cascos",price:551.25,icon:"🪖",tag:"DESTACADO"},
 {id:2,name:"Casco HJC I90 GAZ",category:"Cascos",price:1141.02,icon:"🪖",tag:"TOP"},
 {id:3,name:"Casco HRO 3480EVO Solid",category:"Cascos",price:551.25,icon:"🪖",tag:"NUEVO"},
 {id:4,name:"Visor HRO 3400 Claro",category:"Accesorios",price:57.75,icon:"🥽",tag:"ACCESORIO"},
 {id:5,name:"Batería MIGM YTX20L-BS",category:"Repuestos",price:761.25,icon:"🔋",tag:"MOTO"},
 {id:6,name:"Batería GT1 YTX5L-BS GEL",category:"Repuestos",price:105.00,icon:"🔋",tag:"OFERTA"},
 {id:7,name:"Michelin Anakee Adventure",category:"Llantas",price:1363.95,icon:"🛞",tag:"PREMIUM"},
 {id:8,name:"Michelin Pilot Street 2",category:"Llantas",price:472.50,icon:"🛞",tag:"POPULAR"},
 {id:9,name:"Cadena KIMTEC 520HX120",category:"Repuestos",price:96.60,icon:"⛓️",tag:"TRANSMISIÓN"},
 {id:10,name:"Cadena KIMTEC 428X136",category:"Repuestos",price:59.20,icon:"⛓️",tag:"TRANSMISIÓN"},
 {id:11,name:"Sprocket trasero NKJ Genesis Sport 125",category:"Repuestos",price:111.00,icon:"⚙️",tag:"REPUESTO"},
 {id:12,name:"Set de empaques Suzuki GN125H",category:"Repuestos",price:27.30,icon:"🔩",tag:"MOTOR"},
 {id:13,name:"Filtro de aire Suzuki Gixxer",category:"Repuestos",price:32.55,icon:"🔧",tag:"MANTENIMIENTO"},
 {id:14,name:"Aceite para motocicleta",category:"Lubricantes",price:99.75,icon:"🛢️",tag:"MANTENIMIENTO"},
 {id:15,name:"Guantes BikerChic Urban",category:"Protección",price:262.50,icon:"🧤",tag:"FAVORITO"},
 {id:16,name:"Chaqueta BikerChic Street",category:"Ropa",price:735.00,icon:"🧥",tag:"NUEVO"},
 {id:17,name:"Bolso para motociclista",category:"Accesorios",price:367.50,icon:"🎒",tag:"URBANO"},
 {id:18,name:"Soporte universal para celular",category:"Accesorios",price:157.50,icon:"📱",tag:"POPULAR"},
 {id:19,name:"Kit de herramientas compacto",category:"Herramientas",price:288.75,icon:"🧰",tag:"MOTO"},
 {id:20,name:"Botas BikerChic Road",category:"Protección",price:840.00,icon:"🥾",tag:"PREMIUM"}
];

let cart = JSON.parse(localStorage.getItem("bikerchic_cart") || "[]");

const grid = document.getElementById("productsGrid");
const search = document.getElementById("search");
const filter = document.getElementById("categoryFilter");
const cartEl = document.getElementById("cart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const money = n => `Q${n.toLocaleString("es-GT",{minimumFractionDigits:2,maximumFractionDigits:2})}`;

function renderProducts(){
  const q = search.value.toLowerCase().trim();
  const cat = filter.value;
  const list = products.filter(p =>
    (cat === "Todos" || p.category === cat) &&
    (!q || `${p.name} ${p.category}`.toLowerCase().includes(q))
  );
  grid.innerHTML = list.length ? list.map(p => `
    <article class="product-card">
      <div class="product-img">${p.icon}</div>
      <div class="product-info">
        <span class="tag">${p.tag}</span>
        <h3>${p.name}</h3>
        <small>${p.category}</small>
        <div class="price">${money(p.price)}</div>
        <button class="add" onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    </article>`).join("") : "<p>No encontramos productos.</p>";
}

function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++;
  else cart.push({id,qty:1});
  saveCart();
  openCart();
}

function changeQty(id, amount){
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty += amount;
  if(item.qty <= 0) cart = cart.filter(x=>x.id!==id);
  saveCart();
}

function saveCart(){
  localStorage.setItem("bikerchic_cart", JSON.stringify(cart));
  renderCart();
}

function renderCart(){
  const detailed = cart.map(i => ({...products.find(p=>p.id===i.id),qty:i.qty}));
  cartItems.innerHTML = detailed.length ? detailed.map(p=>`
    <div class="cart-row">
      <div class="cart-thumb">${p.icon}</div>
      <div><h4>${p.name}</h4><p>${money(p.price)}</p></div>
      <div class="qty">
        <button onclick="changeQty(${p.id},-1)">−</button>
        ${p.qty}
        <button onclick="changeQty(${p.id},1)">+</button>
      </div>
    </div>`).join("") : "<p>Tu carrito está vacío.</p>";
  const total = detailed.reduce((s,p)=>s+p.price*p.qty,0);
  const count = detailed.reduce((s,p)=>s+p.qty,0);
  cartCount.textContent = count;
  cartTotal.textContent = money(total);
}

function openCart(){cartEl.classList.add("open");overlay.classList.add("show")}
function closeCart(){cartEl.classList.remove("open");overlay.classList.remove("show")}

document.getElementById("openCart").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
overlay.onclick=closeCart;
search.addEventListener("input",renderProducts);
filter.addEventListener("change",renderProducts);

document.querySelectorAll(".categories button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    filter.value=btn.dataset.category;
    renderProducts();
    document.getElementById("productos").scrollIntoView({behavior:"smooth"});
  });
});

const modal=document.getElementById("checkoutModal");
document.getElementById("checkout").onclick=()=>{
  if(!cart.length){alert("Agrega al menos un producto al carrito.");return;}
  modal.classList.add("show");
};
document.getElementById("closeModal").onclick=()=>modal.classList.remove("show");

document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(PAYMENT_LINK.includes("TU-ENLACE")){
    alert("El diseño está listo. Para activar pagos, reemplaza PAYMENT_LINK en script.js por tu enlace real de pago.");
    return;
  }
  const name=document.getElementById("customerName").value;
  const total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
  const url=new URL(PAYMENT_LINK);
  url.searchParams.set("customer",name);
  url.searchParams.set("amount",total.toFixed(2));
  window.location.href=url.toString();
});

renderProducts();
renderCart();

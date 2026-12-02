/* ============================================
   cart.js — Un Pedacito de Chocolate
   Shopping cart logic
   ============================================ */

// Cart state — persisted in localStorage
let cart = JSON.parse(localStorage.getItem('choco-cart') || '[]');

function saveCart() {
  localStorage.setItem('choco-cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);
  document.getElementById('cart-count').textContent = count;

  const container = document.getElementById('cart-items');
  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-cart">Tu carrito está vacío 🍫</p>';
    document.getElementById('cart-total-price').textContent = '$0';
    return;
  }

  container.innerHTML = cart.map(function(item, i) {
    return '<div class="cart-item">' +
      '<span class="cart-item-emoji">🍫</span>' +
      '<div class="cart-item-info">' +
        '<strong>' + item.name + '</strong>' +
        '<div class="qty-controls">' +
          '<button class="qty-btn" onclick="changeQty(' + i + ', -1)">−</button>' +
          '<span>' + item.qty + '</span>' +
          '<button class="qty-btn" onclick="changeQty(' + i + ', 1)">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="cart-item-price">' +
        '<span>$' + (item.price * item.qty) + '</span>' +
        '<button class="remove-btn" onclick="removeItem(' + i + ')">🗑️</button>' +
      '</div>' +
    '</div>';
  }).join('');

  var total = cart.reduce(function(sum, item) { return sum + item.price * item.qty; }, 0);
  document.getElementById('cart-total-price').textContent = '$' + total;
}

function addToCart(name, price) {
  var existing = cart.find(function(i) { return i.name === name; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name: name, price: parseInt(price, 10), qty: 1 });
  }
  saveCart();
  updateCartUI();

  // Bounce animation on cart button
  var btn = document.getElementById('cart-toggle');
  btn.classList.remove('bounce');
  void btn.offsetWidth; // force reflow
  btn.classList.add('bounce');
  setTimeout(function() { btn.classList.remove('bounce'); }, 450);
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

// Sidebar open / close
var sidebar = document.getElementById('cart-sidebar');
var overlay = document.getElementById('cart-overlay');

function openCart() {
  sidebar.classList.add('open');
  overlay.classList.add('visible');
}

function closeCart() {
  sidebar.classList.remove('open');
  overlay.classList.remove('visible');
}

document.getElementById('cart-toggle').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

document.getElementById('clear-cart').addEventListener('click', function() {
  cart = [];
  saveCart();
  updateCartUI();
});

// Checkout modal
var modal = document.getElementById('checkout-modal');

document.getElementById('checkout-btn').addEventListener('click', function() {
  if (cart.length === 0) return;
  closeCart();
  modal.classList.add('open');
});

document.getElementById('modal-close').addEventListener('click', function() {
  modal.classList.remove('open');
  cart = [];
  saveCart();
  updateCartUI();
});

// Wire up ALL "Agregar al carrito" buttons via delegation
document.addEventListener('click', function(e) {
  var btn = e.target.closest('.add-to-cart-btn');
  if (btn) {
    addToCart(btn.dataset.name, btn.dataset.price);
  }
});

// Init
updateCartUI();

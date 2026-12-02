/* =====================================================
   UN PEDACITO DE CHOCOLATE — carrito.js
   Gestión completa del carrito con localStorage
   ===================================================== */

// ⚠️ Números de WhatsApp del negocio
const WHATSAPP_NUMBER  = '59169585342';  // número principal
const WHATSAPP_NUMBER2 = '59163595211';  // número secundario

const CART_KEY = 'brownieCart';

/* ---- FUNCIONES DE ALMACENAMIENTO ---- */

/**
 * Obtiene el carrito desde localStorage.
 * Retorna un array de {id, nombre, precio, cantidad}.
 */
window.obtenerCarrito = function () {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
};

/** Guarda el array del carrito en localStorage. */
function guardarCarrito(carrito) {
  localStorage.setItem(CART_KEY, JSON.stringify(carrito));
}

/* ---- FUNCIONES DE MANEJO ---- */

/**
 * Agrega un producto al carrito.
 * Si ya existe (mismo id), incrementa la cantidad.
 * @param {Object} producto - {id, nombre, precio}
 */
window.agregarAlCarrito = function (producto) {
  const carrito = window.obtenerCarrito();
  const index = carrito.findIndex(item => item.id === producto.id);

  if (index > -1) {
    carrito[index].cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  window.updateCartBadge();

  // Mostrar notificación toast si la función existe
  if (typeof window.showToast === 'function') {
    window.showToast('🍫 ' + producto.nombre + ' agregado al carrito');
  }
};

/**
 * Elimina un producto del carrito por id.
 * @param {number|string} id
 */
window.eliminarDelCarrito = function (id) {
  let carrito = window.obtenerCarrito();
  carrito = carrito.filter(item => item.id !== id);
  guardarCarrito(carrito);
  window.updateCartBadge();
  renderCarrito();
};

/**
 * Cambia la cantidad de un producto.
 * Si la cantidad llega a 0 o menos, elimina el ítem.
 * @param {number|string} id
 * @param {number} delta - cantidad a sumar (puede ser negativa)
 */
window.cambiarCantidad = function (id, delta) {
  const carrito = window.obtenerCarrito();
  const index = carrito.findIndex(item => item.id === id);

  if (index === -1) return;

  carrito[index].cantidad += delta;

  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }

  guardarCarrito(carrito);
  window.updateCartBadge();
  renderCarrito();
};

/** Vacía el carrito por completo. */
window.limpiarCarrito = function () {
  guardarCarrito([]);
  window.updateCartBadge();
  renderCarrito();
};

/** Suma las cantidades de todos los ítems. */
window.calcularItems = function () {
  return window.obtenerCarrito().reduce((sum, item) => sum + item.cantidad, 0);
};

/** Calcula el precio total del carrito. */
window.calcularTotal = function () {
  return window.obtenerCarrito().reduce((sum, item) => sum + item.precio * item.cantidad, 0);
};

/**
 * Genera el mensaje de texto para WhatsApp con el detalle del pedido.
 * @returns {string}
 */
window.generarMensajeWhatsApp = function () {
  const carrito = window.obtenerCarrito();

  if (carrito.length === 0) {
    return 'Hola! Quisiera hacer un pedido 🍫';
  }

  let mensaje = 'Hola! Quiero hacer un pedido:\n\n';
  carrito.forEach(item => {
    mensaje += '• ' + item.nombre + ' x' + item.cantidad + ' = Bs. ' + (item.precio * item.cantidad) + '\n';
  });
  mensaje += '\n💰 Total: Bs. ' + window.calcularTotal();

  return mensaje;
};

/* ---- RENDERIZADO DEL CARRITO ---- */

/** Renderiza la página carrito.html si estamos en ella. */
function renderCarrito() {
  const contenedor = document.getElementById('cartItems');
  if (!contenedor) return; // No estamos en carrito.html

  const carrito = window.obtenerCarrito();

  if (carrito.length === 0) {
    // Estado vacío
    contenedor.innerHTML = `
      <div class="carrito-vacio">
        <span class="emoji-vacio">🛒</span>
        <h3>Tu carrito está vacío</h3>
        <p>¡Agrega tus brownies favoritos y endulza tu día!</p>
        <a href="productos.html" class="btn-ver-productos">Ver productos 🍫</a>
      </div>
    `;
    actualizarResumen(0, 0);
    return;
  }

  // Render de ítems
  let html = '';
  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    html += `
      <div class="carrito-item">
        <div>
          <div class="item-nombre">${escapeHTML(item.nombre)}</div>
          <div class="item-precio-unit">Bs. ${item.precio} c/u</div>
        </div>
        <div class="item-cantidad">
          <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, -1)" aria-label="Reducir cantidad">−</button>
          <span class="cantidad-num">${item.cantidad}</span>
          <button class="btn-cantidad" onclick="cambiarCantidad(${item.id}, 1)" aria-label="Aumentar cantidad">+</button>
        </div>
        <div class="item-subtotal">Bs. ${subtotal}</div>
        <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})" aria-label="Eliminar producto">×</button>
      </div>
    `;
  });

  contenedor.innerHTML = html;
  actualizarResumen(carrito.length, window.calcularTotal());
}

/**
 * Actualiza el resumen lateral con subtotal y total.
 * @param {number} numItems
 * @param {number} total
 */
function actualizarResumen(numItems, total) {
  const resumenItems = document.getElementById('resumenItems');
  const subtotalEl = document.getElementById('resumenSubtotal');
  const totalEl = document.getElementById('resumenTotal');
  const btnWhatsapp = document.getElementById('btnWhatsapp');

  if (subtotalEl) subtotalEl.textContent = '$' + total.toFixed(2);
  if (totalEl) totalEl.textContent = '$' + total.toFixed(2);

  if (resumenItems) {
    const carrito = window.obtenerCarrito();
    if (carrito.length === 0) {
      resumenItems.innerHTML = '<p style="color:var(--chocolate-claro); font-size:0.9rem;">No hay productos</p>';
    } else {
      resumenItems.innerHTML = carrito.map(item =>
        `<div class="resumen-linea">
          <span>${escapeHTML(item.nombre)} ×${item.cantidad}</span>
          <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
        </div>`
      ).join('');
    }
  }

  // Generar URL de WhatsApp
  if (btnWhatsapp) {
    if (numItems > 0) {
      const mensaje = window.generarMensajeWhatsApp();
      btnWhatsapp.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(mensaje);
      btnWhatsapp.style.display = 'flex';
      // segundo número
      const btn2 = document.getElementById('btnWhatsapp2');
      if (btn2) {
        btn2.href = 'https://wa.me/' + WHATSAPP_NUMBER2 + '?text=' + encodeURIComponent(mensaje);
        btn2.style.display = 'flex';
      }
    } else {
      btnWhatsapp.style.display = 'none';
      const btn2 = document.getElementById('btnWhatsapp2');
      if (btn2) btn2.style.display = 'none';
    }
  }
}

/**
 * Escapa HTML para evitar XSS en contenido dinámico.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

/* ---- INICIALIZACIÓN ---- */
document.addEventListener('DOMContentLoaded', function () {
  // Si estamos en carrito.html, renderizamos
  if (document.getElementById('cartItems')) {
    renderCarrito();
  }
});

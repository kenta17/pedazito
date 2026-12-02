/* =====================================================
   UN PEDACITO DE CHOCOLATE — productos.js

   ⚠️  PARA PONER TUS FOTOS:
       Guarda tus imágenes en la carpeta:
       img/productos/
       con los nombres indicados en cada producto (campo "imagen").

   ⚠️  PARA CAMBIAR PRECIOS O NOMBRES:
       Edita los valores directamente abajo.
   ===================================================== */

const PRODUCTOS = [
  {
    id: 1,
    nombre: 'Brownie Clásico',
    descripcion: 'El sabor de siempre, ¡irresistible! La receta original del chef en toda su gloria.',
    precioInd: 20,
    precioMed: 35,
    precioGra: 50,
    categoria: 'clasico',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-clasico.jpg"
    imagen: 'img/productos/brownie-clasico.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&q=80',
    alt: 'Brownie clásico de chocolate'
  },
  {
    id: 2,
    nombre: 'Brownie Chocolate',
    descripcion: 'Con más chocolate en cada bocado. Para los amantes del cacao intenso.',
    precioInd: 22,
    precioMed: 38,
    precioGra: 55,

    categoria: 'clasico',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-chocolate.jpg"
    imagen: 'img/productos/brownie-chocolate.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
    alt: 'Brownie extra chocolate con cobertura derretida'
  },
  {
    id: 3,
    nombre: 'Brownie Nuez',
    descripcion: 'El toque perfecto de sabor y textura. Nueces enteras en cada mordida.',
    precioInd: 22,
    precioMed: 38,
    precioGra: 55,
    categoria: 'clasico',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-nuez.jpg"
    imagen: 'img/productos/brownie-nuez.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80',
    alt: 'Brownie con nueces crujientes'
  },
  {
    id: 4,
    nombre: 'Brownie Oreo',
    descripcion: 'Para los amantes de las galletas. Trozos de Oreo en cada capa.',
    precioInd: 24,
    precioMed: 40,
    precioGra: 60,
    categoria: 'especial',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-oreo.jpg"
    imagen: 'img/productos/brownie-oreo.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80',
    alt: 'Brownie con galletas Oreo'
  },
  {
    id: 5,
    nombre: 'Brownie Fresa',
    descripcion: 'Un sabor fresco y diferente. La combinación de chocolate y fresa que enamora.',
    precioInd: 22,
    precioMed: 38,
    precioGra: 55,
    categoria: 'especial',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-fresa.jpg"
    imagen: 'img/productos/brownie-fresa.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1621955964441-c173e01c135b?w=600&q=80',
    alt: 'Brownie con fresa y chocolate'
  },
  {
    id: 6,
    nombre: 'Brownie Tropical',
    descripcion: 'La combinación perfecta de frutas tropicales con chocolate artesanal.',
    precioInd: 22,
    precioMed: 38,
    precioGra: 55,
    categoria: 'especial',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-tropical.jpg"
    imagen: 'img/productos/brownie-tropical.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80',
    alt: 'Brownie tropical con frutas'
  },
  {
    id: 7,
    nombre: 'Brownie Maracuyá',
    descripcion: 'Fresco y un sabor único. La acidez del maracuyá con el dulce del chocolate.',
    precioInd: 22,
    precioMed: 38,
    precioGra: 55,
    categoria: 'especial',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-maracuya.jpg"
    imagen: 'img/productos/brownie-maracuya.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    alt: 'Brownie de maracuyá'
  },
  {
    id: 8,
    nombre: 'Brownie Premium con Helado',
    descripcion: 'Brownie delicioso con una bola de helado. ¡Una experiencia única!',
    precioInd: 28,
    precioMed: 42,
    precioGra: 65,
    categoria: 'premium',
    // 👇 REEMPLAZA CON TU FOTO: guarda tu imagen como "img/productos/brownie-premium.jpg"
    imagen: 'img/productos/brownie-premium.jpg',
    imagenRespaldo: 'https://images.unsplash.com/photo-1607920592519-bab2a80efd50?w=600&q=80',
    alt: 'Brownie premium chocolate oscuro'
  }
];

/* ---- Tamaños ---- */
const TAMANIOS = {
  ind: { label: 'Individual', key: 'precioInd' },
  med: { label: 'Mediano (4)',    key: 'precioMed' },
  gra: { label: 'Grande (8)',     key: 'precioGra' }
};

/* tamaño seleccionado por producto */
const tamSeleccionado = {};

/* ---- Helpers ---- */
function precioActivo(producto, tam) {
  return producto[TAMANIOS[tam].key];
}

function badgeLabel(cat) {
  return cat === 'clasico'  ? '⭐ Clásico'
       : cat === 'especial' ? '✨ Especial'
       : '👑 Premium';
}

/* ---- Crear card HTML ---- */
function createProductCard(producto) {
  return `
    <div class="producto-card card-3d animate-on-scroll" data-id="${producto.id}">

      <!-- IMAGEN DEL PRODUCTO -->
      <div class="producto-img-wrap">
        <img
          src="${producto.imagen}"
          alt="${producto.alt}"
          class="producto-img"
          loading="lazy"
          onerror="this.src='${producto.imagenRespaldo}'"
        >
        <div class="producto-img-overlay"></div>
        <span class="producto-badge">${badgeLabel(producto.categoria)}</span>
      </div>

      <!-- INFO -->
      <div class="producto-info">
        <h3 class="producto-nombre">${producto.nombre}</h3>
        <p class="producto-descripcion">${producto.descripcion}</p>

        <!-- Selector de tamaño -->
        <div class="tamanio-selector" id="tam-${producto.id}">
          <button class="tam-btn active" data-tam="ind" onclick="selTam(this,${producto.id})">
            Individual<br><span>Bs. ${producto.precioInd}</span>
          </button>
          <button class="tam-btn" data-tam="med" onclick="selTam(this,${producto.id})">
            Mediano (4)<br><span>Bs. ${producto.precioMed}</span>
          </button>
          <button class="tam-btn" data-tam="gra" onclick="selTam(this,${producto.id})">
            Grande (8)<br><span>Bs. ${producto.precioGra}</span>
          </button>
        </div>

              <div class="producto-precio" id="precio-${producto.id}">
          Bs. ${producto.precioInd}
        </div>

        <button
          class="btn-agregar"
          onclick="agregarDesdeCard(${producto.id})"
          aria-label="Agregar ${producto.nombre} al carrito"
        >
          🛒 Agregar al carrito
        </button>
      </div>
    </div>
  `;
}

/* ---- Cambiar tamaño ---- */
window.selTam = function(btn, id) {
  const wrap = document.getElementById('tam-' + id);
  wrap.querySelectorAll('.tam-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const tam = btn.dataset.tam;
  tamSeleccionado[id] = tam;
  const prod = PRODUCTOS.find(p => p.id === id);
  if (prod) {
    document.getElementById('precio-' + id).textContent = 'Bs. ' + precioActivo(prod, tam);
  }
};

/* ---- Agregar al carrito ---- */
window.agregarDesdeCard = function(id) {
  const prod = PRODUCTOS.find(p => p.id === id);
  if (!prod) return;
  const tam  = tamSeleccionado[id] || 'ind';
  const item = {
    id:     prod.id + '_' + tam,
    nombre: prod.nombre + ' — ' + TAMANIOS[tam].label,
    precio: precioActivo(prod, tam)
  };
  if (typeof agregarAlCarrito === 'function') agregarAlCarrito(item);
};

/* ---- Renderizar productos ---- */
function renderizarProductos(filtro) {
  const grid = document.getElementById('productosGrid');
  if (!grid) return;

  const lista = filtro === 'todos'
    ? PRODUCTOS
    : PRODUCTOS.filter(p => p.categoria === filtro);

  if (!lista.length) {
    grid.innerHTML = '<p class="sin-productos">No hay productos en esta categoría.</p>';
    return;
  }

  grid.innerHTML = lista.map(createProductCard).join('');

  if (typeof window.initScrollAnimations === 'function') window.initScrollAnimations();
  setTimeout(initTiltEffect, 60);
}

/* ---- Filtros ---- */
function initFiltros() {
  document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filtro-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');
      renderizarProductos(this.dataset.filtro);
    });
  });
}

/* ---- Efecto 3D tilt ---- */
function initTiltEffect() {
  document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const r  = card.getBoundingClientRect();
      const rx = (e.clientY - r.top  - r.height / 2) / 14;
      const ry = (r.width  / 2 - (e.clientX - r.left)) / 14;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', function() {
      card.style.transition = 'transform 0.5s ease';
      card.style.transform  = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
    });
    card.addEventListener('mouseenter', function() {
      card.style.transition = 'transform 0.1s ease';
    });
  });
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', function() {
  if (!document.getElementById('productosGrid')) return;
  renderizarProductos('todos');
  initFiltros();
  setTimeout(initTiltEffect, 120);
});

/* =====================================================
   UN PEDACITO DE CHOCOLATE — main.js
   Funciones generales: navbar, animaciones, toasts
   ===================================================== */

/* ---- 1. NAVBAR ---- */

/**
 * Inicializa la barra de navegación:
 * - Resalta el link de la página actual
 * - Hamburger menu para mobile
 * - Efecto sticky/blur al scroll
 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-links a[data-page]');

  // Detectar página actual y marcar link activo
  const path = window.location.pathname;
  const href = window.location.href;

  links.forEach(link => {
    const page = link.dataset.page;
    const isActive =
      (page === 'index' && (path.endsWith('/') || path.endsWith('index.html') || href.includes('index.html'))) ||
      (page !== 'index' && (path.includes(page) || href.includes(page)));

    if (isActive) {
      link.classList.add('active');
    }
  });

  // Hamburger menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un link
    links.forEach(link => {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  // Efecto sticky con blur al scroll
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }
}

/* ---- 2. BADGE DEL CARRITO ---- */

/**
 * Actualiza el contador del ícono de carrito en el navbar.
 * Lee el localStorage y suma todas las cantidades.
 */
window.updateCartBadge = function () {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;

  try {
    const carrito = JSON.parse(localStorage.getItem('brownieCart')) || [];
    const total = carrito.reduce((sum, item) => sum + (item.cantidad || 0), 0);
    badge.textContent = total;
    badge.style.display = total > 0 ? 'inline-flex' : 'none';
  } catch (e) {
    badge.textContent = '0';
    badge.style.display = 'none';
  }
};

/* ---- 3. ANIMACIONES AL SCROLL ---- */

/**
 * Usa IntersectionObserver para animar elementos con clase .animate-on-scroll
 * cuando entran al viewport.
 */
window.initScrollAnimations = function () {
  const targets = document.querySelectorAll('.animate-on-scroll');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Animar solo una vez
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
};

/* ---- 4. EFECTO 3D EN CARDS ---- */

/**
 * Aplica rotación 3D con perspectiva a las cards .card-3d
 * según la posición del cursor.
 */
function init3DCards() {
  document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.5s ease';
    });
  });
}

/* ---- 5. TOAST NOTIFICATIONS ---- */

/**
 * Muestra una notificación tipo toast durante 3 segundos.
 * @param {string} mensaje - Texto a mostrar
 */
window.showToast = function (mensaje) {
  // Crear o reutilizar el contenedor de toasts
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = mensaje;
  container.appendChild(toast);

  // Remover con animación de salida después de 3s
  setTimeout(function () {
    toast.classList.add('saliendo');
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }, 3000);
};

/* ---- 6. EFECTO PARALLAX HERO ---- */

/**
 * Agrega un efecto parallax sutil al hero en la página de inicio.
 */
function initHeroEffects() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', function () {
    const scrolled = window.scrollY;
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
      heroContent.style.opacity = 1 - scrolled / 500;
    }
  }, { passive: true });
}

/* ---- INICIALIZACIÓN GLOBAL ---- */
document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  window.updateCartBadge();
  window.initScrollAnimations();
  init3DCards();
  initHeroEffects();
});

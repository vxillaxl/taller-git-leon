// ===== MODO OSCURO / CLARO =====
function toggleTheme() {
  const body = document.body;
  const btn = document.getElementById('theme-toggle');

  if (body.classList.contains('dark-mode')) {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    btn.textContent = '🌙 Modo Oscuro';
  } else {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    btn.textContent = '☀️ Modo Claro';
  }
}

// ===== MOSTRAR / OCULTAR MÁS INFORMACIÓN =====
function mostrarMas(id) {
  const info = document.getElementById(id);
  const btn = info.previousElementSibling; // el botón que está justo antes

  if (info.style.display === 'none' || info.style.display === '') {
    info.style.display = 'block';
    btn.textContent = '− Ver menos';
  } else {
    info.style.display = 'none';
    btn.textContent = '+ Ver más';
  }
}

// ===== ANIMACIÓN AL HACER SCROLL (aparición de cards) =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card, .ficha-item');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(card);
  });
});

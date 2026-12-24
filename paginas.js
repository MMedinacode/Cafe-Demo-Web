// Muestra un apartado a la vez según la dirección (#carta, #nosotros...). Así cada uno tiene su enlace y el botón Atrás funciona.
const apartados = [...document.querySelectorAll('.apartado')];
const titulo = document.title;
function abrir() {
  const id = location.hash.slice(1) || 'inicio';
  const este = apartados.find(a => a.id === id);
  if (!este) return; // por ejemplo #contenido, el enlace para saltar el menú
  for (const a of apartados) a.classList.toggle('activo', a === este);
  for (const a of document.querySelectorAll('nav a')) a.hash === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  document.title = id === 'inicio' ? titulo : este.querySelector('h1').textContent + ' · Café de Ejemplo';
  scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => document.startViewTransition ? document.startViewTransition(abrir).ready.catch(() => {}) : abrir());
abrir();

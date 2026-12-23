// Si el panel responde, manda su carta; si no, se usa esta.
const MENU = window.DATOS?.menu || {
  "cafe": { "label": "Café", "items": [
    { "n": "Espresso", "d": "Corto o doble", "p": 1900 },
    { "n": "Cappuccino", "d": "Con leche entera o vegetal", "p": 2900, "img": "cappuccino.jpg" },
    { "n": "Latte", "d": "Taza grande", "p": 3200, "img": "latte.jpg" },
    { "n": "Café helado", "d": "Con leche y hielo", "p": 3600, "img": "helado.jpg" }
  ] },
  "comer": { "label": "Para comer", "items": [
    { "n": "Croissant", "d": "De mantequilla, con mermelada", "p": 2400, "img": "croissant.jpg" },
    { "n": "Tostada con palta", "d": "Pan integral, palta y tomate", "p": 4900, "img": "tostada.jpg" },
    { "n": "Torta de frutilla", "d": "Por trozo", "p": 3900, "img": "torta.jpg" }
  ] }
};
const crear = (tag, clase, texto) => { const e = document.createElement(tag); e.className = clase; if (texto) e.textContent = texto; return e; };
for (const c of Object.values(MENU)) {
  const ul = crear('ul', 'productos');
  for (const i of c.items) {
    const li = crear('li', i.img ? 'menu-item' : 'menu-item sin-foto');
    if (i.img) {
      const im = crear('img', '');
      im.src = /^https?:/.test(i.img) ? i.img : 'fotos/' + i.img; im.alt = ''; im.loading = 'lazy'; im.width = im.height = 88;
      li.append(im);
    }
    const t = crear('div', ''); t.append(crear('h4', 'name', i.n)); if (i.d) t.append(crear('p', 'desc', i.d));
    li.append(t, crear('span', 'price', i.p ? '$' + i.p.toLocaleString('es-CL') : 'Consultar'));
    ul.append(li);
  }
  document.getElementById('lista').append(crear('h3', '', c.label), ul);
}

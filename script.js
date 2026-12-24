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
const foto = f => /^https?:/.test(f) ? f : 'fotos/' + f;
const precio = p => p ? '$' + p.toLocaleString('es-CL') : 'Consultar';
for (const c of Object.values(MENU)) {
  const ul = crear('ul', 'productos');
  for (const i of c.items) {
    const li = crear('li', i.img ? 'menu-item' : 'menu-item sin-foto');
    if (i.img) {
      const im = crear('img', '');
      im.src = foto(i.img); im.alt = ''; im.loading = 'lazy'; im.width = im.height = 88;
      li.append(im);
    }
    const t = crear('div', ''); t.append(crear('h3', 'name', i.n)); if (i.d) t.append(crear('p', 'desc', i.d));
    li.append(t, crear('span', 'price', precio(i.p)));
    ul.append(li);
  }
  document.getElementById('lista').append(crear('h2', '', c.label), ul);
}
// Portada: el primer producto con foto de cada categoría y luego los que sigan, hasta tres. Sale de la carta, así el precio nunca queda distinto.
const conFoto = Object.values(MENU).map(c => c.items.filter(i => i.img));
const elegidos = [...conFoto.map(l => l[0]), ...conFoto.flatMap(l => l.slice(1))].filter(Boolean).slice(0, 3);
for (const i of elegidos) {
  const li = crear('li', ''), a = crear('a', ''), im = crear('img', '');
  a.href = '#carta'; im.src = foto(i.img); im.alt = ''; im.loading = 'lazy';
  a.append(im, crear('span', 'name', i.n), crear('span', 'price', precio(i.p)));
  li.append(a);
  document.getElementById('destacados').append(li);
}
if (!elegidos.length) document.getElementById('destacados').closest('.bloque').hidden = true;

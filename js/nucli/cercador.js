/* ═══════════════════════════════════════════════════════════════════
   nucli/cercador.js — El cercador de la capçalera de la portada
   ───────────────────────────────────────────────────────────────────
   L'alumne escriu una o dues paraules (fracció, percentatge, arrel…)
   i el cercador suggereix les fitxes de la seva calculadora, encara que
   s'hagi equivocat en la lletra (accents, b/v, h, c/qu, lletres dobles,
   una lletra de més, de menys o canviada, dues lletres girades) o hagi
   escrit en castellà (porcentaje, raíz, media…).

   Dues parts:
     · Cercador.crea(fitxes, blocs) → l'índex: cada paraula (normalitzada)
       dels títols, dels títols de bloc, dels grups, dels enunciats i dels
       textos dels passos, amb un pes segons d'on surt (el títol pesa
       molt més que un pas) i un índex invers paraula → fitxes.
     · Cercador.cerca(index, text, {etapa}) → les fitxes més rellevants.
       Cada paraula escrita es compara amb TOTES les paraules de l'índex:
         1  igual (un cop normalitzada);
         .97 igual quan es pleguen les grafies que sonen igual (v=b, h
            muda, c/qu=k, ce/ci=s, z=s, lletres dobles, g+e/i=j);
         .8–.95 la paraula escrita és el principi d'una de l'índex (es
            pot cercar mentre s'escriu, i el plural o el femení no
            compten);
         ≤ .65 distància d'edició de Damerau (una lletra de més, de menys,
            canviada o dues de girades) sobre les formes plegades: una
            errada fins a 5 lletres, dues a partir de 6, cap fins a 3;
            també contra el principi de la paraula de l'índex.
       Una paraula rara (que només és en poques fitxes) val més que una
       de comuna (idf). Les fitxes que contenen totes les paraules
       escrites van primer. Les paraules en castellà es tradueixen amb
       un diccionari petit (ALIES).

   El mòdul no fa servir ni el DOM ni Models, ni coneix cap tecla ni cap
   calculadora: munta(host, index, opcions) dibuixa la caixa i els
   resultats, i les adreces i les etiquetes les dona qui el crida.
   Exporta «Cercador»: crea, cerca, munta, normalitza, plega.
   ═══════════════════════════════════════════════════════════════════ */
(function (arrel) {
'use strict';

/* ── Normalització ────────────────────────────────────────────────── */

/** Minúscules, sense accents ni dièresis (ç→c, ñ→n), l·l→ll, només lletres i xifres, paraules separades per un espai. */
function normalitza(text) {
  return String(text)
    .toLowerCase()
    .replace(/l[·.\u00b7\u22c5]l/g, 'll')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Plega les grafies que sonen igual en català i castellà (en una paraula ja normalitzada). */
function plega(p) {
  return p
    .replace(/h/g, '')
    .replace(/[vw]/g, 'b').replace(/y/g, 'i').replace(/z/g, 's')
    .replace(/qu/g, 'k')
    .replace(/gu([ei])/g, 'G$1').replace(/g([ei])/g, 'j$1').replace(/G/g, 'g')
    .replace(/c([ei])/g, 's$1').replace(/c/g, 'k')
    .replace(/ny/g, 'n')
    .replace(/(.)\1+/g, '$1');
}

/** Paraules d'un text normalitzat que valen la pena (les d'una sola lletra, no). */
const paraules = text => normalitza(text).split(' ').filter(p => p.length >= 2);

const PARAULES_BUIDES = new Set(('de del dels la les el els un una uns unes al als en es em et se si no ni ho hi li ' +
  'per pel pels amb sense que qui com quan on i o a ha han he hem heu ser sou son sera ara tot tots tota totes mes ' +
  'molt poc mateix mateixa cada seu seva seus seves nostre dels entre fins sobre sota des cal fes fer fa fan ' +
  'les lo los las del con por para una uno').split(' '));

/** Castellà o llenguatge de l'alumne → paraula de les fitxes (formes ja normalitzades). Una cadena de parells «escrit=paraula»
    (diverses paraules d'índex separades per «+»): és vocabulari i el nucli no pot portar literals amb noms de tecla (proves/comprova.js). */
const ALIES = Object.fromEntries(([
  'porcentaje=percentatge porcentajes=percentatges cent=percentatge descuento=descompte descuentos=descomptes ',
  'rebaja=descompte rebajas=descomptes aumento=augment incremento=augment raiz=arrel raices=arrels ',
  'cuadrada=quadrada fraccion=fraccio fracciones=fraccions decimales=decimals redondear=arrodonir ',
  'redondeo=arrodoniment aproximar=arrodonir aproximacio=arrodoniment combinaciones=combinacions ',
  'combinacion=combinacio combinatoria=combinatoris combinatorio=combinatoris variaciones=variacions ',
  'variacion=variacio permutaciones=permutacions permutacion=permutacio media=mitjana promedio=mitjana ',
  'grados=graus grado=graus radianes=radiants radian=radiants logaritmo=logaritme logaritmos=logaritmes ',
  'potencias=potencies ecuacion=equacio ecuaciones=equacions matriz=matriu matrices=matrius triangulo=triangle ',
  'angulo=angle angulos=angles seno=sinus+trigonometria coseno=cosinus+trigonometria ',
  'tangente=tangent+trigonometria tangent=trigonometria sinus=trigonometria cosinus=trigonometria volumen=volum ',
  'pitagoras=pitagores proporcion=proporcio proporcionalidad=proporcionalitat regla=proporcionalitat ',
  'probabilidad=probabilitat desviacion=desviacio notacion=notacio borrar=esborrar tabla=taula valores=valors ',
  'derivada=derivada derivadas=derivades integral=integral limite=limit pendiente=pendent simbolos=simbols ',
].join('')).trim().split(' ').map(par => par.split('=')).map(([k, v]) => [k, v.split('+').join(' ')]));

/** Expressions de diverses paraules que volen dir una de sola (sobre text ja normalitzat). */
const FRASES = [[/\bregla de (?:tres|3)\b/g, 'proporcionalitat'], [/\btant per cent\b/g, 'percentatge'], [/\bpor ciento\b/g, 'percentatge'],
  [/\bper cent\b/g, 'percentatge'], [/\bnumeros? combinatoris?\b/g, 'combinatoris']];

/* ── L'índex ──────────────────────────────────────────────────────── */

/** Pes d'una paraula segons d'on surt. */
const PES = {titol: 4, bloc: 2, grup: 2, enunciat: 2, pas: 1.2};

/** Treu del text d'una fitxa les marques (`[mat]`, `[[tecla]]`…) i deixa paraules: una fórmula n'aporta de pròpies (\sqrt → arrel). */
function neteja(text) {
  return String(text || '')
    .replace(/\[\[[^\]]*\]\]/g, ' ')                 // les tecles dibuixades no són paraules per cercar
    .replace(/\{\{([^}]*)\}\}/g, ' $1 ')               // els menús de la calculadora, sí (Probabilidad, Factorial…)
    .replace(/\[\/?[a-z]+\]/g, ' ')
    .replace(/\\d?frac\b/g, ' fracció ')
    .replace(/\\sqrt\b/g, ' arrel ')
    .replace(/\\binom\b/g, ' combinatori ')
    .replace(/\\(?:log|ln)\b/g, ' logaritme ')
    .replace(/\\(?:sin|cos|tan)\b/g, m => ({'\\sin': ' sinus ', '\\cos': ' cosinus ', '\\tan': ' tangent '})[m])
    .replace(/\\[a-zA-Z]+/g, ' ');                   // la resta d'ordres de TeX
}

/**
 * L'índex d'un conjunt de fitxes.
 *   fitxes: [{id, bloc, titol, grup?, enunciat?, passos?: [{text}]}]   blocs: [{id, titol}]
 * Torna {docs, vocab, n}: vocab = Map paraula → {plegada, forma, fitxes: Map doc → pes}.
 */
function crea(fitxes, blocs) {
  const titolBloc = new Map(blocs.map(b => [b.id, b.titol]));
  const docs = fitxes.map(f => ({fitxa: f, bloc: blocs.find(b => b.id === f.bloc) || null}));
  const vocab = new Map();
  const afegeix = (doc, text, pes) => {
    const net = neteja(text);
    const originals = net.replace(/l[·.\u00b7\u22c5]l/gi, 'll').split(/[^\p{L}\p{N}]+/u).filter(Boolean);   // amb accents: per mostrar «fracció»
    for (const o of originals) {
      const p = normalitza(o);
      if (p.length < 2 || PARAULES_BUIDES.has(p) || (/^\d+$/.test(p) && !(pes === PES.titol && p.length === 4))) continue;   // només l'any dels títols de la PAU, com a número
      let e = vocab.get(p);
      if (!e) vocab.set(p, e = {plegada: plega(p), forma: o.toLowerCase(), fitxes: new Map()});
      else if (/[^\x00-\x7f]/.test(o) && !/[^\x00-\x7f]/.test(e.forma)) e.forma = o.toLowerCase();   // per mostrar-la ben escrita (fracció, no fraccio)
      if ((e.fitxes.get(doc) || 0) < pes) e.fitxes.set(doc, pes);
    }
  };
  docs.forEach((d, i) => {
    const f = d.fitxa;
    afegeix(i, f.titol, PES.titol);
    afegeix(i, titolBloc.get(f.bloc), PES.bloc);
    afegeix(i, f.grup, PES.grup);
    afegeix(i, f.enunciat, PES.enunciat);
    for (const p of f.passos || []) afegeix(i, p.text, PES.pas);
  });
  return {docs, vocab, n: docs.length};
}

/* ── Coincidència aproximada ──────────────────────────────────────── */

/** Distància de Damerau (amb transposició de lletres veïnes) entre a i b; s'atura quan passa de `max`. */
function distancia(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const m = a.length, n = b.length;
  let anterior2 = null, anterior = Array.from({length: n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const fila = [i];
    let minim = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(anterior[j] + 1, fila[j - 1] + 1, anterior[j - 1] + cost);
      if (anterior2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, anterior2[j - 2] + 1);
      fila[j] = v;
      if (v < minim) minim = v;
    }
    if (minim > max) return max + 1;
    anterior2 = anterior; anterior = fila;
  }
  return anterior[n];
}

/** Qualitat (0–1) amb què la paraula escrita q (normalitzada i plegada) coincideix amb la paraula w de l'índex. 0 = no coincideix. */
function qualitat(q, qp, w, wp) {
  if (q === w) return 1;
  if (qp === wp) return 0.97;
  if (qp.length >= 3 && wp.startsWith(qp)) return 0.8 + 0.15 * (qp.length / wp.length);
  const k = qp.length <= 3 ? 0 : qp.length <= 5 ? 1 : 2;
  if (!k) return 0;
  const kLlarga = qp.length >= 8 ? 2 : 1;   // dues errades en el principi d'una paraula, només si l'escrita és llarga
  const d = distancia(qp, wp, k);
  if (d <= k && (d <= 1 || qp.length >= 6)) return 0.65 - 0.15 * (d - 1);
  if (wp.length > qp.length && qp.length >= 4) {   // la paraula escrita pot ser un principi mal escrit
    const dp = distancia(qp, wp.slice(0, qp.length), kLlarga);
    if (dp <= kLlarga) return 0.55 - 0.1 * (dp - 1);
  }
  return 0;
}

/** Quant compta una coincidència: les bones (igual o principi) per sencer; les aproximades, molt menys, perquè no passin per sobre d'una de segura. */
const valor = q => (q >= 0.8 ? q : q * q * 0.9);

const MINIM = 0.45;

/**
 * Cerca. Torna {resultats: [{fitxa, bloc, punts}], enten: [paraula…]}.
 *   enten = les paraules de l'índex que s'han cregut en lloc de les escrites, quan no hi ha coincidència exacta
 *           ni d'un principi (el «Volies dir…» de la caixa).
 *   opcions.etapa: l'etapa que l'alumne té oberta (les fitxes seves passen un 15 % davant); opcions.max: quantes en torna (8).
 */
function cerca(index, text, opcions = {}) {
  const max = opcions.max || 8;
  let escrites = paraules(FRASES.reduce((t, [re, per]) => t.replace(re, per), normalitza(text)));
  const sensePrescindibles = escrites.filter(p => !PARAULES_BUIDES.has(p));
  if (sensePrescindibles.length) escrites = sensePrescindibles;
  escrites = [...new Set(escrites)].slice(0, 6);
  if (!escrites.length) return {resultats: [], enten: []};

  const total = new Array(index.n).fill(0), trobades = new Array(index.n).fill(0);
  const enten = [];
  for (const escrita of escrites) {
    const variants = [escrita];
    const alies = ALIES[escrita] && ALIES[escrita] !== escrita ? ALIES[escrita].split(' ') : [];
    variants.push(...alies);
    const millor = new Map();   // doc → millor puntuació d'aquesta paraula
    let formaDubtosa = null, puntsDubtosa = 0, segura = false;   // la paraula de l'índex més probable si només hi ha coincidències dubtoses
    variants.forEach((v, iv) => {
      const vp = plega(v);
      for (const [w, e] of index.vocab) {
        const q = qualitat(v, vp, w, e.plegada);
        if (q < MINIM) continue;
        const idf = Math.log(1 + index.n / e.fitxes.size);
        for (const [doc, pes] of e.fitxes) {
          const s = pes * valor(q) * idf;
          if (s > (millor.get(doc) || 0)) millor.set(doc, s);
        }
        if (iv) continue;   // el «Volies dir» només parla del que l'alumne ha escrit
        if (q >= 0.8) segura = true;
        else { const m = q + 0.001 * e.fitxes.size; if (m > puntsDubtosa) { puntsDubtosa = m; formaDubtosa = e.forma; } }   // la més semblant; a igualtat, la més usada
      }
    });
    for (const [doc, s] of millor) { total[doc] += s; trobades[doc]++; }
    if (segura) continue;   // l'alumne ha escrit una paraula que hi és (o el principi d'una): res a corregir
    if (alies.length) { const e = index.vocab.get(alies[0]); if (e) enten.push(e.forma); }   // castellà → la paraula de les fitxes
    else if (formaDubtosa) enten.push(formaDubtosa);
  }
  const tots = trobades.reduce((m, t) => Math.max(m, t), 0);
  const resultats = [];
  index.docs.forEach((d, i) => {
    if (!trobades[i]) return;
    const etapaMeva = opcions.etapa && d.bloc && d.bloc.etapes && d.bloc.etapes.includes(opcions.etapa);
    resultats.push({fitxa: d.fitxa, bloc: d.bloc, trobades: trobades[i], punts: total[i] * (etapaMeva ? 1.15 : 1)});
  });
  // Primer les que tenen totes les paraules escrites (o, si cap les té totes, el màxim trobat)
  resultats.sort((a, b) => (b.trobades - a.trobades) || (b.punts - a.punts));
  return {resultats: resultats.slice(0, max), enten: [...new Set(enten)], totes: tots === escrites.length};
}

/* ── La caixa de la capçalera ─────────────────────────────────────── */

const escapa = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Dibuixa el cercador dins `host` (un element buit de la capçalera).
 *   opcions: {etapa, enllac(fitxa, bloc) → href, ruta(fitxa, bloc) → text sota el títol, ajuda: [exemples]}
 * Teclat: ↓ ↑ trien, Intro obre, Esc tanca. Fora de la caixa, es tanca.
 */
function munta(host, index, opcions) {
  host.innerHTML =
    '<label class="cerca-caixa"><span class="cerca-lupa" aria-hidden="true">'
    + '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">'
    + '<circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4.5 4.5"/></svg></span>'
    + '<input type="search" class="cerca-camp" placeholder="Cerca una activitat…" autocomplete="off" autocapitalize="off" '
    + 'spellcheck="false" enterkeyhint="search" aria-label="Cercar una activitat" role="combobox" aria-expanded="false" aria-autocomplete="list"></label>'
    + '<div class="cerca-panell" hidden></div>';
  const camp = host.querySelector('.cerca-camp'), panell = host.querySelector('.cerca-panell');
  let actiu = -1;

  const enllacos = () => [...panell.querySelectorAll('a.cerca-fitxa')];
  const marca = i => {
    const l = enllacos();
    actiu = l.length ? (i + l.length) % l.length : -1;
    l.forEach((a, j) => { a.classList.toggle('actiu', j === actiu); if (j === actiu) a.scrollIntoView({block: 'nearest'}); });
    if (actiu >= 0) camp.setAttribute('aria-activedescendant', l[actiu].id); else camp.removeAttribute('aria-activedescendant');
  };
  const tanca = () => { panell.hidden = true; camp.setAttribute('aria-expanded', 'false'); actiu = -1; };

  function dibuixa() {
    const text = camp.value.trim();
    if (!text) { tanca(); return; }
    const {resultats, enten} = cerca(index, text, {etapa: opcions.etapa});
    let html = '';
    if (!resultats.length) {
      html = '<p class="cerca-res-buit">No he trobat cap activitat. Prova amb una altra paraula'
        + (opcions.ajuda && opcions.ajuda.length ? ' (per exemple: ' + opcions.ajuda.map(escapa).join(', ') + ')' : '') + '.</p>';
    } else {
      if (enten.length) html += `<p class="cerca-enten">Potser volies dir: <strong>${enten.map(escapa).join(', ')}</strong></p>`;
      html += '<ul class="cerca-llista" role="listbox">' + resultats.map((r, i) =>
        `<li role="presentation"><a class="cerca-fitxa" role="option" id="cerca-op-${i}" style="--cat:${escapa(r.bloc ? r.bloc.color : '#64748b')}" href="${escapa(opcions.enllac(r.fitxa, r.bloc))}">`
        + `<span class="cerca-titol">${escapa(r.fitxa.titol)}</span>`
        + `<span class="cerca-ruta">${escapa(opcions.ruta(r.fitxa, r.bloc))}</span></a></li>`).join('') + '</ul>';
    }
    panell.innerHTML = html;
    panell.hidden = false;
    camp.setAttribute('aria-expanded', 'true');
    marca(resultats.length ? 0 : -1);
  }

  camp.addEventListener('input', dibuixa);
  camp.addEventListener('focus', () => { if (camp.value.trim()) dibuixa(); });
  camp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (panell.hidden) dibuixa(); else marca(actiu + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); marca(actiu - 1); }
    else if (e.key === 'Enter') { const l = enllacos(); if (l[actiu]) { e.preventDefault(); location.href = l[actiu].href; } }
    else if (e.key === 'Escape') { if (!panell.hidden) { e.preventDefault(); tanca(); } else camp.value = ''; }
  });
  panell.addEventListener('mousemove', e => {
    const a = e.target.closest && e.target.closest('a.cerca-fitxa');
    if (a) { const i = enllacos().indexOf(a); if (i !== actiu) marca(i); }
  });
  document.addEventListener('pointerdown', e => { if (!host.contains(e.target)) tanca(); });
  host.addEventListener('focusout', () => setTimeout(() => { if (!host.contains(document.activeElement)) tanca(); }, 0));
}

arrel.Cercador = Object.freeze({crea, cerca, munta, normalitza, plega, distancia});

})(globalThis);

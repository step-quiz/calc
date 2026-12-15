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
   Els resultats es mostren AGRUPATS per etapa (ESO, Batxillerat): primer, destacada, la que l'alumne té oberta;
   després l'altra (agrupa). Dins de cada grup, per rellevància.
   Exporta «Cercador»: crea, cerca, agrupa, munta, normalitza, plega.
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
  if (d <= k && (d <= 1 || Math.max(qp.length, wp.length) >= 7)) return 0.65 - 0.15 * (d - 1);   // dues errades: només si una de les dues paraules té 7 lletres o més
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
 *   opcions.max: quantes en torna (30; la caixa en ensenya menys per grup: agrupa).
 */
function cerca(index, text, opcions = {}) {
  const max = opcions.max || 30;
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
    const segures = new Map(), aproximades = new Map();   // doc → millor puntuació d'aquesta paraula (coincidència segura / aproximada)
    let formaDubtosa = null, puntsDubtosa = 0, seguraEscrita = false;   // la paraula de l'índex més probable si només hi ha coincidències dubtoses
    variants.forEach((v, iv) => {
      const vp = plega(v);
      for (const [w, e] of index.vocab) {
        const q = qualitat(v, vp, w, e.plegada);
        if (q < MINIM) continue;
        const idf = Math.log(1 + index.n / e.fitxes.size);
        const dins = q >= 0.8 ? segures : aproximades;
        for (const [doc, pes] of e.fitxes) {
          const s = pes * valor(q) * idf;
          if (s > (dins.get(doc) || 0)) dins.set(doc, s);
        }
        if (iv) continue;   // el «Volies dir» només parla del que l'alumne ha escrit
        if (q >= 0.8) seguraEscrita = true;
        else { const m = q + 0.001 * e.fitxes.size; if (m > puntsDubtosa) { puntsDubtosa = m; formaDubtosa = e.forma; } }   // la més semblant; a igualtat, la més usada
      }
    });
    // Si la paraula (o el seu àlies) surt tal qual a alguna fitxa, les coincidències aproximades són soroll: només compten si no n'hi ha cap de segura
    const millor = segures.size ? segures : aproximades;
    const segura = seguraEscrita;
    for (const [doc, s] of millor) { total[doc] += s; trobades[doc]++; }
    if (segura) continue;   // l'alumne ha escrit una paraula que hi és (o el principi d'una): res a corregir
    if (alies.length) { const e = index.vocab.get(alies[0]); if (e) enten.push(e.forma); }   // castellà → la paraula de les fitxes
    else if (formaDubtosa) enten.push(formaDubtosa);
  }
  const tots = trobades.reduce((m, t) => Math.max(m, t), 0);
  const resultats = [];
  index.docs.forEach((d, i) => {
    if (!trobades[i]) return;
    resultats.push({fitxa: d.fitxa, bloc: d.bloc, trobades: trobades[i], punts: total[i]});
  });
  // Primer les que tenen totes les paraules escrites (o, si cap les té totes, el màxim trobat)
  resultats.sort((a, b) => (b.trobades - a.trobades) || (b.punts - a.punts));
  return {resultats: resultats.slice(0, max), enten: [...new Set(enten)], totes: tots === escrites.length};
}

/* ── Agrupar per etapa ────────────────────────────────────────────── */

const MAX_ACTUAL = 6, MAX_ALTRA = 4;   // quants resultats ensenya cada grup (l'etapa de l'alumne, més)

/**
 * Reparteix els resultats (ja ordenats per rellevància) en grups per etapa.
 *   opcions: {grups: [{id, nom}] (en l'ordre en què es volen: l'etapa de l'alumne, la primera), actual: id de l'etapa de l'alumne,
 *             etapaDe(bloc) → id de l'etapa on s'obre la fitxa}
 * Torna [{id, nom, actual, items, mes}]; mes = quants resultats no caben. Els grups buits no hi surten.
 */
function agrupa(resultats, {grups, actual, etapaDe}) {
  return grups.map(g => {
    const tots = resultats.filter(r => (r.bloc ? etapaDe(r.bloc) : null) === g.id);
    const limit = g.id === actual ? MAX_ACTUAL : MAX_ALTRA;
    return {id: g.id, nom: g.nom, actual: g.id === actual, items: tots.slice(0, limit), mes: Math.max(0, tots.length - limit)};
  }).filter(g => g.items.length);
}

/* ── La caixa de la capçalera ─────────────────────────────────────── */

const escapa = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Dibuixa el cercador dins `host` (un element buit de la capçalera).
 *   opcions: {grups: [{id, nom}] (l'etapa de l'alumne, la primera), actual, etapaDe(bloc) → id d'etapa, enllac(fitxa, bloc) → href,
 *             ruta(fitxa, bloc) → text sota el títol (sense l'etapa: ja la diu el grup), ajuda: [exemples]}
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
    const {resultats, enten} = cerca(index, text);
    const grups = agrupa(resultats, opcions);
    let html = '', n = 0;
    if (!grups.length) {
      html = '<p class="cerca-res-buit">No he trobat cap activitat. Prova amb una altra paraula'
        + (opcions.ajuda && opcions.ajuda.length ? ' (per exemple: ' + opcions.ajuda.map(escapa).join(', ') + ')' : '') + '.</p>';
    } else {
      if (enten.length) html += `<p class="cerca-enten">Potser volies dir: <strong>${enten.map(escapa).join(', ')}</strong></p>`;
      html += grups.map(g => `<section class="cerca-grup ${g.actual ? 'actual' : 'altra'}" aria-label="${escapa(g.nom)}">`
        + `<h3 class="cerca-grup-titol">${escapa(g.nom)}${g.actual ? '<span class="cerca-etapa-teva">la teva etapa</span>' : ''}</h3>`
        + '<ul class="cerca-llista" role="listbox">' + g.items.map(r =>
          `<li role="presentation"><a class="cerca-fitxa" role="option" id="cerca-op-${n++}" style="--cat:${escapa(r.bloc ? r.bloc.color : '#64748b')}" href="${escapa(opcions.enllac(r.fitxa, r.bloc))}">`
          + `<span class="cerca-titol">${escapa(r.fitxa.titol)}</span>`
          + `<span class="cerca-ruta">${escapa(opcions.ruta(r.fitxa, r.bloc))}</span></a></li>`).join('') + '</ul>'
        + (g.mes ? `<p class="cerca-mes">+ ${g.mes} més: afegeix una paraula per afinar</p>` : '') + '</section>').join('');
    }
    panell.innerHTML = html;
    panell.hidden = false;
    camp.setAttribute('aria-expanded', 'true');
    marca(n ? 0 : -1);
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

arrel.Cercador = Object.freeze({crea, cerca, agrupa, munta, normalitza, plega, distancia});

})(globalThis);

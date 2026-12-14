# Què cal comprovar amb la calculadora

Les fitxes reprodueixen les pantalles de la fx-82SP CW a partir del manual en castellà
(*Guía del usuario fx-82SP CW / fx-85SP CW*) i de la guia ClassWiz de CASIO.

**La calculadora dibuixada.** La posició i el diàmetre de cada tecla, la pantalla, la creu del
cursor i la peça de les tecles de pàgina es van mesurar (31/10/2026) sobre una imatge frontal de la
fx-82SP CW Iberia, contrastada amb una foto d'una calculadora real i calibrada amb les mides
oficials de CASIO (162 × 77 mm). Totes les tecles són cercles: 9,6 % de l'amplada les de dalt,
12,2 % les de baix. Es retalla la franja de dalt del logotip, sense text.

Hi ha detalls que el manual **no dibuixa** i que s'han deduït. Si a la calculadora (o a l'emulador
de CASIO) es veuen diferents, el que s'ha de corregir és la fitxa: la majoria són a `models/fx-82sp-cw/guions.js`.

| # | Què | On és | Què s'ha posat |
|---|---|---|---|
| 1 | Pantalla de confirmació de *Reiniciar > Config y datos* | `G.reiniciar` (ara no la fa servir cap fitxa: la fitxa `reinicia` es va treure) | «Config y datos / ¿Reiniciar?» amb {Sí} {No} i Sí triat. El manual només diu «[Sí]». |
| 2 | Pantalla que surt en triar *Formato número > Normal* | fitxa `fix`, pas 5 (`G.normal`) | Una llista «Normal 1 / Normal 2», amb Normal 2 triada. |
| 3 | Ordre del CATALOG després d'*Ang/Coord/Sexag* | `G.CATALOG` | Hiperb/Trigon, Otros. |
| 4 | Ordre dins d'*Ang/Coord/Sexag* després de *Gradianes* | `G.ANG_COORD_SEXAG` | Rectang a polar, Polar a rectang, Grados Min Seg (les tres primeres, Grados, Radianes i Gradianes, surten a la guia ClassWiz). |
| 5 | Opcions del menú FORMAT quan el resultat és √2/2 | fitxa `exacte-decimal`, pas 3 | Estándar, Decimal, Notación ING, Sexagesimal (com a l'exemple de π/6 del manual). |
| 6 | En obrir una llista amb ◉ (Entrada/Salida, Unidad angular…), quina fila surt ressaltada | `G.entradaSortida`, `G.unitatAngular` | La que té el ◉. |
| 7 | Després de prémer OK en una llista amb ◉, si la pantalla s'hi queda o torna enrere | fitxes `mode-decimal`, `canvia-radians`, `fix` | S'hi queda; se surt amb AC. |
| 8 | Com s'escriu a la pantalla $\sin\frac{\pi}{6}$ amb la r de radians | `G.angCoordSexag` (ara no la fa servir cap fitxa: la fitxa `grau-puntual` es va treure a la versió 79) | La r a dalt, darrere de la fracció (com a la guia ClassWiz, p. 49). |
| 9 | Les icones de les aplicacions a la pantalla HOME | `models/fx-82sp-cw/pantalla.js` (APPS) | Només orientatives; els noms sí que són els del manual. |
| 10 | Si es veu el triangle ▲ després d'AC | diverses fitxes | Es veu si hi ha historial; no es veu després de canviar Entrada/Salida ni de reiniciar (el manual diu que s'esborra). |
| 11 | FUNCTION > {Definir f(x)}: la pantalla d'escriure f(x) | `G.definicio`, fitxa `pau-ana-24i-q1` | Una línia «f(x)=…» dins d'un requadre, com a la p. 60 del manual; sense barra d'indicadors. Després d'EXE, torna a la pantalla d'abans (el manual ho diu). |
| 12 | Menú de FUNCTION | `G.menuFuncio` | f(x), g(x), Definir f(x), Definir g(x), amb f(x) triada (p. 60). En triar f(x) s'escriu «f(». |
| 13 | Si $\frac{4}{6}\times 0.75+\frac{2}{6}\times 0.4$ dona la fracció 19/30 en mode E Mat/S Mat | fitxa `pau-pro-24i-q4` | Fracció 19/30 (decimals exactes barrejats amb fraccions). |
| 14 | Plantilla de l'arrel d'índex n (SHIFT arrel): dues caselles, i en quina es comença | `models/fx-82sp-cw/simulador.js` (`arreln`), fitxa `arrel-n` | Cursor primer a l'índex (la casella petita); `→` passa al radicand. El manual (p. 34, exemple 5√32) ho indica amb la seqüència «5 ▶ 32», però no dibuixa les pantalles. |
| 15 | Fracció escrita dins del denominador en oblidar el `→` | fitxa `frac-plantilla`, passos 5-6 | $\frac{3}{4+\frac{5}{6}}$, resultat $\frac{18}{29}$ (calculat). |
| 16 | $-2^4$ sense parèntesis | fitxa `pot-negativa`, passos 4-5 | Resultat −16: la potència té més prioritat que el signe negatiu (seqüència de prioritat del manual, p. 113; comprovat a les guies CASIO de la sèrie CW). Es comença amb AC perquè, després d'un resultat, la tecla − podria continuar amb Ans. |
| 17 | Exponent dins del denominador en no tancar la fracció | fitxa `pot-fraccio`, passos 5-7 | $\frac{2}{3^{-2}}$, resultat 18 (calculat). |
| 18 | Plantilles a mig escriure | fitxes `arrel-n`, `frac-prioritat` | Les caselles buides es dibuixen amb □ i, el cursor es dibuixa on és de debò (dins de la casella), també en acabar el pas (versió 23). |
| 19 | Decimals amb ≈ (SHIFT EXE): quantes xifres i si es veuen els zeros finals | fitxes `pau-ana-25i-q4a`, `pau-ana-25j-q1`, `pau-ana-25s-q4a`, `pau-pro-24s-q4`, `pau-pro-25j-q3` | 10 xifres significatives i sense zeros al final (Normal 2): 2.19740255, 0.5904, 0.01240694789, −200.9950249. |
| 20 | Fraccions que el text diu que sortirien amb EXE | fitxes `pau-pro-24s-q4` (pas 2), `pau-pro-25j-q3` | **Confirmat (David, 1/11/2026).** $1-0{,}8^4$ dona $\frac{369}{625}$ i $5\times(0{,}8^4-0{,}8^5)$ dona $\frac{256}{625}$. |
| 21 | Menú FORMAT quan el resultat és $\sqrt{33}$ o $\frac{3\sqrt{2}}{2}$ | fitxa `pau-geo-26j2-q4b`, passos 3 i 7 | **Confirmat (David, 1/11/2026).** El mateix que la fila 5 ({{Estándar}}, {{Decimal}}, …), amb {{Decimal}} a la segona fila. |
| 22 | $3\,\mathrm{sen}(\frac{\pi}{4})$ en radians | fitxa `pau-ana-25s-q4a`, pas 3 | **Confirmat (David, 1/11/2026).** $3\,\mathrm{sen}(\frac{\pi}{4})$ dona $\frac{3\sqrt{2}}{2}$, i $12\,\mathrm{sen}(\frac{\pi}{4})+12\cos(\frac{\pi}{4})-12$ dona $-12+12\sqrt{2}$, exactament com s'havia suposat. La fitxa continua fent servir ≈, que és el que demana la pregunta. |
| 23 | Resultat exacte d'una arrel cúbica amb $\pi$, i d'expressions amb Ans | fitxa `pau-ana-25i-q4a` | **Confirmat (David, 1/11/2026).** Amb EXE, l'arrel cúbica de $\frac{100}{3\pi}$ ja surt en decimal, 2.19740255: és l'únic cas d'aquestes fitxes en què la calculadora aproxima tota sola. La fitxa fa servir ≈ (SHIFT EXE), que dona el mateix. |
| 24 | ≈ (SHIFT EXE) just després d'un resultat amb EXE, sense tornar a escriure res | fitxa d'ESO `cb4-24-q8`, pas 4 | **Confirmat (David, 1/11/2026).** Es torna a calcular la mateixa expressió i surt en decimal: després de $\frac{19}{5}$, [SHIFT] [EXE] dona 3.8 (l'expressió es queda a la línia d'entrada). Si la calculadora no ho fa, el pas 4 ha de fer servir [FORMAT] (cal saber el menú quan el resultat és una fracció) o tornar a escriure l'expressió. |
| 25 | Entrada més llarga que la pantalla | fitxes d'ESO `cb4-24-q8` i `cb4-25-q17` | **Confirmat amb una foto de la calculadora (David, 1/11/2026).** Mentre s'escriu, la línia es desplaça i es veu el final, on és el cursor; amb el resultat, es veu el començament. Si hi ha més expressió per l'esquerra, surt ◀ a la vora esquerra de la línia; si n'hi ha per la dreta, ▶ a la dreta (totes dues alhora si el cursor és al mig): triangles plens, de l'alçada d'una xifra (versió 38: `ajusta`, a `pantalla.js`). (Versió 37: a més, l'entrada no es parteix mai en dues línies, i una entrada amb una fracció baixa una mica perquè el numerador no toqui els indicadors.) |
| 26 | Un resultat massa gran per a 10 xifres | fitxa d'ESO `eso-notacio-cientifica`, pas 3 | **Confirmat amb una foto (David, 1/11/2026).** $3\times 10^8\times 86400$ surt «2.592» a mida normal i «×10» i l'exponent «13» petits, a la dreta (v46: `pantalla.js` dibuixa així qualsevol resultat $a\times 10^{n}$). L'entrada $3\times 10^8$ es veu amb el 8 petit a dalt. La tecla ×10■ (`exp`) escriu «×10» i obre l'exponent, com la de potència (v46; a la fx-82MS encara es fa amb [[pot]]). |
| 27 | Les funcions inverses (SHIFT sen, cos, tan: Arcsen, Arccos, Arctan) a la pantalla | fitxa d'ESO `ll4-7-39` | **Confirmat (David, 1/11/2026).** La CW escriu «Arccos(» (i «Arcsen(», «Arctan(»), no «cos⁻¹(»: el simulador ho dibuixa així des de la versió 49. El resultat surt en graus amb la D a la barra. (La fx-82MS escriu «cos⁻¹».) |
| 28 | La plantilla de fracció just després d'un resultat | fitxes `frac-prioritat` 3, `pau-alg-24j-q2` 3, `pau-geo-25s-q4b` 3, `pau-geo-25s-q4b-c` 5, `pau-geo-26j2-q4b` 5, `pau-ana-25i-q4a` 3 | **Confirmat (David, 2/11/2026).** Després de 1÷2 EXE, la tecla de fracció comença un càlcul nou: surt □/□, no Ans/□. És el que fa el simulador. |
| 29 | DEL a la CW | fitxa d'ESO `eso-corregeix` | **Confirmat (David, 2/11/2026).** Esborra el que hi ha just abans del cursor (la CW sempre insereix). |
| 30 | Un resultat amb SCI | fitxa `indicadors` (bombolla «Interpretar els indicadors de pantalla»), pas 7 | Amb SCI 3, $1\div 6$ surt «1.67» a mida normal i «×10» i «−1» petits, com qualsevol notació científica (fila 26). Falta comprovar quantes xifres posa la calculadora per defecte en triar SCI. |
| 31 | Verificar amb una igualtat certa | fitxa `indicadors`, pas 8 | $\frac{1}{2}=0.5$ dona «Verdadero», amb el ✔ a la barra (com a la fitxa «Comprova una igualtat»). |
| 32 | L'app Taula: la pantalla HOME i com s'obre | fitxa `taula-bolzano` (T4), passos 1–2 | HOME mostra les apps en una graella de 3 columnes (Calcular, Estadística, Tabla / Math Box), com ja dibuixava el web; la Taula és dues vegades → i OK. Falta comprovar la posició de cada app i si en obrir-la la Taula surt buida, amb un missatge a baix si no hi ha f(x) o g(x) (el manual ho diu; el web no el dibuixa perquè no se'n sap el text). |
| 33 | La Taula: FUNCTION i TOOLS | fitxa `taula-bolzano`, passos 3–5 | Deduït del text del manual en línia: FUNCTION dona el mateix menú que a Calcular («Definir f(x)» és la tercera fila) i, després d'EXE, es torna a la taula. TOOLS obre «Tipo de tabla ►, Def f(x)/g(x) ►, Rango tabla, Editar ►, Recalcular»: l'ordre és deduït. |
| 34 | La Taula: «Rango tabla» | fitxa `taula-bolzano`, passos 5–6 | Deduït: quatre files, «Inic.: 1», «Final: 5», «Paso: 1» i «Ejecutar» (els valors per defecte, com a la fx-82SP X II). Cada valor s'escriu i EXE el desa i baixa a la fila següent; a «Ejecutar», EXE fa la taula. Falta comprovar si hi ha un títol a dalt i com s'escriu cada fila. |
| 35 | La Taula: la taula | fitxa `taula-bolzano`, passos 6–9 | Amb el tipus per defecte «f(x)/g(x)», tres columnes; sense g(x), la columna g(x) surt buida (deduït). Cada cel·la amb 6 xifres significatives i el valor sencer de la cel·la triada a baix a la dreta, com a la fx-82SP X II. Traduccions al català sense foto: Tipus de taula, Rang taula, Inici, Fi, Pas, Executar. |
| 36 | Com es veuen les variacions i el factorial | fitxa `variacions-combinacions` (T4), passos 2 i 5 | Deduït del que el CATALOG ja escriu per a la C: «8P3» (variacions $V(8,3)$ = 336) i «8!» (permutacions = 40320), a la línia d'entrada, i el resultat sense separador de milers. |

La llista de variables (tecla VARIABLE, `G.variables`) i el menú que surt en prémer OK sobre una variable (`G.menuVariable`: Guardar, Recuperar, Editar) estan fets però cap fitxa no els fa servir ara: abans de fer-los servir, cal comprovar-ne l'ordre i l'aspecte.

Els resultats numèrics (0.7071067812, 0.9998329795, −0.9880316241, 0.1666666667, 0.5735764364, 13.94757436, 27.89514873, 1.771243749) s'han calculat
i arrodonit a 10 xifres significatives, com fa la calculadora en el format Normal 2.

**Contrastat amb el manual (31/10/2026) i ja no deduït:** el menú TOOLS de Calcular (Deshacer, Simplificar ►, Verificar ON; p. 25-26); «Verificar ON»/«Verificar OFF», l'indicador ✔, que s'hi torna a la pantalla anterior i que l'historial s'esborra (p. 63-64); «Verdadero»/«Falso» alineats a la dreta de la línia del resultat (p. 65); la plantilla del logaritme (tecla `log■□`, la base, `→`, el nombre; es dibuixa $\log_{2}(16)$ i el parèntesi de tancament ja hi és; p. 51); `nCr` i `nPr` es dibuixen «10C4» i «10P4» (p. 53); el menú FUNCTION (f(x), g(x), Definir f(x), Definir g(x)), «f(x)=» / «g(x)=» i que EXE torna a la pantalla anterior (p. 60-61); les quatre primeres files del CATALOG (p. 25).

**La calculadora en català (versió 27): comprovada amb 43 fotos de la calculadora (David, 1/11/2026).** Les etiquetes de
`G.CATALA` (`models/fx-82sp-cw/guions.js`) ja són les de la pantalla: CONFIG (Config Càlcul, Config Sistema, Reiniciar, Recursos online),
Config Càlcul (Entrada/Sortida, Unitat angular, Format nombre, Result fracció, Símbol decimal, Separar dígits) i les seves
opcions (Grau sexag (D), Radian, Grau centesimal; Fixar dec, Notac Cientí, Normal; Fracció mixta, Fracció impròpia; Punt, Coma),
Reiniciar (Config i Dades, Mem. variables, Iniciar tot), CATALOG (Anàlisi func, Probabilitat, Càlcul numèric, Ang/Coord/Sexag,
Hiperbòlica/Trig, Altres opcions), Probabilitat (%, Factorial(!), Permutació(P), Combinació(C), Número aleatori, Núm enter
aleator), Ang/Coord/Sexag (Graus, Radians, Gradians, Rectang a polar, Polar a rectang, Graus Min Seg), TOOLS (Desfer,
Simplificar ►, Verificar ON), FUNCTION i HOME (Calcular, Estadística, Taula, Math Box).

Les fotos també confirmen, sigui quin sigui l'idioma: l'ordre de les 6 files del CATALOG (fila 3 de la taula) i de les 6 de
Ang/Coord/Sexag (fila 4); que a **Format nombre** les tres files porten ► i que «Normal» mostra el tipus triat a la dreta («:2»;
el web encara no el dibuixa); que en català la pantalla també escriu **sen** (al CATALOG hi ha «Arcsen»); que **PreAns** és a
CATALOG > Altres opcions; i que la confirmació de Reiniciar és «Reiniciar OK?», el nom de l'opció i les files **Sí** i
**Cancelar** (fila 1 de la taula: no és «Sí / No»).

**Segona i tercera tanda de fotos (1/11/2026, versió 28).** Confirmades en català: el menú FORMAT amb √2/2 (Estàndard, Decimal,
Notació ENG, Sexagesimal), el CATALOG amb Verificar activat (Verificar a dalt de tot), «Fals» i, literalment, «**Vardader**» (amb
la errata de la calculadora). I tres canvis d'estructura, que no depenen de l'idioma i ja són al web:
1. Amb Verificar activat, el menú TOOLS té **dues files**, «Deshacer» (triada) i «Verificar OFF»: per desactivar-lo, [TOOLS] [↓] [OK].
   Corregeix el que es creia el 31/10/2026 (una sola fila).
2. En triar «Normal» a Format nombre surten «Norm1:1.23×10⁻³» i «Norm2:0.00123» (no «Normal 1 / Normal 2»), i el menú s'obre
   amb Norm1 triada encara que hi hagi Norm2: per triar Norm2, [↓] [OK] (fitxa *Tot em surt arrodonit*). Substitueix la fila 2.
3. Els símbols de CATALOG > Verificar surten en una graella de dues columnes (= ≠ / > < / ≥ ≤): ↓ ↑ canvien de fila i → ← de columna.
El menú d'una variable (OK a la llista de variables) només porta «Desar» quan hi ha un resultat per desar; si no, «Recuperar» i
«Editar». Cap fitxa no el fa servir. En castellà, les dues últimes files del CATALOG són «Hiperb/Trigon» i «Otros» (comprovat a la calculadora, David, 1/11/2026).

**Des de la versió 24,** l'indicador ✔ de Verificar es dibuixa a la dreta, al costat de ▲, com a la imatge del manual (p. 63).

**Contrastat a la calculadora real (David, 31/10/2026) i ja no deduït:**
1. ~~Amb Verificar activat, el menú TOOLS només té una fila~~ — **corregit l'1/11/2026**: té dues files, «Deshacer» i «Verificar OFF» (vegeu més amunt).
2. Amb Verificar activat, el CATALOG porta «Verificar» com a primera fila i, darrere, les files de sempre.
3. Els símbols de CATALOG > Verificar surten en aquest ordre: =, ≠, >, <, ≥, ≤.
4. CATALOG > Probabilidad: %, Factorial(!), Permutación(P), Combinación(C), Número aleatorio, Entero aleatorio (per arribar a Combinación(C), tres cops ↓).
5. $8\div 0{,}57$ en E Mat/S Mat dona la fracció $\frac{800}{57}$.

---

# fx-82MS (2a edició): què cal comprovar amb la calculadora (versió 34)

Les fitxes de la fx-82MS surten del manual en castellà (*fx-82MS … 2.ª edición / S-V.P.A.M. Guía del
usuario*, CASIO 2018) i de les fotos de producte. El que el manual **no dibuixa** s'ha deduït; si a la
calculadora es veu diferent, el que s'ha de corregir és la fitxa o `models/fx-82ms/` (la pantalla, a
`pantalla.js`; el que escriu cada tecla, a `simulador.js`; les pantalles d'opcions, a `guions.js`).

**La calculadora dibuixada.** Mesurada (1/11/2026) sobre la foto frontal de producte de 478 × 1000 px
(el cos fa 472 × 995 px: proporció 2,108, la mateixa que la foto de 1200 px). Tecles de funció de
11,4 × 7,0 % de l'amplada; tecles de baix de 14,0 × 9,7 %; les quatre rodones de dalt, de 8 %. Com a
la CW, es retalla la franja del logotip de dalt. La creu del cursor és un oval amb quatre tecles.

| # | Què | On és | Què s'ha posat |
|---|---|---|---|
| 1 | La fila d'indicadors | `pantalla.js` (`POSICIO`) | S a l'esquerra, A al costat; D/R/G en negatiu al 65 % de l'amplada (com a la foto), FIX al 72 %, SCI al 79 % (com a la foto). ▲ (historial) encara no es dibuixa a cap fitxa. |
| 2 | La línia de dalt mentre s'escriu un càlcul nou després d'un resultat | `simulador.js` (`previ`) | A baix es continua veient el resultat d'abans fins que es prem =. Després d'AC o de canviar un mode, «0.». |
| 3 | Les pantalles de MODE | `guions.js` (`OPCIONS`) | COMP SD REG → Deg Rad Gra → Fix Sci Norm → Disp, amb els números 1, 2, 3 a la línia de baix, sota de cada nom; un altre MODE passa a la pantalla següent i, després de Disp, torna a la primera. En triar una opció, la calculadora torna a la pantalla de càlcul buida («0.»). |
| 4 | El menú de DRG▸ (SHIFT Ans) | `guions.js` (`drg`) | «D R G» a dalt i 1, 2, 3 a baix; el 2 escriu una r darrere del valor: `sin (π÷6)r`. |
| 5 | Com es veu el que s'escriu | `simulador.js` (`ESCRIU`) | «sin », «cos », «tan », «log » i «ln » porten un espai darrere (la foto: «sin 60+cos 9»); el signe negatiu (−) i la resta es veuen igual, «-»; SHIFT x³ escriu «³√»; SHIFT ^ escriu «ˣ√» (`4ˣ√16`); a b/c escriu «┘». |
| 6 | La fracció a la línia de baix | `pantalla.js` | 7 segments amb ┘ (els segments c i d): «1┘7┘12». |
| 7 | Les conversions amb SHIFT a b/c (d/c) | fitxes `frac-prioritat`, `pot-fraccio` i `eso-fraccio-decimal` | Amb un resultat decimal a la pantalla, SHIFT a b/c el passa a fracció impròpia: 1.666666667 → 5┘3, 2.25 → 9┘4, 1.75 → 7┘4. |
| 8 | Quants caràcters té la línia de dalt | `pantalla.js` (`COLUMNES`) | 12 (la foto: «sin 60+cos 9»); si n'hi ha més, es desplaça i surt una fletxa. |
| 9 | Les 10 xifres de baix | `calcul.js` | Compten el 0 de davant dels decimals (el manual: tan(−35) = −0,612800788): cos (π÷3) en graus dona 0.999832979. |
| 10 | La repetició (versió 35) | fitxa `pau-ana-24i-q1`, passos 3 i 4 | Amb un resultat a la pantalla, ◀ torna a l'expressió amb el cursor al final, i escriure **sobreescriu** el caràcter del cursor (el manual: SHIFT DEL, INS, canvia al cursor d'inserció). |
| 11 | La potència de 10 a la línia de baix | fitxa `fix`, pas 6 | Amb Norm 1, $1\div 200$ surt «5.» i, a la dreta, en petit, «×10» i «−03». |
| 12 | Com es veu nCr | fitxa `combinatoria` | «6C4». |
| 13 | El producte sense signe davant d'un parèntesi i d'una funció | fitxa `pau-ana-24i-q1` | `-2+10(1.5-1)ln 1.5` es calcula sense escriure ×. |
| 14 | DEL i el cursor | fitxa d'ESO `eso-corregeix` | Amb el cursor al final, DEL esborra l'última xifra; amb ◀ el cursor es posa a sota d'una xifra, i escriure la substitueix. Comprovar-ho a la calculadora. |
| 15 | Els símbols de la pantalla | fitxa `indicadors` (bombolla «Interpretar els indicadors de pantalla») | La A d'ALPHA a l'esquerra, al costat de la S; amb SCI 3, $1\div 6$ surt «1.67» i, a la dreta, en petit, «×10» i «−01»; els rètols d'ALPHA, en vermell. |
| 16 | Un resultat petit a fracció amb a b/c | fitxa `combinatoria`, pas 5 | 0.082304527 passa a 20┘243 amb [a b/c] (el denominador hi cap). |

---

# fx-570SP CW / fx-991SP CW: què cal comprovar amb la calculadora (versió 54)

Fa servir les pantalles de la fx-82SP CW (la part de dalt d'aquest fitxer). Només s'ha canviat el que el manual
(*fx-570SP CW / fx-991SP CW Guía del usuario*) i la foto de producte diuen que és diferent.

| # | Què | On és | Què s'ha posat |
|---|---|---|---|
| 1 | Config cálculo | `models/fx-570sp-cw/variant.js` | Vuit files (manual, p. 23-27): Entrada/Salida, Unidad angular, Formato número, Símb ingeniería, Result fracción, Result complejo, Símbolo decimal, Separar dígitos. |
| 2 | Les dues files noves, en català | `variant.js` (`catala`) | «Símb enginyeria» (com al manual en català de la fx-570SP X II) i «Result complex» (deduït). |
| 3 | Els rètols blaus de SHIFT | `variant.js` (`alt`) | PreAns sobre Ans i *i* sobre el 9 (foto). La resta, com a la fx-82SP CW. |
| 4 | Els colors del cos i de les tecles | `models/fx-570sp-cw/estil.css` | Aproximats a partir de la foto de producte. |

---

# fx-570SP X II / fx-991SP X II: què cal comprovar amb la calculadora (versions 56 i 57)

Teclat propi (dibuixat sobre la foto de producte de la fx-570SP X II Iberia, 626 × 1333 px) i la pantalla i l'editor de
la fx-82SP CW. El que hi ha a sota s'ha deduït del manual (*fx-570SP X II / fx-991SP X II Guía del usuario*) o s'ha
suposat: el manual no dibuixa les pantalles dels menús.

| # | Què | On és | Què s'ha posat |
|---|---|---|---|
| 1 | SHIFT MENU (CONFIG), primera pàgina | `models/fx-570sp-x2/variant.js` (`MENUS`) | Quatre files numerades: 1:Entrada/Salida, 2:Unidad angular, 3:Formato número, 4:Símb ingeniería, i una barra de desplaçament a la dreta (hi ha més pàgines). Sense cap fila en negatiu. |
| 2 | En triar una opció d'un menú de configuració | `variant.js` (`enTriar`) | La calculadora torna a la pantalla de càlcul, **buida**, sense prémer AC. Amb Entrada/Salida, l'historial s'esborra (el manual ho diu); amb Unidad angular i Formato número, no. |
| 3 | Entrada/Salida | `variant.js` | 1:E Mat/S Mat, 2:E Mat/S Decimal, 3:E Línea/S Línea, 4:E Línea/S Decim (els noms són del manual; la numeració, suposada). |
| 4 | Unidad angular | `variant.js` | 1:Grado sexag (D), 2:Radián, 3:Grado cent (G). |
| 5 | Formato número i Normal | fitxa `fix` | 1:Fijar decim, 2:Not cient, 3:Normal (textos de la fx-82SP CW). En triar 3, un menú 1:Normal 1, 2:Normal 2 (potser és una pregunta, «Normal 1~2?»). |
| 6 | OPTN a Calcular | `variant.js` (ara no la fa servir cap fitxa: la fitxa `grau-puntual` es va treure a la versió 79) | 1:Func hiperbólica, 2:Unidad angular, 3:Símb ingeniería; a 2, 1:° 2:r 3:g. La r s'escriu darrere de l'angle. |
| 7 | SHIFT ÷ (nCr) | fitxa `combinatoria` | Escriu «6C4», com la fx-82SP CW. |
| 8 | CALC | fitxes `definir-fx`, `barrow`, `pau-ana-24i-q1`, `pau-ana-25j-q1` | Després de CALC, a dalt «x=» amb el cursor i, a baix a la dreta, el valor que té ara x (0 al principi); en escriure el valor nou, «x=−1» i el valor d'abans desapareix; = mostra l'expressió i el resultat. Un altre CALC torna a demanar x. |
| 9 | El resultat de CALC | fitxes `barrow`, `pau-ana-25j-q1` | Surt exacte (fracció) en mode E Mat/S Mat, i S⇔D el passa a decimal. Es desa a Ans, i l'anterior queda a PreAns (ALPHA Ans): `PreAns − Ans` = F(6) − F(1). |
| 10 | MENU i Verificar | fitxa `verificar` | MENU mostra 8 aplicacions per pàgina (1:Calcular triada) amb el nom a baix; la tecla que porta la C (x⁻¹) obre Verificar (la C és la 12a aplicació). A Verificar, la barra no porta cap indicador nou; OPTN dona els signes (1:= 2:≠ 3:> 4:< 5:≥ 6:≤, en dues columnes); el resultat és «Verdadero». MENU i 1 tornen a Calcular. |
| 11 | Els textos en català | `variant.js` (`catala`) | Els de la fx-82SP CW amb el número davant (1:Entrada/Sortida, 2:Unitat angular, 3:Format nombre, 4:Símb enginyeria, 1:Graus sexag (D), 2:Radian…) i els noms de les aplicacions (Complexos, Matriu, Full de càlcul, Equació/Func…). |
| 12 | La barra d'indicadors i la pantalla de càlcul | `models/fx-82sp-cw/pantalla.js` | Les de la fx-82SP CW (√▫ i D en negatiu; l'entrada a dalt, el resultat a baix a la dreta); ALPHA posa una A, com SHIFT una S. |
| 13 | (−), x² i S⇔D | fitxes `eso-quadrat-negatiu`, `cb4-24-q8`, `exacte-decimal` | (−) escriu «−»; `(−3)²` = 9 i `−3²` = −9. S⇔D passa de 19/5 a 3.8 i de √2/2 a 0.7071067812, i una altra vegada torna a l'exacte. Amb Dec periódico activat (és el de fàbrica), potser una fracció com 2/3 surt amb període: les fitxes fan servir SHIFT = (≈) en aquests casos. |
| 14 | Els colors i les mides | `models/fx-570sp-x2/estil.css`, `tecles.js` | Mesurats i aproximats a partir de la foto: cos negre amb vora clara, quatre tecles rodones platejades, tecles negres a dalt, blanques a baix, DEL i AC blaves; SHIFT en groc daurat i ALPHA en rosa. |
| 15 | La A d'ALPHA i SCI | fitxa `indicadors` (bombolla «Interpretar els indicadors de pantalla») | Després d'ALPHA, una A en negatiu a l'esquerra de la barra (com la S); amb SCI 3, $1\div 6$ surt $1.67\times 10^{-1}$. També a la fx-82/85SP X II. |

---

# fx-82SP X II / fx-85SP X II / fx-350SP X II: què cal comprovar amb la calculadora (versió 62)

El cos i la posició de les tecles són els de la fx-570/991SP X II (el teclat està dibuixat amb aquella geometria). Font:
*fx-82SP X II / fx-85SP X II / fx-350SP X II Guía del usuario* (RJA537073-001V01) i la foto de producte de la fx-82SP
X II Iberia (500 × 500 px, poca resolució per llegir els rètols petits).

| # | Què | On és | Què s'ha posat |
|---|---|---|---|
| 1 | Els rètols petits de les tecles | `models/fx-82sp-x2/tecles.js` | ⌙ amb ALPHA «:», Simp amb SHIFT «Abs», res a sobre d'OPTN, x, ( , 7 i 8; la resta com a la fx-570/991SP X II. |
| 2 | Les mides i la posició de les tecles | `tecles.js` | Les de la fx-570/991SP X II (el mateix cos, segons la botiga). |
| 3 | MENU | fitxes `definir-fx`, `verificar` | Quatre icones en una fila (1 Calcular, 2 Estadística, 3 Tabla, 4 Verificar) i el nom a baix; el número tria l'aplicació (el manual diu cursor i =). |
| 4 | OPTN | `variant.js` (ara no la fa servir cap fitxa: la fitxa `grau-puntual` es va treure a la versió 79) | 1:F. Hiperbólicas, 2:Unidad angular (el manual: OPTN 2 (Unidad angular) 2 (r)); a 2, 1:° 2:r 3:g. |
| 5 | CONFIG i els seus menús | `variant.js` | Primera pàgina: 1:Entrada/Salida, 2:Unidad angular, 3:Formato número, 4:Result fracción (com al manual, p. 4). Formato número i Normal: com a la fx-570/991SP X II (fila 5 d'aquella secció). |
| 6 | f(x)= i g(x)= de Tabla | fitxes de Tabla | Una línia «f(x)=…» sense requadre. Amb Tabla a «f(x),g(x)» (el de fàbrica), = a f(x) demana g(x); si g(x) es deixa buida, la taula només té f(x) (manual, p. 22). |
| 7 | El rang | fitxes de Tabla | «Rango tabla», i Inic., Final, Paso amb la fila triada en negatiu; els valors per defecte, 1, 5 i 1. Després d'AC i dues vegades =, el rang recorda els valors d'abans. |
| 8 | La taula | fitxes de Tabla | 4 files visibles, amb el número de fila a l'esquerra i una columna per a x, f(x) i g(x); la cel·la triada en negatiu i, a baix a la dreta, el seu valor sencer. Les cel·les mostren com a molt 6 xifres significatives (−0.654111) i ERROR on la funció no existeix. Comprovar com s'arrodoneixen les cel·les. |
| 9 | Moure's per la taula | fitxes de Tabla | ↑ ↓ canvien de fila i ← → de columna (també cap a f(x) i g(x), que no es poden editar); AC torna a f(x). |
| 10 | Els textos en català | `variant.js` (`catala`) | Del manual en català: Rang taula, Inici, Fi, Pas; 4:Result fracció; Taula; Verdader; Fixar decimals, Not científica. Deduïts: el número davant de cada fila, 1:F Hiperbòliques. |
| 11 | Els colors | `models/fx-82sp-x2/estil.css` | Cos negre amb vora clara, totes les tecles fosques (també les de baix), DEL i AC grogues, tecles rodones i creu fosques. |

La fx-85MS i la fx-350MS (versió 63) fan servir aquesta mateixa calculadora: les fotos de producte tenen el mateix teclat
i els mateixos rètols. El dibuix és el de la fx-82MS (2a edició): les altres dues tenen el cos blau grisós, les tecles de
baix grises, DEL i AC rosades, la tecla EXP (en lloc de ×10ˣ) i, la fx-85MS, una placa solar a dalt.

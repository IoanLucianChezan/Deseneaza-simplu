/* ============================================================
   lessons.js — datele celor 24 de lecții (separate de logică)
   Fiecare pas are:
     text   – explicația scurtă
     add    – elemente SVG noi (desenate deasupra)
     under  – elemente SVG noi care stau în spatele desenului
              (ex. coada peștelui, umbra de pe jos)
   Desenul unui pas = toți pașii anteriori (gri) + pasul curent (negru).
   Ultimul pas conține umbra (clasa "sh").
   ============================================================ */
(function () {
  'use strict';

  // ---- ajutoare pentru elemente SVG (stil creion) ----
  // c: 'n' = fără umplere, 'f' = umplut cu negru
  const P = (d, c = '') => `<path class="k ${c}" d="${d}"/>`;
  const E = (cx, cy, rx, ry, c = '') => `<ellipse class="k ${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  const C = (cx, cy, r, c = '') => `<circle class="k ${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const HL = (cx, cy, r) => `<circle class="hl" cx="${cx}" cy="${cy}" r="${r}"/>`;      // luminiță în ochi
  const SP = (d) => `<path class="sh" d="${d}"/>`;                                       // umbră (formă liberă)
  const SE = (cx, cy, rx, ry) => `<ellipse class="sh" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`; // umbră oval

  const CATEGORIES = [
    { id: 'animale', label: 'Animale', icon: '🐱' },
    { id: 'obiecte', label: 'Lucruri și obiecte', icon: '✏️' },
    { id: 'natura', label: 'Natură și peisaje', icon: '🌳' }
  ];

  const MATERIALS = 'Ai nevoie de o foaie, un creion și o radieră.';

  function lesson(id, title, drawTitle, category, difficulty, duration, youtubeId, stepCount, shadow, description, steps) {
    steps = steps || window.__EXTRA_STEPS__[id];
    return {
      id, title, drawTitle, category, difficulty, duration, youtubeId,
      materials: MATERIALS, description, stepCount, shadow,
      steps: steps || [],
      // "complet" doar când există toți pașii SVG; ilustrația finală se generează din pași
      status: steps ? 'complet' : 'in-pregatire',
      illustration: steps ? 'generata-din-pasi' : null
    };
  }

  const FU = 'Foarte ușor', U = 'Ușor';

  // ======================= LECȚII COMPLETE =======================

  const pisica = [
    { text: 'Desenează un oval mare pentru corp și un oval mai lat deasupra lui, pentru cap. Apasă ușor cu creionul.',
      add: [E(200, 295, 80, 80), E(200, 160, 95, 80)] },
    { text: 'Adaugă două urechi triunghiulare pe cap.',
      add: [P('M125 111 L130 52 L175 83', 'n'), P('M275 111 L270 52 L225 83', 'n')] },
    { text: 'Desenează ochii, un năsuc mic și o gură zâmbitoare. Nu uita mustățile!',
      add: [C(165, 155, 9, 'f'), HL(168, 152, 3), C(235, 155, 9, 'f'), HL(238, 152, 3),
            P('M190 175 L210 175 L200 188 Z', 'f'),
            P('M200 188 Q200 202 184 202', 'n'), P('M200 188 Q200 202 216 202', 'n'),
            P('M135 180 L85 170', 'n'), P('M135 192 L85 195', 'n'),
            P('M265 180 L315 170', 'n'), P('M265 192 L315 195', 'n')] },
    { text: 'Desenează două lăbuțe rotunde jos și o coadă lungă, curbată.',
      add: [E(160, 367, 30, 17), E(240, 367, 30, 17)],
      under: [P('M268 345 Q365 360 352 250 Q348 222 322 232 Q330 305 265 312')] },
    { text: 'Fă o umbră mică pe jos, sub lăbuțe. Apasă ușor cu creionul, ca să nu iasă prea închisă.',
      under: [SE(200, 388, 125, 10)] }
  ];

  const pestisor = [
    { text: 'Desenează un oval mare, culcat. Acesta este corpul peștișorului.',
      add: [E(190, 200, 120, 75)] },
    { text: 'Adaugă coada în partea dreaptă, ca un triunghi cu marginea curbată.',
      under: [P('M295 200 L378 122 Q352 200 378 278 Z')] },
    { text: 'Desenează un ochi rotund, o gură mică și o linie curbă pentru branhii.',
      add: [C(120, 180, 10, 'f'), HL(123, 177, 3), P('M72 212 Q92 224 112 214', 'n'), P('M150 140 Q172 200 150 262', 'n')] },
    { text: 'Adaugă înotătoarele: una sus, una pe lateral și una jos.',
      add: [P('M190 205 Q235 232 188 262 Q172 232 190 205')],
      under: [P('M150 135 Q185 62 245 138 Z'), P('M190 270 Q215 310 240 268 Z')] },
    { text: 'Umbrește ușor partea de jos a corpului. Apasă ușor cu creionul.',
      add: [SP('M85 236 Q190 320 295 236 Q190 275 85 236 Z')] }
  ];

  const pinguin = [
    { text: 'Desenează un oval mare, în picioare. Acesta este corpul pinguinului.',
      add: [E(200, 230, 95, 130)] },
    { text: 'În interior, desenează un oval mai mic pentru burtică.',
      add: [E(200, 245, 70, 105)] },
    { text: 'Desenează două aripioare, câte una pe fiecare parte.',
      add: [P('M108 200 Q55 270 90 310 Q115 280 112 240 Z'), P('M292 200 Q345 270 310 310 Q285 280 288 240 Z')] },
    { text: 'Adaugă doi ochi rotunzi și un cioc mic, ca un triunghi.',
      add: [C(178, 170, 9, 'f'), HL(181, 167, 3), C(222, 170, 9, 'f'), HL(225, 167, 3), P('M184 190 L216 190 L200 214 Z')] },
    { text: 'Desenează două piciorușe late, jos, sub corp.',
      under: [E(150, 372, 34, 15), E(250, 372, 34, 15)] },
    { text: 'Umbrește ușor partea dreaptă a burticii și fă o umbră mică pe jos, sub piciorușe.',
      add: [SP('M235 154 A70 105 0 0 1 224 344 Q250 245 235 154 Z')],
      under: [SE(200, 388, 125, 9)] }
  ];

  const smoothie = [
    { text: 'Desenează paharul: o formă ca un trapez, mai îngustă jos, cu o margine ovală sus.',
      add: [P('M120 130 L145 340 Q148 355 162 355 L238 355 Q252 355 255 340 L280 130'), E(200, 130, 80, 14)] },
    { text: 'Fă o linie ușor ondulată în pahar. Până aici ajunge smoothie-ul.',
      add: [P('M126 178 Q163 162 200 178 Q237 194 274 178', 'n')] },
    { text: 'Adaugă un pai: un dreptunghi înclinat, care iese din pahar.',
      add: [P('M205 178 L245 55 L263 61 L224 184 Z')] },
    { text: 'Pe marginea paharului, desenează o cireașă rotundă cu o codiță.',
      add: [C(160, 120, 17), P('M160 103 Q165 78 195 66', 'n')] },
    { text: 'Desenează o linie lucioasă pe pahar și câteva bulinuțe în smoothie.',
      add: [P('M140 160 L156 300', 'n'), C(185, 225, 5, 'n'), C(215, 255, 6, 'n'), C(190, 295, 4, 'n')] },
    { text: 'Umbrește ușor partea dreaptă a paharului și fă o umbră mică sub el.',
      add: [SP('M274 178 L254 338 Q252 352 238 352 L228 352 Q244 346 246 332 L262 184 Z')],
      under: [SE(215, 362, 95, 9)] }
  ];

  const copac = [
    { text: 'Desenează trunchiul: două linii ușor curbate, mai late jos.',
      add: [P('M168 380 Q182 330 182 235 L218 235 Q218 330 232 380')] },
    { text: 'Desenează coroana: o formă rotunjită, ca un nor mare, peste capătul trunchiului.',
      add: [P('M120 235 Q55 215 85 160 Q55 100 130 95 Q150 30 215 50 Q285 25 300 95 Q360 110 325 165 Q355 225 285 235 Q200 265 120 235 Z')] },
    { text: 'Adaugă două ramuri sub coroană și câteva linii pe trunchi.',
      add: [P('M182 270 Q160 262 148 248', 'n'), P('M218 270 Q240 262 252 248', 'n'),
            P('M195 290 Q200 305 195 320', 'n'), P('M208 330 Q203 345 208 360', 'n')] },
    { text: 'Desenează câteva frunzulițe: linii mici, curbate, în coroană.',
      add: [P('M135 165 q15 -14 30 0', 'n'), P('M200 85 q15 -14 30 0', 'n'), P('M265 135 q15 -14 30 0', 'n'),
            P('M175 190 q15 -14 30 0', 'n'), P('M115 120 q15 -14 30 0', 'n')] },
    { text: 'Trage o linie pentru pământ. Umbrește ușor sub coroană și fă o umbră pe iarbă.',
      add: [P('M70 380 L330 380', 'n'), SP('M120 235 Q200 265 285 235 Q200 235 120 235 Z'), SP('M182 236 L218 236 L218 270 Q200 285 182 262 Z')],
      under: [SE(205, 386, 95, 8)] }
  ];

  const munti = [
    { text: 'Desenează un munte mare, ca un triunghi cu vârful sus.',
      add: [P('M90 340 L200 90 L310 340 Z')] },
    { text: 'Adaugă încă doi munți mai mici, unul în stânga și unul în dreapta.',
      under: [P('M10 340 L85 200 L165 340 Z'), P('M235 340 L315 210 L390 340 Z')] },
    { text: 'Pe vârful muntelui mare, desenează zăpada cu o linie în zigzag.',
      add: [P('M169.2 160 L185 178 L200 155 L215 178 L230.8 160', 'n')] },
    { text: 'Trage o linie pentru pământ și desenează două păsărele pe cer.',
      add: [P('M10 340 L390 340', 'n'), P('M270 70 q12 -14 24 0 q12 -14 24 0', 'n'), P('M320 105 q8 -10 16 0 q8 -10 16 0', 'n')] },
    { text: 'Umbrește ușor partea dreaptă a munților. Apasă ușor cu creionul.',
      add: [SP('M200 90 L222 200 L210 240 L228 340 L310 340 Z'), SP('M315 210 L390 340 L340 340 L328 262 Z')] }
  ];

  // ======================= ETAPA 2: ALTE 18 LECȚII =======================
  const f1 = n => Math.round(n * 10) / 10;
  const ROT = (s, a) => `<g transform="rotate(${a} 200 200)">${s}</g>`;   // rotește un element (creionul)
  const rad = a => a * Math.PI / 180;
  function star(cx, cy, R1, R2) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = rad(-90 + i * 36), r = i % 2 ? R2 : R1;
      d += (i ? 'L' : 'M') + f1(cx + r * Math.cos(a)) + ' ' + f1(cy + r * Math.sin(a));
    }
    return d + 'Z';
  }
  function rays(cx, cy, r1, r2, a0, a1, n) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = rad(a0 + (a1 - a0) * i / (n - 1));
      d += `M${f1(cx + r1 * Math.cos(a))} ${f1(cy + r1 * Math.sin(a))} L${f1(cx + r2 * Math.cos(a))} ${f1(cy + r2 * Math.sin(a))} `;
    }
    return d.trim();
  }
  // spini de arici: zigzag în jurul unei elipse (cx 210, cy 250, rx 140, ry 90)
  function hedgeSpikes() {
    const N = 13, pts = [];
    for (let i = 0; i <= N * 2; i++) {
      const t = rad(165 - 150 * i / (N * 2)), k = i % 2 ? 1.28 : 1;
      pts.push(f1(210 + 140 * k * Math.cos(t)) + ' ' + f1(250 - 90 * k * Math.sin(t)));
    }
    return 'M' + pts.join('L') + 'Z';
  }
  function hedgeLines() {
    let d = '';
    for (let a = 150; a >= 30; a -= 20) {
      const t = rad(a);
      d += `M${f1(210 + 140 * .72 * Math.cos(t))} ${f1(250 - 90 * .72 * Math.sin(t))} L${f1(210 + 140 * .93 * Math.cos(t))} ${f1(250 - 90 * .93 * Math.sin(t))} `;
    }
    return d.trim();
  }
  // rețea pe cornet (triunghi (130,190) (270,190) (200,380))
  const coneL = y => 130 + 70 * (y - 190) / 190, coneR = y => 270 - 70 * (y - 190) / 190;
  function coneGrid() {
    let d = '';
    [[205, 285], [235, 335]].forEach(([a, b]) => {
      d += `M${f1(coneL(a))} ${a} L${f1(coneR(b))} ${b} M${f1(coneR(a))} ${a} L${f1(coneL(b))} ${b} `;
    });
    return d.trim();
  }
  // pană care „șterge” liniile din interiorul norului (cerc mic stânga/dreapta)
  function cloudWedge(mirror) {
    const pts = [[120, 225]];
    for (let a = -64; a <= 1; a += 13) pts.push([120 + 48.5 * Math.cos(rad(a)), 225 + 48.5 * Math.sin(rad(a))]);
    return 'M' + pts.map(([x, y]) => f1(mirror ? 400 - x : x) + ' ' + f1(y)).join('L') + 'Z';
  }
  function petals() {
    let s = '';
    for (let k = 0; k < 6; k++) s += `<ellipse class="k" cx="200" cy="68" rx="20" ry="30" transform="rotate(${k * 60} 200 110)"/>`;
    return s;
  }

  const EXTRA = window.__EXTRA_STEPS__ = {
    // ---------- 04 Fluturele ----------
    4: [
      { text: 'Desenează un oval lung, în picioare. Acesta este corpul fluturelui.',
        add: [E(200, 215, 13, 75)] },
      { text: 'Adaugă cele două aripi mari de sus, câte una pe fiecare parte.',
        under: [P('M190 190 Q120 60 50 110 Q20 180 100 215 Q150 220 190 205 Z'), P('M210 190 Q280 60 350 110 Q380 180 300 215 Q250 220 210 205 Z')] },
      { text: 'Adaugă cele două aripi mici de jos.',
        under: [P('M192 225 Q120 215 85 265 Q75 325 130 330 Q180 320 192 262 Z'), P('M208 225 Q280 215 315 265 Q325 325 270 330 Q220 320 208 262 Z')] },
      { text: 'Desenează capul rotund, două antene subțiri și câteva buline pe aripi.',
        add: [C(200, 128, 15), P('M193 116 Q180 80 160 70', 'n'), P('M207 116 Q220 80 240 70', 'n'),
              C(100, 140, 16, 'n'), C(300, 140, 16, 'n'), C(120, 285, 12, 'n'), C(280, 285, 12, 'n')] },
      { text: 'Umbrește ușor partea de jos a aripilor. Apasă ușor cu creionul.',
        add: [SP('M85 265 Q75 325 130 330 Q180 320 192 262 Q140 300 85 265 Z'), SP('M315 265 Q325 325 270 330 Q220 320 208 262 Q260 300 315 265 Z')] }
    ],

    // ---------- 05 Cățelușul ----------
    5: [
      { text: 'Desenează un oval mare pentru corp și un oval mai mic deasupra, pentru cap.',
        add: [E(200, 290, 75, 78), E(200, 150, 80, 68)] },
      { text: 'Adaugă două urechi lăsate, pe lateralele capului.',
        under: [P('M135 108 Q70 100 72 190 Q75 215 112 202 Q128 182 135 150 Z'), P('M265 108 Q330 100 328 190 Q325 215 288 202 Q272 182 265 150 Z')] },
      { text: 'Desenează botul, un năsuc negru și doi ochi rotunzi.',
        add: [E(200, 178, 38, 28), E(200, 166, 14, 10, 'f'), C(167, 140, 8, 'f'), HL(169.5, 137.5, 2.6), C(233, 140, 8, 'f'), HL(235.5, 137.5, 2.6)] },
      { text: 'Fă o gură zâmbitoare și o limbă mică.',
        add: [P('M200 176 L200 190', 'n'), P('M200 190 Q186 202 174 192', 'n'), P('M200 190 Q214 202 226 192', 'n'), P('M192 198 Q200 224 208 198 Z')] },
      { text: 'Adaugă două lăbuțe rotunde jos și o coadă.',
        add: [E(165, 362, 28, 16), E(235, 362, 28, 16)],
        under: [P('M268 340 Q340 345 335 270 Q331 252 315 260 Q319 305 265 305 Z')] },
      { text: 'Umbrește ușor pe jos, sub corp.',
        under: [SE(200, 384, 125, 10)] }
    ],

    // ---------- 06 Bufnița ----------
    6: [
      { text: 'Desenează un oval mare, în picioare. Acesta este corpul bufniței.',
        add: [E(200, 240, 100, 120)] },
      { text: 'Adaugă două urechi ascuțite sus.',
        add: [P('M118 172 L105 100 L170 128', 'n'), P('M282 172 L295 100 L230 128', 'n')] },
      { text: 'Desenează doi ochi foarte mari, cu pupile negre.',
        add: [C(150, 180, 40), C(250, 180, 40), C(155, 182, 15, 'f'), HL(159, 178, 4), C(245, 182, 15, 'f'), HL(249, 178, 4)] },
      { text: 'Între ochi, desenează un cioc mic, ca un triunghi.',
        add: [P('M190 195 L210 195 L200 225 Z')] },
      { text: 'Adaugă două aripioare și două labe.',
        add: [P('M108 215 Q55 280 90 335 Q118 300 112 255 Z'), P('M292 215 Q345 280 310 335 Q282 300 288 255 Z')],
        under: [E(165, 368, 28, 12), E(235, 368, 28, 12)] },
      { text: 'Desenează pene mici pe burtică și umbrește ușor o parte a ei.',
        add: [P('M160 270 q10 10 20 0 M190 270 q10 10 20 0 M220 270 q10 10 20 0 M175 300 q10 10 20 0 M205 300 q10 10 20 0', 'n'),
              SP('M294 199 A100 120 0 0 1 226 356 Q285 280 294 199 Z')],
        under: [SE(200, 388, 120, 9)] }
    ],

    // ---------- 07 Ariciul ----------
    7: [
      { text: 'Desenează un oval mare, ca o jumătate de minge. Acesta este corpul ariciului.',
        add: [E(210, 250, 140, 90)] },
      { text: 'În stânga, adaugă un oval mai mic pentru față.',
        add: [E(90, 290, 58, 44)] },
      { text: 'Desenează un năsuc negru, un ochi și o urechiuță.',
        add: [C(38, 290, 9, 'f'), C(80, 278, 7, 'f'), HL(82, 276, 2), P('M98 248 Q108 222 126 250', 'n')] },
      { text: 'Desenează spinii: o linie în zigzag pe spatele ariciului.',
        under: [P(hedgeSpikes())] },
      { text: 'Adaugă două piciorușe și câteva liniuțe pentru spini.',
        add: [P(hedgeLines(), 'n')],
        under: [E(150, 340, 22, 12), E(260, 340, 22, 12)] },
      { text: 'Fă o umbră mică pe jos, sub corp.',
        under: [SE(205, 362, 150, 10)] }
    ],

    // ---------- 08 Elefănțelul ----------
    8: [
      { text: 'Desenează un cerc mare pentru cap.',
        add: [C(200, 130, 70)] },
      { text: 'Adaugă două urechi mari, rotunde, în spatele capului.',
        under: [C(110, 140, 52), C(290, 140, 52)] },
      { text: 'Desenează trompa lungă, în mijlocul feței.',
        add: [P('M175 168 Q165 245 185 290 Q205 310 222 290 Q215 245 225 168')] },
      { text: 'Adaugă doi ochi mici și două linii pe trompă.',
        add: [C(172, 118, 8, 'f'), HL(174.5, 115.5, 2.6), C(228, 118, 8, 'f'), HL(230.5, 115.5, 2.6),
              P('M176 205 Q200 212 224 205', 'n'), P('M174 235 Q198 242 222 235', 'n')] },
      { text: 'Desenează corpul: un oval mare sub cap.',
        under: [E(200, 290, 85, 70)] },
      { text: 'Adaugă două picioare late, jos.',
        under: [E(150, 362, 28, 14), E(250, 362, 28, 14)] },
      { text: 'Umbrește ușor urechile pe margine și fă o umbră mică pe jos, sub picioare.',
        add: [SP('M85 95 A52 52 0 0 0 85 185 Q78 140 85 95 Z'), SP('M315 95 A52 52 0 0 1 315 185 Q322 140 315 95 Z')],
        under: [SE(200, 383, 130, 9)] }
    ],

    // ---------- 10 Ciuperca ----------
    10: [
      { text: 'Desenează pălăria: o formă rotunjită, ca o cupolă.',
        add: [P('M80 230 Q80 90 200 80 Q320 90 320 230 Q200 250 80 230 Z')] },
      { text: 'Sub pălărie, desenează piciorul ciupercii.',
        under: [P('M160 238 Q155 330 135 360 Q200 385 265 360 Q245 330 240 238 Z')] },
      { text: 'Pe pălărie, desenează câteva buline de mărimi diferite.',
        add: [C(140, 160, 18, 'n'), C(210, 130, 22, 'n'), C(265, 185, 16, 'n'), C(190, 200, 10, 'n')] },
      { text: 'Desenează o față veselă pe picior: doi ochi și un zâmbet.',
        add: [C(180, 300, 6, 'f'), C(220, 300, 6, 'f'), P('M188 318 Q200 330 212 318', 'n')] },
      { text: 'Umbrește ușor sub pălărie, pe picior, și fă o umbră mică pe jos.',
        add: [SP('M158 245 Q200 270 242 245 L243 280 Q200 300 157 280 Z')],
        under: [SE(200, 382, 100, 8)] }
    ],

    // ---------- 11 Cănița ----------
    11: [
      { text: 'Desenează cana: două linii drepte, puțin înclinate, cu fundul rotunjit și o margine ovală sus.',
        add: [P('M110 150 L120 320 Q122 345 150 345 L250 345 Q278 345 280 320 L290 150'), E(200, 150, 90, 18)] },
      { text: 'Adaugă toarta pe partea dreaptă.',
        under: [P('M288 185 Q362 180 358 245 Q354 305 268 300 L271 280 Q325 280 328 245 Q330 205 288 212 Z')] },
      { text: 'Desenează un oval mai mic în interiorul marginii.',
        add: [E(200, 152, 74, 12, 'n')] },
      { text: 'Deasupra cănii, desenează trei linii ondulate: aburul.',
        add: [P('M165 120 Q150 100 165 80 Q180 60 165 40', 'n'), P('M200 120 Q185 100 200 80 Q215 60 200 40', 'n'), P('M235 120 Q220 100 235 80 Q250 60 235 40', 'n')] },
      { text: 'Desenează o inimioară pe cană.',
        add: [P('M200 280 C160 250 170 210 200 232 C230 210 240 250 200 280 Z', 'n')] },
      { text: 'Umbrește ușor în interior și pe partea dreaptă a cănii, apoi fă o umbră mică sub ea.',
        add: [SP('M126 152 Q200 176 274 152 Q200 156 126 152 Z'), SP('M285 160 L280 320 Q278 345 250 345 L235 345 Q262 335 263 318 L268 165 Z')],
        under: [SE(205, 352, 120, 9)] }
    ],

    // ---------- 12 Căsuța ----------
    12: [
      { text: 'Desenează un dreptunghi pentru pereții casei.',
        add: [P('M100 200 L300 200 L300 350 L100 350 Z')] },
      { text: 'Deasupra, desenează acoperișul: un triunghi.',
        add: [P('M80 205 L200 90 L320 205 Z')] },
      { text: 'Adaugă ușa cu clanța.',
        add: [P('M175 350 L175 270 Q175 255 190 255 L210 255 Q225 255 225 270 L225 350', 'n'), C(212, 305, 4, 'f')] },
      { text: 'Desenează două ferestre, cu câte o cruce în mijloc.',
        add: [P('M115 230 h40 v40 h-40 Z'), P('M135 230 v40 M115 250 h40', 'n'), P('M245 230 h40 v40 h-40 Z'), P('M265 230 v40 M245 250 h40', 'n')] },
      { text: 'Adaugă un horn în spatele acoperișului și doi tufișori.',
        add: [C(78, 335, 18), C(325, 335, 18)],
        under: [P('M240 135 L240 95 L275 95 L275 165 Z')] },
      { text: 'Umbrește ușor sub acoperiș și fă o umbră mică pe jos.',
        add: [SP('M100 205 L300 205 L300 225 L100 225 Z')],
        under: [SE(200, 358, 150, 8)] }
    ],

    // ---------- 13 Balonul ----------
    13: [
      { text: 'Desenează un oval mare, în picioare.',
        add: [E(200, 170, 95, 115)] },
      { text: 'Jos, adaugă un nodușor mic, ca un triunghi.',
        add: [P('M188 300 L212 300 L200 282 Z')] },
      { text: 'Desenează o sfoară ondulată.',
        add: [P('M200 300 Q170 330 200 355 Q230 380 200 395', 'n')] },
      { text: 'Fă o linie lucioasă sus și umbrește ușor partea dreaptă a balonului.',
        add: [P('M140 110 Q150 85 175 75', 'n'), SP('M247.5 70.4 A95 115 0 0 1 232.5 278 Q285 170 247.5 70.4 Z')] }
    ],

    // ---------- 14 Înghețata ----------
    14: [
      { text: 'Desenează cornetul: un triunghi cu vârful în jos.',
        add: [P('M130 190 L200 380 L270 190 Z')] },
      { text: 'Deasupra, desenează o porție rotundă de înghețată, cu marginea ondulată.',
        add: [P('M120 195 Q120 90 200 90 Q280 90 280 195 Q245 215 200 195 Q155 215 120 195 Z')] },
      { text: 'Desenează rețeaua cornetului: linii care se încrucișează.',
        add: [P(coneGrid(), 'n')] },
      { text: 'Adaugă o cireașă și câteva liniuțe pe înghețată.',
        add: [C(200, 82, 14), P('M200 68 Q210 40 235 35', 'n'), P('M155 140 l10 -6 M215 125 l10 6 M245 160 l-10 -8 M175 175 l8 8 M205 160 l-9 4', 'n')] },
      { text: 'Umbrește ușor cornetul, pe o parte și sub înghețată.',
        add: [SP('M240 215 L260.8 215 L200 380 Z'), SP('M135 205 Q200 235 265 205 L262 220 Q200 250 138 220 Z')] }
    ],

    // ---------- 15 Floarea în ghiveci ----------
    15: [
      { text: 'Desenează ghiveciul: un trapez, cu o margine lată sus.',
        add: [P('M135 270 L265 270 L245 375 L155 375 Z'), P('M125 245 L275 245 L275 272 L125 272 Z')] },
      { text: 'Din ghiveci, trage o linie curbă pentru tulpină.',
        add: [P('M200 245 Q190 190 200 140', 'n')] },
      { text: 'Sus, desenează un cerc mic: mijlocul florii.',
        add: [C(200, 110, 24)] },
      { text: 'În jurul cercului, desenează petalele rotunde.',
        under: [petals()] },
      { text: 'Adaugă două frunzulițe pe tulpină.',
        add: [P('M198 210 Q150 185 135 215 Q165 235 198 210 Z'), P('M202 185 Q250 160 268 190 Q235 210 202 185 Z')] },
      { text: 'Umbrește ușor o parte a ghiveciului și fă o umbră mică pe jos.',
        add: [SP('M243 272 L265 272 L245 375 L227 375 Z'), SP('M250 245 L275 245 L275 272 L250 272 Z')],
        under: [SE(200, 383, 100, 8)] }
    ],

    // ---------- 16 Creionul ----------
    16: [
      { text: 'Desenează un dreptunghi lung. Acesta este corpul creionului.',
        add: [ROT(P('M90 170 L300 170 L300 230 L90 230 Z'), -30)] },
      { text: 'Într-un capăt, desenează un triunghi: vârful creionului.',
        add: [ROT(P('M90 170 L25 200 L90 230 Z'), -30)] },
      { text: 'Colorează vârful cu negru și trage o linie curbă: acolo se termină lemnul.',
        add: [ROT(P('M25 200 L47 190 L47 210 Z', 'f'), -30), ROT(P('M47 190 Q53 200 47 210', 'n'), -30)] },
      { text: 'În celălalt capăt, adaugă o bandă cu linii și radiera.',
        add: [ROT(P('M300 170 L330 170 L330 230 L300 230 Z'), -30), ROT(P('M310 170 L310 230 M320 170 L320 230', 'n'), -30),
              ROT(P('M330 172 Q360 172 360 200 Q360 228 330 228 Z'), -30)] },
      { text: 'Umbrește ușor o latură a creionului și o parte din vârf.',
        add: [ROT(SP('M90 210 L300 210 L300 230 L90 230 Z'), -30), ROT(SP('M25 200 L90 230 L90 205 Z'), -30)] }
    ],

    // ---------- 19 Norul ----------
    19: [
      { text: 'Desenează un cerc mare, la mijloc.',
        add: [C(200, 175, 65)] },
      { text: 'În stânga și în dreapta, adaugă două cercuri mai mici, mai jos.',
        add: [C(120, 225, 45), C(280, 225, 45)] },
      { text: 'Trage o linie dreaptă jos și șterge liniile din interior.',
        add: [P(cloudWedge(false), 'ns'), P(cloudWedge(true), 'ns'), P('M120 270 L280 270 L280 215 L120 215 Z', 'ns'), P('M120 270 L280 270', 'n')] },
      { text: 'Umbrește ușor în partea de jos a norului.',
        add: [SP('M100 252 Q200 232 300 252 L280 270 L120 270 Z')] }
    ],

    // ---------- 20 Râul ----------
    20: [
      { text: 'Desenează râul: o formă care șerpuiește, îngustă sus și lată jos.',
        add: [P('M165 120 Q215 170 175 235 Q130 300 120 385 L290 385 Q220 300 255 240 Q300 175 205 120 Z')] },
      { text: 'Trage linia orizontului și desenează două dealuri în depărtare.',
        add: [P('M10 120 L165 120 M205 120 L390 120', 'n'), P('M20 120 Q80 70 140 120', 'n'), P('M260 120 Q330 60 380 120', 'n')] },
      { text: 'În râu, desenează câteva linii ondulate: valurile.',
        add: [P('M170 300 q10 -6 20 0 q10 6 20 0', 'n'), P('M190 345 q10 -6 20 0 q10 6 20 0', 'n'), P('M200 215 q8 -5 16 0 q8 5 16 0', 'n')] },
      { text: 'Pe maluri, desenează smocuri de iarbă.',
        add: [P('M90 340 l-6 -16 M90 340 l0 -20 M90 340 l6 -16 M115 265 l-6 -16 M115 265 l0 -20 M115 265 l6 -16 M330 340 l-6 -16 M330 340 l0 -20 M330 340 l6 -16 M300 270 l-6 -16 M300 270 l0 -20 M300 270 l6 -16', 'n')] },
      { text: 'Adaugă câteva pietre pe mal.',
        add: [E(70, 375, 24, 12), E(330, 300, 16, 9), E(345, 368, 26, 13)] },
      { text: 'Umbrește ușor malurile, de-a lungul râului.',
        add: [SP('M165 120 Q215 170 175 235 Q130 300 120 385 L100 385 Q110 300 155 235 Q195 170 165 120 Z'),
              SP('M205 120 Q300 175 255 240 Q220 300 290 385 L318 385 Q250 300 278 240 Q320 175 205 120 Z')] }
    ],

    // ---------- 21 Bradul de Crăciun ----------
    21: [
      { text: 'Desenează un triunghi mare, jos. Acesta este nivelul de jos al bradului.',
        add: [P('M200 170 L330 330 L70 330 Z')] },
      { text: 'Deasupra lui, desenează un triunghi mai mic.',
        add: [P('M200 110 L305 250 L95 250 Z')] },
      { text: 'Sus, adaugă încă un triunghi mic și o stea în vârf.',
        add: [P('M200 45 L275 160 L125 160 Z'), P(star(200, 35, 22, 9))] },
      { text: 'Sub brad desenează trunchiul. Apoi adaugă câteva globuri rotunde.',
        add: [C(195, 110, 7, 'n'), C(230, 135, 7, 'n'), C(170, 150, 7, 'n'), C(160, 228, 8, 'n'), C(240, 215, 8, 'n'), C(200, 238, 8, 'n'),
              C(130, 305, 9, 'n'), C(205, 290, 9, 'n'), C(270, 310, 9, 'n')],
        under: [P('M175 330 L175 375 L225 375 L225 330 Z')] },
      { text: 'Umbrește ușor sub crengi și fă o umbră mică pe jos.',
        add: [SP('M162.5 160 L237.5 160 L252.5 180 L147.5 180 Z'), SP('M135 250 L265 250 L281 270 L119 270 Z')],
        under: [SE(200, 383, 110, 8)] }
    ],

    // ---------- 22 Căsuța pe deal ----------
    22: [
      { text: 'Desenează dealul: o linie curbată, ca o cocoașă.',
        add: [P('M0 340 Q200 150 400 340', 'n')] },
      { text: 'Pe vârful dealului, desenează pereții casei: un dreptunghi mic.',
        add: [P('M155 195 L245 195 L245 252 L155 252 Z')] },
      { text: 'Adaugă acoperișul: un triunghi.',
        add: [P('M140 198 L200 140 L260 198 Z')] },
      { text: 'Desenează ușa și o fereastră cu cruce.',
        add: [P('M170 252 L170 222 L190 222 L190 252', 'n'), P('M205 212 h26 v24 h-26 Z'), P('M218 212 v24 M205 224 h26', 'n')] },
      { text: 'Adaugă un horn în spatele acoperișului.',
        under: [P('M225 168 L225 130 L242 130 L242 183 Z')] },
      { text: 'Desenează cărarea care coboară de la ușă pe deal.',
        add: [P('M180 252 Q165 290 205 320 Q250 350 225 385', 'n'), P('M192 252 Q190 285 230 315 Q280 345 255 385', 'n')] },
      { text: 'Umbrește ușor acoperișul și o parte a dealului.',
        add: [SP('M200 140 L260 198 L225 198 Z'), SP('M260 253.5 Q330 273.5 400 340 L400 380 Q320 310 278 280 Z')] }
    ],

    // ---------- 23 Barca pe lac ----------
    23: [
      { text: 'Desenează corpul bărcii: o formă ca un bol, lată sus și rotunjită jos.',
        add: [P('M80 230 L320 230 Q295 300 250 305 L150 305 Q105 300 80 230 Z')] },
      { text: 'Din mijlocul bărcii, trage o linie dreaptă în sus: catargul.',
        add: [P('M200 230 L200 70', 'n')] },
      { text: 'Adaugă două pânze triunghiulare, câte una de fiecare parte a catargului.',
        add: [P('M205 80 L205 215 L295 215 Z'), P('M195 100 L195 215 L125 215 Z')] },
      { text: 'Desenează un steguleț în vârf și o linie pe barcă.',
        add: [P('M200 70 L235 82 L200 94 Z', 'f'), P('M92 255 L308 255', 'n')] },
      { text: 'Desenează valurile: linii ondulate pe lac.',
        add: [P('M30 300 q15 -10 30 0 q15 10 30 0', 'n'), P('M290 300 q15 -10 30 0 q15 10 30 0', 'n'),
              P('M40 335 q15 -10 30 0 q15 10 30 0 q15 -10 30 0 q15 10 30 0', 'n'), P('M210 350 q15 -10 30 0 q15 10 30 0 q15 -10 30 0 q15 10 30 0', 'n')] },
      { text: 'Fă o umbră sub barcă, pe apă.',
        add: [SP('M300 232 L320 232 Q295 300 250 305 L238 305 Q285 295 300 232 Z')],
        under: [SE(200, 316, 135, 11)] }
    ],

    // ---------- 24 Apusul peste munți ----------
    24: [
      { text: 'Trage o linie dreaptă, orizontală. Acesta este lacul.',
        add: [P('M0 280 L400 280', 'n')] },
      { text: 'Desenează doi munți, unul lângă altul, cu vârfurile ascuțite.',
        add: [P('M20 280 L120 140 L230 280 Z'), P('M170 280 L280 170 L390 280 Z')] },
      { text: 'Între munți, desenează soarele: un cerc, pe jumătate ascuns.',
        under: [C(200, 205, 42)] },
      { text: 'În jurul soarelui, desenează raze scurte.',
        under: [P(rays(200, 205, 52, 70, -165, -15, 7), 'n')] },
      { text: 'Pe cer, adaugă doi norișori.',
        add: [P('M50 100 Q40 80 65 78 Q75 60 100 72 Q125 68 125 92 Q130 105 105 104 L55 104 Q40 104 50 100 Z'),
              P('M270 80 Q262 62 285 60 Q295 44 318 54 Q342 50 342 72 Q350 86 328 86 L280 86 Q262 86 270 80 Z')] },
      { text: 'În lac, desenează reflexia soarelui: linii scurte, tot mai mici.',
        add: [P('M170 295 L230 295', 'n'), P('M180 312 L220 312', 'n'), P('M190 329 L210 329', 'n')] },
      { text: 'Umbrește ușor partea dreaptă a munților și fă umbre ușoare în apă.',
        add: [SP('M280 170 L390 280 L328 280 L300 205 Z'), SP('M120 140 L203.6 246.4 L168 240 Z'),
              SE(95, 300, 70, 7), SE(310, 335, 80, 7)] }
    ]
  };

  // ======================= TOATE CELE 24 DE LECȚII =======================
  const LESSONS = [
    // ---- ANIMALE ----
    lesson(1, 'Pisicuța', 'Desenăm o pisicuță', 'animale', FU, 5, 'P1rAusMtzwY', 5, 'sub lăbuțe',
      'O pisicuță așezată, cu urechi ascuțite, mustăți și coadă curbată.', pisica),
    lesson(2, 'Peștișorul', 'Desenăm un peștișor', 'animale', FU, 5, 'NUz_KPIXH24', 5, 'pe partea inferioară a corpului',
      'Un peștișor cu coadă, înotătoare și un ochi rotund.', pestisor),
    lesson(3, 'Pinguinul', 'Desenăm un pinguin', 'animale', FU, 6, 'yRit0kdHeVY', 6, 'pe burtică și sub picioare',
      'Un pinguin cu burtică albă, aripioare, cioc și piciorușe late.', pinguin),
    lesson(4, 'Fluturele', 'Desenăm un fluture', 'animale', FU, 5, 'VzX-xntLpL0', 5, 'pe partea inferioară a aripilor', 'Un fluture cu aripi mari.'),
    lesson(5, 'Cățelușul', 'Desenăm un cățeluș', 'animale', U, 7, 'Qu41kvwP6_w', 6, 'sub corp', 'Un cățeluș vesel.'),
    lesson(6, 'Bufnița', 'Desenăm o bufniță', 'animale', U, 7, 'EZa17D4sUQA', 6, 'pe burtică', 'O bufniță cu ochi mari.'),
    lesson(7, 'Ariciul', 'Desenăm un arici', 'animale', U, 8, '3CPGnCu_AWc', 6, 'sub corp', 'Un arici cu spini.'),
    lesson(8, 'Elefănțelul', 'Desenăm un elefănțel', 'animale', U, 10, 'DWetuWeuSfs', 7, 'pe ureche și sub picioare', 'Un elefănțel cu trompă și urechi mari.'),

    // ---- LUCRURI ȘI OBIECTE ----
    lesson(9, 'Smoothie în pahar', 'Desenăm un smoothie în pahar', 'obiecte', FU, 6, '-k3QtQoBaPE', 6, 'pe pahar și sub el',
      'Un pahar simplu cu smoothie, pai și o cireașă.', smoothie),
    lesson(10, 'Ciuperca', 'Desenăm o ciupercă', 'obiecte', FU, 5, 'zdYFUQa_FSI', 5, 'sub pălărie', 'O ciupercă cu pălărie rotundă.'),
    lesson(11, 'Cănița', 'Desenăm o cănuță', 'obiecte', U, 6, 'TaeIIs71XjQ', 6, 'sub cană și în interior', 'O cănuță cu toartă.'),
    lesson(12, 'Căsuța', 'Desenăm o căsuță', 'obiecte', FU, 7, '90Bl5VqLZZY', 6, 'sub acoperiș', 'O căsuță cu acoperiș, ușă și ferestre.'),
    lesson(13, 'Balonul', 'Desenăm un balon', 'obiecte', FU, 4, 'oSlM-H4v8nE', 4, 'pe partea dreaptă', 'Un balon rotund cu sfoară.'),
    lesson(14, 'Înghețata', 'Desenăm o înghețată', 'obiecte', FU, 5, 'iR_1wnYjbxM', 5, 'pe cornet', 'O înghețată în cornet.'),
    lesson(15, 'Floarea în ghiveci', 'Desenăm o floare în ghiveci', 'obiecte', U, 8, 'VwlAAuo6BDE', 6, 'pe o parte a ghiveciului', 'O floare într-un ghiveci.'),
    lesson(16, 'Creionul', 'Desenăm un creion', 'obiecte', FU, 5, 'MvdIznejyNE', 5, 'pe una dintre laturile creionului', 'Un creion ascuțit.'),

    // ---- NATURĂ ȘI PEISAJE ----
    lesson(17, 'Copacul', 'Desenăm un copac', 'natura', FU, 6, 'dys-BPjhwDU', 5, 'sub coroană',
      'Un copac cu trunchi, coroană rotundă și frunzulițe.', copac),
    lesson(18, 'Munții', 'Desenăm munții', 'natura', U, 7, 'kkHij9wOe5g', 5, 'pe o parte a munților',
      'Trei munți, cu zăpadă pe vârful celui mare și păsărele pe cer.', munti),
    lesson(19, 'Norul', 'Desenăm un nor', 'natura', FU, 4, 'G4CCxbeQ6WY', 4, 'în partea inferioară a norului', 'Un singur nor, fără soare.'),
    lesson(20, 'Râul', 'Desenăm un râu', 'natura', U, 8, 'eVKySNAJ0tc', 6, 'pe maluri', 'Un râu care șerpuiește.'),
    lesson(21, 'Bradul de Crăciun', 'Desenăm un brad de Crăciun', 'natura', FU, 6, 'cgMUpfveQrk', 5, 'sub crengi', 'Un brad simplu, cu stea în vârf și câteva globuri.'),
    lesson(22, 'Căsuța pe deal', 'Desenăm o căsuță pe deal', 'natura', U, 10, '5TbyBPXZ2bA', 7, 'pe acoperiș și pe o parte a dealului', 'O căsuță pe un deal.'),
    lesson(23, 'Barca pe lac', 'Desenăm o barcă pe lac', 'natura', U, 8, 'KkQiqaMe2Jc', 6, 'sub barcă, pe apă', 'O barcă pe un lac liniștit.'),
    lesson(24, 'Apusul peste munți', 'Desenăm un apus peste munți', 'natura', U, 10, '9iquk5XtpEw', 7, 'pe munți și în apă', 'Un apus de soare peste munți.')
  ];

  // ======================= MINI-LECȚII DESPRE UMBRE =======================
  const SHADOW_STEPS = [
    { title: 'Exercițiul 1 — Cercul',
      text: 'Desenează un cerc mare, cu linii ușoare.',
      add: [C(200, 170, 90)] },
    { title: 'Exercițiul 2 — Umbra de pe cerc',
      text: 'Colorează puțin partea dreaptă, apăsând ușor cu creionul.',
      add: [SP('M230.8 85.4 A90 90 0 0 1 230.8 254.6 Q262 170 230.8 85.4 Z')] },
    { title: 'Exercițiul 3 — Umbra de sub obiect',
      text: 'Fă o umbră mică sub cerc. Acum pare că stă pe masă!',
      under: [SE(200, 270, 105, 17)] }
  ];

  window.CATEGORIES = CATEGORIES;
  window.LESSONS = LESSONS;
  window.SHADOW_STEPS = SHADOW_STEPS;
})();

/* ==========================================================
   L'ÉLYSIUM DE LA MASCARADE — scripts partagés
   ========================================================== */
(function () {
  'use strict';
  const E = window.ELYSIUM;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---- Édition : ?ed=, puis mémoire du navigateur, puis V5 ---- */
  E.ed = () => +document.documentElement.dataset.ed;
  E.choisirEdition = (ed) => {
    document.documentElement.dataset.ed = ed;
    try { localStorage.setItem('elysium.edition', ed); } catch (e) { /* mémoire indisponible */ }
    $$('[data-choix-ed]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.choixEd === +ed)));
    document.dispatchEvent(new CustomEvent('edition', { detail: +ed }));
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-choix-ed]');
    if (b) E.choisirEdition(+b.dataset.choixEd);
  });

  /* ---- Petits outils de rendu ---- */
  E.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  E.norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
  E.points = (n, max = 5) => `<span class="points" role="img" aria-label="Niveau ${n}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'p' : ''}"></i>`).join('')}</span>`;

  /* ---- Emblèmes dessinés pour le site (aucun logo officiel) ---- */
  const S = {
    lame: '<path d="M50 6 60 62H40Z"/><path d="M26 64h48v7H26zM45 71h10v18H45z"/><circle cx="50" cy="92" r="5"/>',
    poing: '<path d="M24 44c0-7 9-9 11-3v-7c0-8 12-8 12 0v-3c0-8 12-8 12 0v5c1-7 12-6 12 1v22c0 14-9 20-10 34H36C35 80 24 74 24 58Z"/><path d="M24 57c10-5 20-4 28 2" fill="none" stroke="var(--mur)" stroke-width="4"/>',
    griffe: '<path d="M22 8c2 34 8 58 22 84C24 74 14 44 22 8ZM46 4c1 34 6 60 18 88C46 70 38 40 46 4ZM70 8c0 30 4 54 13 78C67 68 61 38 70 8Z"/>',
    crane: '<path d="M50 8c-24 0-36 16-36 34 0 12 6 20 14 24v16h44V66c8-4 14-12 14-24C86 24 74 8 50 8ZM36 56a9 9 0 1 1 0-18 9 9 0 0 1 0 18Zm28 0a9 9 0 1 1 0-18 9 9 0 0 1 0 18ZM50 56l6 12H44Z" fill-rule="evenodd"/><path d="M32 85h8v9h-8zM46 85h8v9h-8zM60 85h8v9h-8z"/>',
    ombre: '<path d="M50 6a44 44 0 1 0 0 88 44 44 0 0 0 0-88Zm0 10c14 0 14 34 0 34s-14 34 0 34a34 34 0 0 1 0-68Z" fill-rule="evenodd"/>',
    miroir: '<path d="M50 6 88 28v44L50 94 12 72V28Zm-3 14L22 34l22 14Zm7 0-2 26 26-12ZM21 42v26l24-14Zm58 0L56 53l22 14ZM49 60 26 73l22 12Zm6 1v23l20-12Z" fill-rule="evenodd"/>',
    grille: '<path d="M50 6a44 44 0 1 0 0 88 44 44 0 0 0 0-88ZM24 32h52v8H24Zm-6 14h64v8H18Zm6 14h52v8H24Z" fill-rule="evenodd"/><path d="M44 10h12v80H44z"/>',
    route: '<path d="M50 5 60 40 95 50 60 60 50 95 40 60 5 50 40 40Z"/><circle cx="50" cy="50" r="7" fill="var(--mur)"/>',
    oeil: '<path d="M4 54c14-22 30-32 46-32s32 10 46 32C82 76 66 84 50 84S18 76 4 54Zm46-18a18 18 0 1 0 0 36 18 18 0 0 0 0-36Z" fill-rule="evenodd"/><circle cx="50" cy="54" r="8"/><path d="M46 4h8v12h-8zM22 10l7-3 5 11-7 3zM78 10l-7-3-5 11 7 3z"/>',
    serpent: '<path d="M66 8c-22-6-40 6-38 22 2 20 40 16 40 32 0 12-22 14-36 4l-8 12c22 16 60 10 60-16 0-28-40-24-41-34-1-8 12-10 22-5l14 1 6-8Z"/><circle cx="66" cy="16" r="2.6" fill="var(--mur)"/>',
    rose: '<path d="M50 6c10 4 14 10 14 16 12-2 20 8 18 20-2 14-16 22-32 22S20 56 18 42c-2-12 6-22 18-20 0-6 4-12 14-16Z"/><path d="M50 20c8 4 9 13 2 17s-15 0-13-8m24 1c3 13-3 23-14 24S30 46 30 38" fill="none" stroke="var(--mur)" stroke-width="3.5" stroke-linecap="round"/><path d="M47 62h6v34h-6z"/><path d="M53 84c2-12 12-16 24-14-2 11-12 16-24 14ZM47 78c-2-9-10-13-20-11 2 9 10 13 20 11Z"/>',
    sceau: '<path d="M50 4a46 46 0 1 0 0 92 46 46 0 0 0 0-92Zm0 8a38 38 0 1 1 0 76 38 38 0 0 1 0-76Z" fill-rule="evenodd"/><path d="M50 16 80 68H20Zm0 14L33 60h34Z" fill-rule="evenodd"/><path d="M46 60h8v26h-8z"/>',
    dragon: '<path d="M14 88C8 50 26 14 74 8c-8 6-10 11-9 16 10 0 18 4 22 12l-15 3c3 5 3 9 1 14l-12-7C46 44 36 62 40 88H30c-3-14-1-26 5-38-10 10-14 22-13 38Z"/><circle cx="66" cy="29" r="3" fill="var(--mur)"/>',
    sceptre: '<path d="M14 72 8 26l22 18L50 12l20 32 22-18-6 46Z"/><path d="M14 78h72v11H14z"/>',
    vide: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="34 14"/><path d="M34 34 66 66M66 34 34 66" stroke="currentColor" stroke-width="7"/>',
    aube: '<path d="M22 62a28 28 0 0 1 56 0Z"/><path d="M4 66h92v7H4zM18 79h64v6H18zM46 8h8v18h-8zM15 24l6-5 12 13-6 6zM85 24l-6-5-12 13 6 6z"/>',
  };
  E.embleme = (id) => `<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${S[id] || S.vide}</svg>`;

  /* ---- Sommaire : surligne la section visible ---- */
  const liens = $$('.sommaire a[href^="#"]');
  if (liens.length && 'IntersectionObserver' in window) {
    const carte = new Map();
    liens.forEach((a) => { const c = document.querySelector(a.getAttribute('href')); if (c) carte.set(c, a); });
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      liens.forEach((l) => l.classList.remove('ici'));
      carte.get(e.target)?.classList.add('ici');
    }), { rootMargin: '-20% 0px -70% 0px' });
    carte.forEach((_, el) => obs.observe(el));
  }

  /* ---- Filtres génériques : data-filtre, data-filtre-texte, data-filtre-puce, data-element data-tags, data-filtre-vide ---- */
  E.filtrer = (zone) => {
    const q = E.norm(zone.querySelector('[data-filtre-texte]')?.value.trim() || '');
    const tag = zone.querySelector('[data-filtre-puce][aria-pressed="true"]')?.dataset.filtrePuce || '';
    let vus = 0;
    $$('[data-element]', zone).forEach((el) => {
      const ok = (!tag || (el.dataset.tags || '').split(' ').includes(tag)) && (!q || E.norm(el.textContent).includes(q));
      el.classList.toggle('hidden', !ok);
      if (ok) vus++;
    });
    zone.querySelector('[data-filtre-vide]')?.classList.toggle('hidden', vus > 0);
  };
  $$('[data-filtre]').forEach((zone) => {
    zone.addEventListener('input', (e) => { if (e.target.matches('[data-filtre-texte]')) E.filtrer(zone); });
    zone.addEventListener('click', (e) => {
      const p = e.target.closest('[data-filtre-puce]');
      if (!p) return;
      $$('[data-filtre-puce]', zone).forEach((x) => x.setAttribute('aria-pressed', String(x === p)));
      E.filtrer(zone);
    });
  });

  /* ---- Règles de dés, partagées avec la fiche ---- */
  const d10 = () => 1 + Math.floor(Math.random() * 10);
  E.lancer = (n, soif = 0) => Array.from({ length: n }, (_, i) => ({ v: d10(), soif: i < soif }));
  // 1re, 3e et V20
  E.lireClassique = (des, diff, ed, special) => {
    // V20 : avec une spécialité, un 10 compte pour deux succès
    const ok = des.filter((d) => d.v >= diff || d.v === 10).length + (ed === 20 && special ? des.filter((d) => d.v === 10).length : 0);
    const uns = des.filter((d) => d.v === 1).length;
    const net = ok - uns;
    // 1re : il suffit qu'il reste un 1. Ensuite : aucun succès au départ.
    const critique = ed !== 1 ? ok === 0 && uns > 0 : net < 0;
    const mots = ed !== 1 ? ['marginale', 'modérée', 'complète', 'exceptionnelle', 'phénoménale'] : ['marginale', 'mitigée', 'complète', 'exceptionnelle', 'phénoménale'];
    if (critique) return { net: 0, titre: 'Échec critique', detail: `${ok} succès, ${uns} dé${uns > 1 ? 's' : ''} à 1.` };
    if (net <= 0) return { net: 0, titre: 'Échec', detail: uns ? `${ok} succès, annulé${ok > 1 ? 's' : ''} par ${uns} dé${uns > 1 ? 's' : ''} à 1.` : 'Aucun dé n\'atteint la difficulté.' };
    return { net, titre: `Réussite ${mots[Math.min(net, 5) - 1]}`, detail: `${net} succès${uns ? ` (${ok} moins ${uns} dé${uns > 1 ? 's' : ''} à 1)` : ''}.` };
  };
  // V5
  E.lireV5 = (des, diff) => {
    const ok = des.filter((d) => d.v >= 6).length;
    const dix = des.filter((d) => d.v === 10);
    const total = ok + Math.floor(dix.length / 2) * 2;
    const crit = dix.length >= 2;
    const reussi = total > 0 && total >= diff;
    const marge = total - diff;
    let titre, detail = `${total} succès pour une difficulté de ${diff}`;
    if (reussi) {
      const triomphe = crit && dix.some((d) => d.soif);
      titre = triomphe ? 'Critique sanglant' : crit ? 'Critique' : 'Réussite';
      detail += `, marge ${marge}.` + (triomphe ? ' Vous réussissez, mais la Bête s\'en mêle.' : '');
    } else {
      const bestial = des.some((d) => d.soif && d.v === 1);
      titre = bestial ? 'Échec bestial' : total === 0 ? 'Échec total' : 'Échec';
      detail += '.' + (bestial ? ' La Bête prend la main : pensez à la Compulsion.' : '');
    }
    return { net: total, titre, detail };
  };
  E.htmlDes = (des, diff, v5, cliquable) => des.map((d, i) => {
    const seuil = v5 ? 6 : diff;
    const c = `d10${d.soif ? ' soif' : ''}${d.v === 10 ? ' ok dix' : d.v >= seuil ? ' ok' : ''}${d.v === 1 ? ' un' : ''}${d.choisi ? ' choisi' : ''}`;
    const nom = `Dé${d.soif ? ' de Soif' : ''} : ${d.v}`;
    return cliquable && !d.soif
      ? `<button type="button" class="${c}" data-de="${i}" aria-pressed="${!!d.choisi}" aria-label="${nom}" style="animation-delay:${i * 25}ms">${d.v}</button>`
      : `<span class="${c}" role="img" aria-label="${nom}" style="animation-delay:${i * 25}ms">${d.v}</span>`;
  }).join('');

  /* ---- Lanceur de dés ---- */
  const boite = document.querySelector('[data-lanceur]');
  if (boite) {
    const f = (n) => boite.querySelector(`[name="${n}"]`);
    const tapis = boite.querySelector('.tapis');
    const sortie = boite.querySelector('[data-sortie]');
    const relance = boite.querySelector('[data-relance]');
    let des = [], relancable = false, spec = false;
    const val = (n, min, max) => Math.min(max, Math.max(min, parseInt(f(n).value, 10) || 0));
    const montrer = () => {
      const v5 = E.ed() === 5;
      const diff = v5 ? val('diff5', 1, 10) : val('diff', 2, 10);
      tapis.innerHTML = E.htmlDes(des, diff, v5, relancable);
      const r = v5 ? E.lireV5(des, diff) : E.lireClassique(des, diff, E.ed(), spec);
      sortie.innerHTML = `<div class="verdict">${r.titre}</div><p>${r.detail}</p>`;
      relance.hidden = !relancable;
      relance.disabled = !des.some((d) => d.choisi);
    };
    boite.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const v5 = E.ed() === 5;
      const n = val('pool', 1, 30);
      des = E.lancer(n, v5 ? Math.min(n, val('soif', 0, 5)) : 0);
      spec = [3, 20].includes(E.ed()) && f('spec').checked;
      // Spécialité (3e édition) : chaque 10 offre un dé de plus
      if (spec && E.ed() === 3) for (let i = 0; i < des.length && des.length < 60; i++) if (des[i].v === 10) des.push(...E.lancer(1));
      relancable = v5;
      montrer();
    });
    tapis.addEventListener('click', (e) => {
      const b = e.target.closest('[data-de]');
      if (!b) return;
      const d = des[+b.dataset.de];
      if (!d.choisi && des.filter((x) => x.choisi).length >= 3) return;
      d.choisi = !d.choisi;
      b.classList.toggle('choisi', d.choisi);
      b.setAttribute('aria-pressed', String(d.choisi));
      relance.disabled = !des.some((x) => x.choisi);
    });
    relance.addEventListener('click', () => {
      des = des.map((d) => (d.choisi ? E.lancer(1)[0] : d));
      relancable = false;
      montrer();
    });
    boite.querySelector('[data-exaltation]').addEventListener('click', () => {
      des = E.lancer(1, 1); relancable = false; relance.hidden = true;
      tapis.innerHTML = E.htmlDes(des, 6, true, false);
      sortie.innerHTML = des[0].v >= 6
        ? '<div class="verdict">La Soif ne bouge pas</div><p>6 ou plus : votre sang suffit.</p>'
        : '<div class="verdict">La Soif monte d\'un cran</div><p>5 ou moins : ajoutez 1 à votre Soif.</p>';
    });
    document.addEventListener('edition', () => { des = []; tapis.innerHTML = '<p>Choisissez vos dés, puis lancez.</p>'; sortie.innerHTML = ''; relance.hidden = true; });
  }

  /* ---- Page des clans ---- */
  const zc = document.querySelector('[data-clans]');
  const rendreClans = () => {
    const ed = E.ed();
    zc.innerHTML = E.clansDe(ed).map((c) => {
      const camp = ed === 5 ? c.camp5 : c.camp;
      const disc = c.d[ed] ? c.d[ed].map((d) => `<a class="lien-disc" href="disciplines.html#${d}">${E.disc[d].nom[ed]}</a>`).join(', ') : (c.id === 'sangclair' ? "aucune ; l'alchimie du sang clair s'apprend à part" : 'libres');
      return `<article class="clan" id="${c.id}" data-element data-tags="${camp}">
        <div class="embleme">${E.embleme(c.signe)}</div>
        <div class="dedans"><h2>${c.nom[ed]}</h2><p class="sous">${c.surnom[ed]} · ${E.camps[camp]}</p>
          <p>${c.pitch}</p><p>${c.jeu}</p>${c.note && ed !== 5 ? `<p class="note">${c.note}</p>` : ''}
          <dl><dt>Disciplines</dt><dd>${disc}</dd><dt>${ed === 5 ? 'Fléau' : 'Faiblesse'}</dt><dd>${c.f[ed]}</dd>${ed === 5 ? `<dt>Compulsion</dt><dd>${c.c}</dd>` : ''}</dl>
          <p class="actions"><a class="btn sec" href="createur.html#clan-${c.id}">Créer un personnage de ce clan</a></p></div></article>`;
    }).join('');
    const presents = new Set(E.clansDe(ed).map((c) => (ed === 5 ? c.camp5 : c.camp)));
    $$('[data-filtre-puce]').forEach((p) => { p.hidden = !!p.dataset.filtrePuce && !presents.has(p.dataset.filtrePuce); if (p.hidden && p.getAttribute('aria-pressed') === 'true') { p.setAttribute('aria-pressed', 'false'); document.querySelector('[data-filtre-puce=""]').setAttribute('aria-pressed', 'true'); } });
    E.filtrer(zc.closest('[data-filtre]'));
  };

  /* ---- Page des disciplines ---- */
  const zd = document.querySelector('[data-disciplines]');
  const rendreDisciplines = () => {
    const ed = E.ed();
    zd.innerHTML = E.disciplines.filter((d) => d.nom[ed]).map((d) => {
      const clans = E.clansDe(ed).filter((c) => c.d[ed]?.includes(d.id)).map((c) => `<a href="clans.html#${c.id}">${c.nom[ed]}</a>`).join(', ');
      const p = ed === 5
        ? d.p[5].map(([n, nom, txt, am]) => `<div class="pouvoir">${E.points(n)}<div><h4>${nom}${am ? ` <span class="jet">avec ${am}</span>` : ''}</h4>${txt}</div></div>`)
        : d.p[ed].map(([nom, jet, txt], i) => `<div class="pouvoir">${E.points(d.p[ed].length === 1 ? 5 : i + 1)}<div><h4>${nom}</h4><span class="jet">${jet}</span><br>${txt}</div></div>`);
      return `<article class="discipline" id="${d.id}" data-element><h2>${d.nom[ed]}</h2><p>${d.resume}</p>${clans ? `<p class="de">Clans : ${clans}</p>` : ''}${p.join('')}</article>`;
    }).join('');
    E.filtrer(zd.closest('[data-filtre]'));
  };
  const rendre = () => { if (zc) rendreClans(); if (zd) rendreDisciplines(); };
  document.addEventListener('edition', rendre);

  /* ---- Tirages du conteur ---- */
  $$('[data-tirage]').forEach((b) => {
    const listes = JSON.parse(b.querySelector('script').textContent);
    const zone = b.querySelector('[data-resultat]');
    const tirer = () => { zone.innerHTML = Object.entries(listes).map(([k, l]) => `<dt>${k}</dt><dd>${E.esc(l[Math.floor(Math.random() * l.length)])}</dd>`).join(''); };
    b.querySelector('button').addEventListener('click', tirer);
    tirer();
  });

  E.choisirEdition(E.ed() || 5);
  // Les fiches sont écrites par script : on rejoint l'ancre une fois la page prête
  if ((zc || zd) && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();

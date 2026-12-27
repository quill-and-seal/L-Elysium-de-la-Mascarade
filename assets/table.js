/* ==========================================================
   L'ÉLYSIUM DE LA MASCARADE : générations, livres et codes de table
   Un code de table contient lui-même les choix du MJ (édition, livres,
   clans, génération la plus basse). Rien n'est envoyé sur un serveur.
   ========================================================== */
(function () {
  'use strict';
  const E = window.ELYSIUM;

  /* ------------------------------------------------ Générations
     1re, 3e et V20 : [trait maximal, réserve de sang, points par tour]
     V5 : [Puissance du sang minimale, maximale] */
  const anciennes = (septieme) => ({ 4: [9, 50, 10], 5: [8, 40, 8], 6: [7, 30, 6], 7: [6, 20, septieme], 8: [5, 15, 3], 9: [5, 14, 2], 10: [5, 13, 1], 11: [5, 12, 1], 12: [5, 11, 1], 13: [5, 10, 1] });
  E.generations = {
    1: anciennes(5), 3: anciennes(4), 20: anciennes(4),
    5: { 4: [5, 10], 5: [4, 9], 6: [3, 8], 7: [3, 7], 8: [2, 6], 9: [2, 5], 10: [1, 4], 11: [1, 4], 12: [1, 3], 13: [1, 3], 14: [0, 0] },
  };
  // Générations que le créateur n'atteint pas seul : le Conteur doit les accorder
  E.generationsAccordees = { 1: [7, 6, 5, 4], 3: [7, 6, 5, 4], 20: [7, 6, 5, 4], 5: [9, 8, 7, 6, 5, 4] };
  // Ce que le MJ peut choisir comme génération la plus basse, et la valeur proposée d'abord
  E.generationsPermises = {
    1: [13, 12, 11, 10, 9, 8, 7, 6, 5, 4], 3: [13, 12, 11, 10, 9, 8, 7, 6, 5, 4], 20: [13, 12, 11, 10, 9, 8, 7, 6, 5, 4], 5: [12, 10, 9, 8, 7, 6, 5, 4],
  };
  E.generationCourante = { 1: 8, 3: 8, 20: 8, 5: 10 };

  /* ------------------------------------------------ Livres et codes
     L'ordre de ces deux listes fait partie du code : ajouter à la fin, ne rien déplacer. */
  E.livres = {
    1: [
      { nom: 'Livre de base', clans: ['brujah', 'gangrel', 'malkavien', 'nosferatu', 'toreador', 'tremere', 'ventrue', 'caitiff'] },
      { nom: 'Guide des Joueurs', clans: ['assamite', 'giovanni', 'ravnos', 'seth'] }],
    3: [
      { nom: 'Livre de base', clans: ['assamite', 'brujah', 'gangrel', 'giovanni', 'lasombra', 'malkavien', 'nosferatu', 'ravnos', 'seth', 'toreador', 'tremere', 'tzimisce', 'ventrue', 'caitiff'] }],
    5: [
      { nom: 'Livre de base', clans: ['brujah', 'gangrel', 'malkavien', 'nosferatu', 'toreador', 'tremere', 'ventrue', 'caitiff', 'sangclair'] },
      { nom: 'Camarilla', clans: ['assamite'] },
      { nom: 'Anarch', clans: ['seth'] },
      { nom: 'Chicago by Night', clans: ['lasombra'] },
      { nom: 'Cultes des Dieux du Sang', clans: ['giovanni'] },
      { nom: 'Compagnon', clans: ['ravnos', 'salubrien', 'tzimisce'] },
      { nom: 'Le Guide du joueur', clans: ['assamite', 'giovanni', 'lasombra', 'ravnos', 'seth', 'salubrien', 'tzimisce'] }],
  };
  E.livres[20] = E.livres[3];
  const ORDRE = ['assamite', 'brujah', 'gangrel', 'giovanni', 'lasombra', 'malkavien', 'nosferatu', 'ravnos', 'salubrien', 'seth', 'toreador', 'tremere', 'tzimisce', 'ventrue', 'caitiff', 'sangclair'];

  /* Huit signes : 35 bits (version 2, édition 2, génération 4, livres 8, clans 19), puis un signe de contrôle.
     Avec une année ou un lieu, quatre signes de plus avant le contrôle (lieu 8 bits, année 12), donc douze.
     L'alphabet évite I, L, O et U, faciles à confondre quand on dicte le code. */
  const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', VERSION = 1, EDS = [1, 3, 5, 20], AFFICHEES = [1, 3, 20, 5];
  const bits = (n, taille) => n.toString(2).padStart(taille, '0');
  const drapeaux = (liste, taille) => Array.from({ length: taille }, (_, i) => (liste[i] ? '1' : '0')).join('');
  const controle = (l) => l.reduce((s, n, i) => s + n * (2 * i + 1), 7) % 32;

  // Année de campagne : un entier de 1 à 2999, sinon 0
  const grouper = (s) => s.match(/.{4}/g).join('-');

  // Clans que ces livres apportent, dans l'édition donnée
  E.clansDesLivres = (ed, livres) => E.clansDe(ed).map((c) => c.id).filter((id) => livres.some((i) => E.livres[ed][i]?.clans.includes(id)));

  E.coderTable = ({ ed, livres, clans, gen, annee = 0, lieu = 0 }) => {
    const b = bits(VERSION, 2) + bits(EDS.indexOf(ed), 2) + bits(gen, 4) + drapeaux(Array.from({ length: 8 }, (_, i) => livres.includes(i)), 8) + drapeaux(ORDRE.map((id) => clans.includes(id)), 19) + (annee || lieu ? bits(lieu, 8) + bits(annee, 12) : '');
    const l = b.match(/.{5}/g).map((x) => parseInt(x, 2));
    return grouper([...l, controle(l)].map((n) => ALPHABET[n]).join(''));
  };

  E.lireTable = (texte) => {
    const s = String(texte ?? '').toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-Z]/g, '');
    const l = [...s].map((c) => ALPHABET.indexOf(c));
    if (![8, 12].includes(l.length) || l.includes(-1) || controle(l.slice(0, -1)) !== l[l.length - 1]) return null;
    const b = l.slice(0, -1).map((n) => bits(n, 5)).join('');
    const ed = EDS[parseInt(b.slice(2, 4), 2)];
    if (parseInt(b.slice(0, 2), 2) !== VERSION || !ed) return null;
    const gen = parseInt(b.slice(4, 8), 2);
    const lieu = parseInt(b.slice(35, 43) || '0', 2), annee = parseInt(b.slice(43) || '0', 2);
    if (annee > 2999) return null;
    const livres = [...b.slice(8, 16)].flatMap((x, i) => (x === '1' && E.livres[ed][i] ? [i] : []));
    const ouverts = E.clansDesLivres(ed, livres);
    const clans = ORDRE.filter((id, i) => b[16 + i] === '1' && ouverts.includes(id));
    if (!clans.length || !E.generationsPermises[ed].includes(gen)) return null;
    // Les disciplines suivent les livres, pas les clans : un Caitiff garde le choix
    const disc = new Set(['alchimie', ...ouverts.flatMap((id) => E.clan[id].d[ed] || [])]);
    return { ed, gen, livres, clans, annee, lieu, disc, code: grouper(s) };
  };

  E.resumeTable = (t) => {
    const tous = E.clansDesLivres(t.ed, t.livres);
    const noms = t.clans.map((id) => E.clan[id].nom[t.ed]).sort((a, b) => a.localeCompare(b, 'fr'));
    return `<dl class="table-regles"><div><dt>Édition</dt><dd>${E.EDITIONS[t.ed].nom}</dd></div><div><dt>Livres</dt><dd>${t.livres.map((i) => E.livres[t.ed][i].nom).join(', ')}</dd></div><div><dt>Clans</dt><dd>${tous.length === t.clans.length ? 'Tous ceux de ces livres' : noms.join(', ')}</dd></div><div><dt>Génération</dt><dd>${t.gen}e au plus bas</dd></div>${E.lieu(t.lieu) ? `<div><dt>Lieu</dt><dd>${E.lieu(t.lieu).nom}</dd></div>` : ''}${t.annee ? `<div><dt>Année</dt><dd>${t.annee}</dd></div>` : ''}</dl>${E.lieu(t.lieu) ? `<p>${E.enBref(t.lieu, t.annee)}<a href="${E.lienMonde(t.lieu, t.annee)}">Lire la situation politique</a></p>` : ''}`;
  };

  /* ------------------------------------------------ Page du MJ */
  const zone = document.getElementById('table-mj');
  if (!zone) return;
  const { esc } = E;
  let ed, livres, clans, gen, annee = '', lieu = 0, avis = '';
  const carte = E.carte((n) => { lieu = n; rendre(); });
  const base = (e) => { ed = e; livres = [0]; clans = E.clansDesLivres(ed, livres); gen = E.generationCourante[ed]; };
  const lien = (code) => new URL(`createur.html#table=${code}`, location.href).href;

  // Séparé du reste pour ne pas déranger la saisie de l'année
  function rendreCode() {
    const an = E.annee(annee), faux = String(annee).trim() && !an;
    const t = clans.length && !faux ? E.lireTable(E.coderTable({ ed, livres, clans, gen, annee: an, lieu })) : null;
    document.getElementById('tm-sortie').innerHTML = t
      ? `<div class="tm-code marbre"><output id="tm-code">${t.code}</output><div class="cc-boutons"><button type="button" class="btn" id="tm-copie" data-copie="${t.code}">Copier le code</button><button type="button" class="btn sec" id="tm-lien" data-copie="${esc(lien(t.code))}">Copier le lien</button></div></div><p role="status" class="tm-avis">${avis}</p><p>Le joueur entre ce code au départ du créateur de personnage. Avec le lien, il n'a rien à taper.</p>`
      : `<p class="note" role="status">${faux ? "L'année doit être un nombre de 1 à 2999." : 'Autorisez au moins un clan pour obtenir un code.'}</p>`;
    avis = '';
    document.getElementById('tm-monde').innerHTML = lieu ? `${E.enBref(lieu, an)}<a href="${E.lienMonde(lieu, an)}">Lire la situation politique</a>` : '';
  }

  function rendre() {
    const actif = document.activeElement?.id;
    const ouverts = E.clansDesLivres(ed, livres);
    zone.innerHTML = `
      <section class="bloc"><h2>Vos règles</h2>
        <fieldset class="tm"><legend>Édition</legend><div class="tm-choix">${AFFICHEES.map((e) => `<button type="button" id="tm-e${e}" class="puce" aria-pressed="${e === ed}" data-choix-ed="${e}">${E.EDITIONS[e].nom}</button>`).join('')}</div></fieldset>
        <fieldset class="tm"><legend>Livres autorisés</legend><div class="tm-livres">${E.livres[ed].map((l, i) => `<label><input type="checkbox" id="tm-l${i}" data-livre="${i}" ${livres.includes(i) ? 'checked' : ''} ${i ? '' : 'disabled'}><span><b>${l.nom}</b><small>${i ? l.clans.map((id) => E.clan[id].nom[ed]).join(', ') : `Toujours inclus, ${l.clans.length} choix de clan`}</small></span></label>`).join('')}</div></fieldset>
        <fieldset class="tm"><legend>Clans autorisés</legend><div class="tm-choix">${ouverts.map((id) => `<button type="button" id="tm-c-${id}" class="puce" aria-pressed="${clans.includes(id)}" data-clan="${id}">${E.embleme(E.clan[id].signe)}${E.clan[id].nom[ed]}</button>`).join('')}</div>
          <p class="tm-tous"><button type="button" class="btn sec" id="tm-tous" data-tous="1">Tout autoriser</button><button type="button" class="btn sec" id="tm-aucun" data-tous="0">Tout retirer</button></p></fieldset>
        <label class="tm-gen">Génération la plus basse<select id="tm-gen">${E.generationsPermises[ed].map((g) => `<option value="${g}" ${g === gen ? 'selected' : ''}>${g}e${g === E.generationCourante[ed] ? ', limite habituelle' : g < E.generationCourante[ed] ? ', Ancien' : ''}</option>`).join('')}</select></label>
        <div id="tm-carte"></div>
        <label class="tm-gen">Lieu de la campagne<select id="tm-lieu">${E.optionsLieux(lieu)}</select><small>Facultatif. Le site connaît la situation politique des villes de cette liste.</small></label>
        <label class="tm-gen">Année de la campagne<input type="number" id="tm-annee" min="1" max="2999" inputmode="numeric" placeholder="1995" value="${esc(annee)}"><small>Facultatif. Si vous laissez vide, chaque joueur note l'année sur sa fiche.</small></label>
        <p id="tm-monde" class="tm-monde" role="status"></p>
      </section>
      <section class="bloc"><h2>Le code à donner</h2><div id="tm-sortie"></div></section>
      <section class="bloc"><h2>Relire un code</h2><p>Collez un code pour retrouver ses règles ou les modifier.</p><form class="tm-relire"><label>Code<input type="text" id="tm-ancien" autocomplete="off" spellcheck="false" maxlength="20" placeholder="XXXX-XXXX"></label><button class="btn sec">Relire</button></form><p role="status" class="tm-avis" id="tm-erreur"></p></section>`;
    document.getElementById('tm-carte').replaceWith(carte.noeud); carte.montrer(lieu);
    rendreCode();
    if (actif) document.getElementById(actif)?.focus({ preventScroll: true });
  }

  zone.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.clan) clans = clans.includes(b.dataset.clan) ? clans.filter((x) => x !== b.dataset.clan) : [...clans, b.dataset.clan];
    else if (b.dataset.tous) clans = b.dataset.tous === '1' ? E.clansDesLivres(ed, livres) : [];
    else if (b.dataset.copie) {
      try { await navigator.clipboard.writeText(b.dataset.copie); avis = 'Copié.'; } catch (err) { avis = `La copie est bloquée par ce navigateur. À copier à la main : ${esc(b.dataset.copie)}`; }
    } else return;
    rendre();
  });
  zone.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.livre) {
      const i = +t.dataset.livre, avant = E.clansDesLivres(ed, livres);
      livres = t.checked ? [...livres, i].sort((a, b) => a - b) : livres.filter((x) => x !== i);
      const apres = E.clansDesLivres(ed, livres);
      // Un livre ajouté ouvre ses clans, un livre retiré ferme ceux que lui seul apportait
      clans = [...clans.filter((id) => apres.includes(id)), ...apres.filter((id) => !avant.includes(id))];
    } else if (t.id === 'tm-gen') gen = +t.value;
    else if (t.id === 'tm-lieu') lieu = +t.value;
    else return;
    rendre();
  });
  zone.addEventListener('input', (e) => { if (e.target.id === 'tm-annee') { annee = e.target.validity.badInput ? '?' : e.target.value; rendreCode(); } });
  zone.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = E.lireTable(document.getElementById('tm-ancien').value);
    if (!t) { document.getElementById('tm-erreur').textContent = "Ce code n'est pas valide. Vérifiez chaque signe."; return; }
    ({ ed, livres, clans, gen } = t); annee = t.annee || ''; lieu = E.lieu(t.lieu) ? t.lieu : 0;
    if (E.ed() !== ed) E.choisirEdition(ed); else rendre();
    zone.scrollIntoView();
  });
  document.addEventListener('edition', (e) => { if (e.detail !== ed) base(e.detail); rendre(); });
  base(E.ed());
  rendre();
})();

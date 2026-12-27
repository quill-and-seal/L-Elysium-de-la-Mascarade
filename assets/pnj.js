/* Fiche de PNJ : le MJ remplit ce qu'il veut, sans limite de points.
   Enregistrée dans localStorage « elysium.pnj ». Les traits portent les mêmes clés que ceux du créateur :
   a: attribut, c: capacité, d: discipline, h: historique, v: vertu, w volonté, u humanité, ps puissance du sang. */
(() => {
  'use strict';
  const E = window.ELYSIUM, zone = document.getElementById('pnj');
  if (!zone) return;
  const { esc, points } = E, CLE = 'elysium.pnj', CLE_ACTIF = 'elysium.pnj.actif', MAX = 10;
  const TYPES = { vampire: 'Vampire', goule: 'Goule', mortel: 'Mortel', autre: 'Autre créature' };
  const TEXTES = { nom: 80, role: 160, sire: 120, etreinte: 60, nature: 60, attitude: 60, autres: 600, pouvoirs: 1500, reserves: 600, apparence: 1500, jouer: 1500, veut: 1500, secret: 1500, notes: 3000 };
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const ent = (n, a, z) => Math.min(z, Math.max(a, Math.round(+n) || 0));

  const R = (p) => E.regles[p.ed], boit = (p) => p.type === 'vampire';
  const attributs = (ed) => Object.values(E.regles[ed].attributs).flat(), capacites = (ed) => Object.values(E.regles[ed].capacites).flat();
  const discs = (ed) => E.disciplines.filter((d) => d.nom[ed]);
  const cles = (ed) => new Set([...attributs(ed).map((n) => 'a:' + n), ...capacites(ed).map((n) => 'c:' + n), ...discs(ed).map((d) => 'd:' + d.id), ...(ed === 5 ? ['ps'] : [...E.regles[ed].historiques.map((n) => 'h:' + n), ...E.regles[ed].vertus.map((n) => 'v:' + n), 'w']), 'u']);

  const neuf = (ed) => ({
    pnj: 1, uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ed, type: 'vampire', clan: '', gen: 13, lieu: 0, source: '',
    ...Object.fromEntries(Object.keys(TEXTES).map((k) => [k, ''])),
    t: Object.fromEntries([...attributs(ed).map((n) => ['a:' + n, 2]), ['u', 7], ...(ed === 5 ? [['ps', 1]] : [['w', 5], ...E.regles[ed].vertus.map((n) => ['v:' + n, 3])])]), jeu: {},
  });
  // Un fichier importé vient de l'extérieur : on ne garde que ce que l'on connaît
  const nettoyer = (o) => {
    if (!o || o.pnj !== 1 || !E.EDITIONS[o.ed]) return null;
    const p = neuf(o.ed), ok = cles(o.ed);
    Object.entries(TEXTES).forEach(([k, n]) => { if (typeof o[k] === 'string') p[k] = o[k].slice(0, n); });
    if (typeof o.uid === 'string' && /^[a-z0-9]{4,30}$/.test(o.uid)) p.uid = o.uid;
    if (Object.hasOwn(TYPES, o.type)) p.type = o.type;
    if (E.clansDe(o.ed).some((c) => c.id === o.clan)) p.clan = o.clan;
    p.gen = ent(o.gen, 3, 16);
    if (E.lieu(+o.lieu)) p.lieu = +o.lieu;
    if ((E.officiels || []).some((x) => x.id === o.source)) p.source = o.source;
    p.t = {}; Object.entries(o.t || {}).forEach(([k, n]) => { if (ok.has(k)) p.t[k] = ent(n, 0, MAX); });
    ['sang', 'volonte', 'soif'].forEach((k) => { if (Number.isFinite(o.jeu?.[k])) p.jeu[k] = ent(o.jeu[k], 0, 60); });
    if (Array.isArray(o.jeu?.sante)) p.jeu.sante = o.jeu.sante.slice(0, 20).map((n) => ent(n, 0, 3));
    return p;
  };

  /* ------------------------------------------------ Personnages officiels
     Leurs valeurs sont celles de la 1re édition. Ailleurs, chaque trait va vers son équivalent. */
  const VERS = {
    3: { Comédie: 'Expression', 'Connaissance de la rue': 'Expérience de la rue', Musique: 'Représentation', Réparations: 'Artisanat', Bureaucratie: 'Politique' },
    5: { Comédie: 'Représentation', 'Connaissance de la rue': 'Expérience de la rue', Musique: 'Représentation', Réparations: 'Artisanat', Bureaucratie: 'Politique', Droit: 'Politique', Esquive: 'Athlétisme', Sécurité: 'Larcin', Linguistique: 'Érudition', Informatique: 'Technologie' },
  };
  VERS[20] = { ...VERS[3], Esquive: 'Athlétisme', Sécurité: 'Larcin' };
  const depuis = (o, ed) => {
    const p = neuf(ed), ok = cles(ed), haut = ed === 5 ? 5 : MAX, perdus = [];
    ['nom', 'role', 'nature', 'attitude', 'apparence', 'jouer', 'secret', 'etreinte'].forEach((k) => { p[k] = o[k] || ''; });
    Object.assign(p, { clan: o.clan, gen: o.gen, lieu: E.lieux.findIndex((l) => l.id === o.lieu) + 1, source: o.id, t: { u: o.u } });
    if (ed !== 5) p.t.w = o.w;
    Object.entries(o.t).forEach(([k, n]) => {
      const nom = k.slice(2), v = k[0] === 'c' && VERS[ed]?.[nom] ? 'c:' + VERS[ed][nom] : k;
      if (ok.has(v)) p.t[v] = Math.max(p.t[v] || 0, Math.min(n, haut)); else if (k[0] === 'c') perdus.push(`${nom} ${n}`);
    });
    if (ed === 5) Object.assign(p.t, { 'a:Sang-froid': Math.max(1, o.t['v:Maîtrise de soi']), 'a:Résolution': ent(o.w / 2, 1, 5), ps: E.generations[5][o.gen]?.[0] ?? 1 });
    p.autres = [o.autres, ...perdus].filter(Boolean).join(', ');
    return p;
  };

  /* ------------------------------------------------ Tirage au hasard, selon la force voulue */
  const FORCES = { figurant: ['Figurant', 13, [3, 2, 2, 2, 2, 2, 2, 1, 1], [2, 2, 1, 1, 1], [1]], solide: ['Solide', 12, [4, 3, 3, 3, 2, 2, 2, 2, 1], [4, 3, 3, 2, 2, 2, 1, 1], [3, 2, 1]], redoutable: ['Redoutable', 9, [5, 4, 4, 3, 3, 3, 3, 2, 2], [5, 4, 4, 3, 3, 3, 2, 2, 2, 1], [5, 4, 3]], ancien: ['Ancien', 7, [6, 5, 5, 5, 4, 4, 4, 3, 3], [6, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2], [6, 5, 5, 3]] };
  const melange = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), pioche = (l) => l[Math.floor(Math.random() * l.length)];
  const PRENOMS = ['Agathe', 'Basile', 'Colette', 'Dorian', 'Edmée', 'Fabrice', 'Gisèle', 'Hector', 'Irène', 'Jules', 'Katia', 'Lucien', 'Mona', 'Nestor', 'Odile', 'Paul', 'Quentin', 'Rosa', 'Samir', 'Thaïs', 'Ulysse', 'Viviane', 'Wanda', 'Yann'];
  const NOMS = ['Aumont', 'Barrault', 'Castel', 'Darrieux', 'Ervin', 'Ferrand', 'Guérin', 'Hervieu', 'Isnard', 'Keller', 'Lemaire', 'Moreau', 'Novak', 'Ortega', 'Pastor', 'Renaud', 'Sorel', 'Tellier', 'Vasseur', 'Zeller'];
  const ENVIES = ['Quitter la ville sans que personne le remarque', 'Récupérer une lettre signée il y a longtemps', 'Prendre la place de la personne qui commande', 'Protéger un mortel dont personne ne doit rien savoir', 'Rembourser une dette avant la fin du mois', "Savoir qui a parlé", 'Être présenté au Prince', 'Faire accuser quelqu\'un d\'autre'];
  const MANIES = ['Ne finit jamais ses phrases', 'Garde toujours ses gants', 'Compte les sorties en entrant', 'Rit au mauvais moment', 'Vouvoie même ses ennemis', 'Joue avec un briquet éteint', 'Parle de soi au passé', 'Ne regarde jamais dans les yeux'];
  function hasard(ed, type, force) {
    const p = neuf(ed), [, gen, a, c, d] = FORCES[force], haut = ed === 5 ? 5 : MAX;
    p.type = type; p.nom = `${pioche(PRENOMS)} ${pioche(NOMS)}`; p.role = pioche(E.concepts); p.veut = `${pioche(ENVIES)}.`; p.jouer = `${pioche(MANIES)}.`;
    melange(attributs(ed)).forEach((n, i) => { p.t['a:' + n] = Math.min(haut, a[i]); });
    melange(capacites(ed)).forEach((n, i) => { if (c[i]) p.t['c:' + n] = Math.min(haut, c[i]); });
    if (ed !== 5) { p.nature = pioche(E.archetypes)[0]; p.attitude = pioche(E.archetypes)[0]; p.t.w = Math.min(10, a[0] + 3); }
    p.t.u = 4 + Math.floor(Math.random() * 4);
    if (type === 'vampire') {
      const clan = pioche(E.clansDe(ed).filter((x) => x.id !== 'sangclair')); p.clan = clan.id; p.gen = gen;
      if (clan.id === 'nosferatu' && ed !== 5) p.t['a:Apparence'] = 0;
      const l = clan.d[ed] || melange(discs(ed).filter((x) => x.id !== 'alchimie').map((x) => x.id)).slice(0, 3);
      melange(l).forEach((x, i) => { if (d[i]) p.t['d:' + x] = Math.min(haut, d[i]); });
      if (ed === 5) p.t.ps = E.generations[5][gen][0];
    } else { delete p.t.ps; if (type === 'goule') p.t['d:puissance'] = 1; }
    return p;
  }

  /* ------------------------------------------------ État */
  let tous = (lire(CLE, []) || []).map(nettoyer).filter(Boolean), p, message = '', supprime = '', joueurs = false, force = 'solide';
  const vide = (x) => !x.nom && !x.role && !x.clan;
  const sauver = () => {
    const i = tous.findIndex((x) => x.uid === p.uid);
    if (i >= 0) tous[i] = p; else if (!vide(p)) tous.unshift(p);
    if (!ecrire(CLE, tous)) message = "Ce navigateur refuse l'enregistrement. Exportez votre fichier avant de fermer la page.";
    ecrire(CLE_ACTIF, { ...lire(CLE_ACTIF, {}), [p.ed]: p.uid });
  };
  const ouvrir = (ed) => { const id = lire(CLE_ACTIF, {})?.[ed]; p = tous.find((x) => x.uid === id && x.ed === ed) || tous.find((x) => x.ed === ed) || neuf(ed); };

  /* ------------------------------------------------ Fiche */
  const val = (k) => p.t[k] || 0;
  const genInfo = () => (boit(p) ? E.generations[p.ed][p.gen] : null);
  const ligne = (nom, k) => `<div class="lf"><span>${esc(nom)}</span><b class="pnj-v">${val(k)}</b></div>`;
  const cases = (n, plein, k) => `<span class="cases">${Array.from({ length: n }, (_, i) => `<button type="button" class="${i < plein ? 'p' : ''}" data-act="jeu" data-k="${k}" data-n="${i + 1}" aria-label="${i + 1}"></button>`).join('')}</span>`;
  const NIV = ['', 'superficiel ou contondant', 'létal ou aggravé', 'aggravé'];
  const degat = (i) => { const s = p.jeu.sante?.[i] || 0; return `<button type="button" class="dg s${s}" data-act="sante" data-n="${i}" aria-label="Case ${i + 1}${s ? `, ${NIV[s]}` : ''}"></button>`; };
  const texte = (t, k) => (p[k].trim() ? `<div class="tf"><h4>${t}</h4><p>${esc(p[k]).replace(/\n/g, '<br>')}</p></div>` : '');
  const volonte = () => (p.ed === 5 ? val('a:Sang-froid') + val('a:Résolution') : val('w'));
  function fiche() {
    const v5 = p.ed === 5, r = R(p), c = E.clan[p.clan], g = genInfo(), o = (E.officiels || []).find((x) => x.id === p.source);
    const id = [boit(p) ? ['Clan', c ? c.nom[p.ed] : 'Inconnu ou sans clan'] : ['Créature', TYPES[p.type]], ['Lieu', E.lieu(p.lieu)?.nom], ...(boit(p) ? [['Génération', `${p.gen}e`], ['Étreinte', p.etreinte], ['Père ou Mère', p.sire]] : []), ...(v5 ? [] : [['Nature', p.nature], ['Attitude', p.attitude]])].filter(([, v]) => v);
    const caps = Object.entries(r.capacites).map(([t, l]) => [t, l.filter((n) => val('c:' + n)).sort((a, b) => val('c:' + b) - val('c:' + a))]);
    const dl = discs(p.ed).filter((d) => val('d:' + d.id));
    const pouvoirs = (d) => { const n = val('d:' + d.id), l = d.p[p.ed]; if (v5) return ''; if (l.length === 1) return `<p>${l[0][2]}</p>`; return l.slice(0, n).map(([nom, jet, t]) => `<p><b>${nom}.</b> ${t}${jet ? ` <i>${jet}</i>` : ''}</p>`).join('') + (n > 5 ? "<p><b>Au-dessus de 5.</b> Pouvoirs d'Ancien, à choisir.</p>" : ''); };
    const hist = v5 ? [] : r.historiques.filter((n) => val('h:' + n));
    const sante = v5
      ? `<span class="cases dgs">${Array.from({ length: val('a:Vigueur') + 3 }, (_, i) => degat(i)).join('')}</span>`
      : r.sante.map(([n, m], i) => `<div class="lf sante"><span>${n}</span><em>${m === null ? '' : m === 0 ? '0' : '−' + -m}</em>${degat(i)}</div>`).join('');
    const etats = `<h4>Volonté ${volonte()}</h4>${cases(volonte(), p.jeu.volonte ?? volonte(), 'volonte')}<h4>Humanité ${val('u')}</h4>${points(val('u'), 10)}`
      + (!boit(p) ? '' : v5 ? `<h4>Soif</h4>${cases(5, p.jeu.soif ?? 1, 'soif')}<h4>Puissance du sang</h4>${points(val('ps'), Math.max(5, val('ps')))}` : g ? `<h4>Sang, ${g[1]} au plus, ${g[2]} par tour</h4>${cases(g[1], p.jeu.sang ?? g[1], 'sang')}` : '<h4>Sang</h4><p>À vous de juger.</p>');
    return `<div class="fiche" id="fiche"><section class="feuille pnj-feuille"><header class="f-tete marbre">${E.embleme(boit(p) ? c?.signe : '')}<div><h2>${esc(p.nom) || 'Sans nom'}</h2><p>${esc(p.role) || TYPES[p.type]}</p></div><span>PNJ, ${E.EDITIONS[p.ed].nom}${joueurs ? '<br>Version pour les joueurs' : ''}</span></header>
      <div class="f2"><div><dl class="f-id">${id.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <h3>Attributs</h3><div class="f3">${Object.entries(r.attributs).map(([t, l]) => `<div><h4>${t}</h4>${l.map((n) => ligne(n, 'a:' + n)).join('')}</div>`).join('')}</div>
        <h3>${v5 ? 'Compétences' : 'Capacités'}</h3>${caps.some(([, l]) => l.length) ? caps.filter(([, l]) => l.length).map(([t, l]) => `<p class="pnj-l"><b>${t}.</b> ${l.map((n) => `${n}\u00a0${val('c:' + n)}`).join(', ')}</p>`).join('') : '<p>Aucune.</p>'}${p.autres.trim() ? `<p class="pnj-l"><b>Autres.</b> ${esc(p.autres)}</p>` : ''}
        ${hist.length ? `<h3>Historiques</h3><p class="pnj-l">${hist.map((n) => `${n}\u00a0${val('h:' + n)}`).join(', ')}</p>` : ''}
        ${dl.length ? `<h3>Disciplines</h3>${dl.map((d) => `<div class="pf"><h4>${d.nom[p.ed]} ${points(val('d:' + d.id), Math.max(5, val('d:' + d.id)))}</h4>${pouvoirs(d)}</div>`).join('')}` : ''}${texte('Pouvoirs', 'pouvoirs')}</div>
      <div><div class="pnj-etat"><h3>En jeu</h3>${texte('Réserves utiles', 'reserves')}${v5 ? '' : `<h4>Vertus</h4><p class="pnj-l">${r.vertus.map((n) => `${n}\u00a0${val('v:' + n)}`).join(', ')}</p>`}${etats}<h4>Santé</h4>${sante}</div>
        <h3>Le personnage</h3>${texte('Apparence', 'apparence')}${joueurs ? '' : texte('Comment jouer ce rôle', 'jouer') + texte('Ce que cette personne veut', 'veut') + texte('Son secret', 'secret') + texte('Notes', 'notes')}${boit(p) && c ? `<div class="tf"><h4>${v5 ? 'Fléau' : 'Faiblesse'} du clan</h4><p>${c.f[p.ed]}</p></div>` : ''}${o ? `<p class="petit">${p.ed === 1 ? 'Valeurs du livre « Chicago by Night », 1re édition, sauf vos retouches.' : `Valeurs adaptées par nos soins de « Chicago by Night », 1re édition. Aucun livre ${p.ed === 3 ? 'de 3e édition' : E.EDITIONS[p.ed].nom} ne les donne telles quelles.`}</p>` : ''}</div></div></section></div>`;
  }

  /* ------------------------------------------------ Formulaire */
  const champ = (k, t, aide = '') => `<label class="champ">${t}<input type="text" id="n-${k}" data-champ="${k}" maxlength="${TEXTES[k]}" value="${esc(p[k])}" autocomplete="off">${aide ? `<small>${aide}</small>` : ''}</label>`;
  const long = (k, t, aide = '') => `<label class="champ">${t}<textarea id="n-${k}" data-champ="${k}" rows="3" maxlength="${TEXTES[k]}">${esc(p[k])}</textarea>${aide ? `<small>${aide}</small>` : ''}</label>`;
  const nombre = (k, t) => `<label class="pnj-n"><span>${t}</span><input type="number" id="n-${esc(k)}" data-trait="${esc(k)}" min="0" max="${MAX}" inputmode="numeric" value="${val(k)}"></label>`;
  const bloc = (t, l) => `<section class="cc-bloc"><header><h3>${t}</h3></header>${l.join('')}</section>`;
  const liste = (id, t, opts, v) => `<label class="champ">${t}<select id="${id}">${opts.map(([a, b]) => `<option value="${a}" ${String(a) === String(v) ? 'selected' : ''}>${b}</option>`).join('')}</select></label>`;
  const archetypes = `<datalist id="l-arch">${E.archetypes.map(([n]) => `<option value="${esc(n)}">`).join('')}</datalist>`;
  function rendre(haut) {
    const y = scrollY, actif = document.activeElement?.id, v5 = p.ed === 5, r = R(p), miens = tous.filter((x) => x.ed === p.ed);
    zone.innerHTML = `${message ? `<p class="note sans-impression" role="status">${esc(message)}</p>` : ''}
      <section class="bloc sans-impression" id="depart"><h2>Par où commencer ?</h2>
        <div class="cc-actions"><button type="button" class="btn" data-act="neuf">Fiche vierge</button><label class="btn sec fichier">Importer un fichier<input type="file" id="importer" accept=".json,application/json"></label></div>
        <div class="pnj-hasard">${liste('n-force', 'Sa force', Object.entries(FORCES).map(([k, f]) => [k, f[0]]), force)}<div class="cc-boutons">${['vampire', 'goule', 'mortel'].map((t) => `<button type="button" class="btn sec" data-act="hasard" data-type="${t}">${{ vampire: 'Tirer un vampire', goule: 'Tirer une goule', mortel: 'Tirer un mortel' }[t]}</button>`).join('')}</div></div>
        ${miens.length ? `<h3>Vos PNJ, ${E.EDITIONS[p.ed].nom}</h3><div class="cc-persos">${miens.map((x) => `<article class="${x.uid === p.uid ? 'actif' : ''}"><span class="emb">${E.embleme(E.clan[x.clan]?.signe)}</span><div><b>${esc(x.nom) || 'Sans nom'}</b><span>${esc(x.role) || TYPES[x.type]}</span></div><div class="acts">${supprime === x.uid ? `<button type="button" class="btn" data-act="supprimer" data-uid="${x.uid}">Confirmer</button><button type="button" class="btn sec" data-act="garder">Garder</button>` : `<button type="button" class="btn sec" data-act="ouvrir" data-uid="${x.uid}">Ouvrir</button><button type="button" class="btn sec" data-act="copier" data-uid="${x.uid}">Copier</button><button type="button" class="btn sec" data-act="demander" data-uid="${x.uid}" aria-label="Supprimer ${esc(x.nom) || 'ce PNJ'}">Supprimer</button>`}</div></article>`).join('')}</div>` : ''}
      </section>
      <section class="bloc sans-impression" id="officiels"><h2>Le tout-Chicago, déjà rempli</h2><p>Vingt-six personnages du livre « Chicago by Night ». Choisissez-en un : vous recevez une copie à modifier. ${p.ed === 1 ? 'Les valeurs sont celles du livre.' : 'Le livre est écrit pour la 1re édition, nous avons adapté les valeurs à la vôtre.'}</p>
        <div class="cc-portraits pnj-officiels">${E.officiels.map((o) => `<button type="button" id="off-${o.id}" data-act="officiel" data-id="${o.id}"><span class="emb">${E.embleme(E.clan[o.clan]?.signe)}</span><b>${o.nom}</b><i>${o.role}</i></button>`).join('')}</div></section>
      <section class="bloc sans-impression" id="remplir"><h2>Remplir la fiche</h2>
        <div class="cc-champs">${champ('nom', 'Nom')}${champ('role', 'Rôle', 'Ce que les joueurs en diront : le Shérif, la voisine du dessous.')}${liste('n-type', 'Nature de la créature', Object.entries(TYPES), p.type)}${boit(p) ? liste('n-clan', 'Clan', [['', 'Inconnu ou sans clan'], ...E.clansDe(p.ed).map((c) => [c.id, c.nom[p.ed]])], p.clan) + liste('n-gen', 'Génération', Array.from({ length: 14 }, (_, i) => [16 - i, `${16 - i}e`]), p.gen) + champ('etreinte', 'Étreinte') + champ('sire', 'Père ou Mère') : ''}${liste('n-lieu', 'Lieu', [[0, 'Autre lieu, ou pas encore choisi'], ...E.lieux.map((l, i) => [i + 1, l.nom])], p.lieu)}${v5 ? '' : champ('nature', 'Nature').replace('autocomplete', 'list="l-arch" autocomplete') + champ('attitude', 'Attitude').replace('autocomplete', 'list="l-arch" autocomplete') + archetypes}</div>
        <p>Aucune limite de points ici. Laissez à 0 ce qui ne servira pas : la fiche ne montre que les capacités utiles.</p>
        <div class="cc-g3">${Object.entries(r.attributs).map(([t, l]) => bloc(t, l.map((n) => nombre('a:' + n, n)))).join('')}${Object.entries(r.capacites).map(([t, l]) => bloc(t, l.map((n) => nombre('c:' + n, n)))).join('')}
          ${p.type === 'mortel' ? '' : bloc('Disciplines', discs(p.ed).map((d) => nombre('d:' + d.id, d.nom[p.ed])))}${v5 ? '' : bloc('Historiques', r.historiques.map((n) => nombre('h:' + n, n)))}${bloc('Le reste', [...(v5 ? [] : r.vertus.map((n) => nombre('v:' + n, n))), v5 ? '' : nombre('w', 'Volonté'), nombre('u', 'Humanité'), v5 && boit(p) ? nombre('ps', 'Puissance du sang') : ''])}</div>
        <div class="cc-champs">${champ('autres', 'Autres capacités', 'Par exemple : Philosophie 7, Chicago 4.')}${champ('reserves', 'Réserves utiles', 'Les jets que vous ferez souvent : frapper, 8 dés. Mentir, 6 dés.')}</div>
        <div class="cc-champs">${long('apparence', 'Apparence')}${long('jouer', 'Comment jouer ce rôle', 'Une voix, un geste, une manie.')}${long('veut', 'Ce que cette personne veut')}${long('secret', 'Son secret')}${long('pouvoirs', 'Pouvoirs', v5 ? 'Ceux que vous choisissez dans ses disciplines.' : 'Rituels, pouvoirs d\'Ancien, objets.')}${long('notes', 'Notes')}</div>
      </section>
      <section class="bloc" id="la-fiche"><h2 class="sans-impression">La fiche</h2>
        <div class="cc-actions sans-impression"><button type="button" class="btn" data-act="imprimer">Imprimer ou enregistrer en PDF</button><button type="button" class="btn sec" data-act="png">Image PNG</button><button type="button" class="btn sec" data-act="json">Fichier de sauvegarde</button><button type="button" class="btn sec" data-act="foundry">Foundry VTT</button><label class="pnj-joueurs"><input type="checkbox" id="n-joueurs" ${joueurs ? 'checked' : ''}>Version pour les joueurs, sans secret ni conseils</label></div>${E.aideFoundry(p.ed, p.type)}
        <div id="pnj-sortie"></div></section>`;
    message = '';
    montrer();
    if (haut) document.getElementById(haut)?.scrollIntoView(); else scrollTo(0, y);
    if (actif && !haut) document.getElementById(actif)?.focus({ preventScroll: true });
  }
  // Seule la fiche se redessine pendant la saisie
  function montrer() {
    const s = document.getElementById('pnj-sortie');
    s.innerHTML = fiche();
    // Beaucoup de texte : la feuille imprimée se resserre pour tenir sur une page
    const f = s.querySelector('.f2');
    f.style.setProperty('--serre', Math.max(.5, Math.min(1, ...[...f.children].map((col, i) => Math.sqrt([2300, 1500][i] / (col.textContent.length + 40 * col.querySelectorAll('p, h3, h4, .lf').length))))).toFixed(2));
  }
  const maj = (haut) => { sauver(); rendre(haut); };

  /* ------------------------------------------------ Exports */
  const fichier = (nom, href) => { const a = document.createElement('a'); a.href = href; a.download = nom; document.body.append(a); a.click(); a.remove(); };
  const nomFichier = () => `pnj-${E.norm(p.nom || 'sans nom').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const enFichier = (o, nom) => { const u = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' })); fichier(nom, u); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  // Description neutre du PNJ, que foundry.js traduit pour le système voulu
  function pourFoundry() {
    const v5 = p.ed === 5, prive = (t) => (joueurs ? '' : t);
    return E.foundry({
      ed: p.ed, type: p.type, pnj: true, nom: p.nom, clan: boit(p) ? p.clan : '', gen: p.gen, v: val, specialites: '',
      sante: p.jeu.sante, volonte: p.jeu.volonte, sang: p.jeu.sang, soif: p.jeu.soif,
      humanite: val('u'), volonteMax: volonte(), santeMax: val('a:Vigueur') + 3,
      champs: { concept: p.role, chronique: '', sire: boit(p) ? p.sire : '', nature: p.nature, attitude: p.attitude, but: '', apparence: p.apparence, convictions: '', attaches: '', naissance: '', etreinte: boit(p) ? p.etreinte : '', ageCorps: '', ageReel: '' },
      textes: [],
      notes: [['Créature', boit(p) ? '' : TYPES[p.type]], ['Lieu', E.lieu(p.lieu)?.nom], ['Étreinte', v5 || !boit(p) ? '' : p.etreinte], ['Autres capacités', p.autres], ['Réserves utiles', p.reserves], ['Pouvoirs', p.pouvoirs]],
      meneur: [['Comment jouer ce rôle', prive(p.jouer)], ['Ce que cette personne veut', prive(p.veut)], ['Son secret', prive(p.secret)], ['Notes', prive(p.notes)]],
    });
  }
  async function enImage(b) {
    const f = document.getElementById('fiche');
    b.disabled = true; b.textContent = 'Préparation…'; f.classList.add('export');
    try {
      if (!window.htmlToImage) throw new Error('module absent');
      await document.fonts.ready;
      const o = { pixelRatio: 2, backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--papier') || '#fff', width: f.offsetWidth, height: f.offsetHeight, style: { margin: '0', position: 'static' } };
      await window.htmlToImage.toPng(f, o); // premier passage : charge polices et textures (Safari)
      fichier(`${nomFichier()}.png`, await window.htmlToImage.toPng(f, o));
    } catch (e) { message = "L'image n'a pas pu être créée. L'impression en PDF reste disponible."; }
    f.classList.remove('export'); rendre();
  }

  /* ------------------------------------------------ Événements */
  const actions = {
    neuf: () => { p = neuf(p.ed); rendre('remplir'); },
    hasard: (b) => { p = hasard(p.ed, b.dataset.type, force); maj('la-fiche'); },
    officiel: (b) => { p = depuis(E.officiels.find((o) => o.id === b.dataset.id), p.ed); maj('la-fiche'); },
    ouvrir: (b) => { p = tous.find((x) => x.uid === b.dataset.uid); maj('la-fiche'); },
    copier: (b) => { const x = tous.find((y) => y.uid === b.dataset.uid); p = { ...structuredClone(x), uid: neuf(x.ed).uid, nom: `${x.nom || 'Sans nom'}, copie`.slice(0, TEXTES.nom), jeu: {} }; maj(); },
    demander: (b) => { supprime = b.dataset.uid; rendre(); }, garder: () => { supprime = ''; rendre(); },
    supprimer: (b) => { tous = tous.filter((x) => x.uid !== b.dataset.uid); ecrire(CLE, tous); if (p.uid === b.dataset.uid) p = tous.find((x) => x.ed === p.ed) || neuf(p.ed); supprime = ''; rendre(); },
    jeu: (b) => { const k = b.dataset.k, n = +b.dataset.n, plein = b.parentNode.querySelectorAll('.p').length; p.jeu[k] = plein === n ? n - 1 : n; sauver(); montrer(); },
    sante: (b) => { const l = p.jeu.sante || [], i = +b.dataset.n; while (l.length <= i) l.push(0); l[i] = (l[i] + 1) % (p.ed === 5 ? 3 : 4); p.jeu.sante = l; sauver(); montrer(); },
    imprimer: () => { const t = document.title; document.title = nomFichier(); window.print(); document.title = t; },
    png: (b) => enImage(b),
    json: () => enFichier(p, `${nomFichier()}.json`),
    foundry: () => enFichier(pourFoundry(), `${nomFichier()}-foundry.json`),
  };
  zone.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) actions[b.dataset.act]?.(b); });
  zone.addEventListener('input', (e) => {
    const d = e.target.dataset;
    if (d.champ) p[d.champ] = e.target.value; else if (d.trait) { const n = ent(e.target.value, 0, MAX); if (n) p.t[d.trait] = n; else delete p.t[d.trait]; } else return;
    sauver(); montrer();
  });
  zone.addEventListener('change', (e) => {
    const t = e.target, f = t.files?.[0];
    if (t.dataset.trait) t.value = val(t.dataset.trait); // remet dans les bornes ce qui en sortait
    else if (t.id === 'n-type') { p.type = t.value; if (!boit(p)) p.clan = ''; if (p.type === 'mortel') Object.keys(p.t).forEach((k) => { if (k[0] === 'd') delete p.t[k]; }); p.jeu = {}; maj(); }
    else if (t.id === 'n-clan') { p.clan = t.value; sauver(); montrer(); } else if (t.id === 'n-gen') { p.gen = +t.value; delete p.jeu.sang; sauver(); montrer(); } else if (t.id === 'n-lieu') { p.lieu = +t.value; sauver(); montrer(); }
    else if (t.id === 'n-joueurs') { joueurs = t.checked; montrer(); } else if (t.id === 'n-force') force = t.value;
    else if (t.id === 'importer' && f) f.text().then((s) => {
      let o = null; try { o = nettoyer(JSON.parse(s)); } catch (err) { /* fichier illisible */ }
      if (!o) { message = "Ce fichier n'est pas une fiche de PNJ de l'Élysium."; rendre(); return; }
      tous = tous.filter((x) => x.uid !== o.uid); p = o; sauver();
      if (E.ed() !== o.ed) E.choisirEdition(o.ed); else rendre('la-fiche');
    });
  });
  document.addEventListener('edition', (e) => { if (p.ed !== e.detail) ouvrir(e.detail); rendre(); });
  ouvrir(E.ed());
  rendre();
  E.pnj = { etat: () => p, depuis, nettoyer, hasard, foundry: pourFoundry };
})();

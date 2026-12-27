/* ==========================================================
   L'ÉLYSIUM DE LA MASCARADE — créateur de personnage
   Un personnage par ligne dans localStorage « elysium.persos ».
   Traits : a: attribut, c: capacité ou compétence, d: discipline,
   h: historique, v: vertu, t: avantage V5, k: handicap V5,
   w volonté, u humanité, ps puissance du sang.
   Chaque trait = départ + b (création) + f (points de bonus) + x (expérience).
   ========================================================== */
(function () {
  'use strict';
  const E = window.ELYSIUM;
  const zone = document.getElementById('createur');
  if (!zone) return;
  const { esc, points } = E;
  const CLE = 'elysium.persos', CLE_ACTIF = 'elysium.actif';

  /* ------------------------------------------------ Mémoire */
  let persos = [];
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  // Code de table en vigueur, par édition : les nouveaux personnages le reçoivent
  const CLE_TABLE = 'elysium.table';
  const tableActive = (ed) => { const t = E.lireTable(lire(CLE_TABLE, {})?.[ed]); return t?.ed === ed ? t.code : ''; };
  const activerTable = (ed, code) => { const l = lire(CLE_TABLE, {}) || {}; l[ed] = code; return ecrire(CLE_TABLE, l); };

  const neuf = (ed) => ({
    v: 1, uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ed,
    nom: '', joueur: '', chronique: '', concept: '', pere: '', refuge: '', nature: '', attitude: '', but: '', apparence: '', notes: '', convictions: '', attaches: '', specialites: '',
    annee: '', lieu: 0, naissance: '', etreinte: '',
    table: tableActive(ed), gen: 0, clan: '', pred: '', predDisc: '', predSpe: 0, age: 'nouveaune', repart: 'equilibre',
    prioA: [0, 1, 2], prioC: [0, 1, 2], defauts: 0, sang0: 10,
    b: {}, f: {}, x: [], gains: [], pouvoirs: {}, jeu: {},
  });

  // Un fichier importé vient de l'extérieur : on ne garde que ce que l'on connaît
  const nettoyer = (o) => {
    if (!o || typeof o !== 'object' || !E.EDITIONS[o.ed]) return null;
    const p = neuf(o.ed);
    ['nom', 'joueur', 'chronique', 'concept', 'pere', 'refuge', 'nature', 'attitude', 'but', 'apparence', 'notes', 'convictions', 'attaches', 'specialites'].forEach((k) => { if (typeof o[k] === 'string') p[k] = o[k].slice(0, 4000); });
    if (typeof o.uid === 'string' && /^[a-z0-9]{4,30}$/.test(o.uid)) p.uid = o.uid;
    ['annee', 'naissance', 'etreinte'].forEach((k) => { p[k] = String(E.annee(o[k]) || ''); });
    if (E.lieu(+o.lieu)) p.lieu = +o.lieu;
    const t = o.table ? E.lireTable(o.table) : null;
    p.table = t?.ed === o.ed ? t.code : '';
    if (E.generationsAccordees[o.ed].includes(+o.gen)) p.gen = +o.gen;
    if (E.clan[o.clan]?.nom[o.ed]) p.clan = o.clan;
    const pr = E.predateurs.find((x) => x.id === o.pred);
    if (pr) { p.pred = pr.id; if (pr.disc.includes(o.predDisc)) p.predDisc = o.predDisc; if (pr.spe[o.predSpe]) p.predSpe = +o.predSpe; }
    if (E.regles[5].ages[o.age]) p.age = o.age;
    if (E.regles[5].reparts[o.repart]) p.repart = o.repart;
    ['prioA', 'prioC'].forEach((k) => { if (Array.isArray(o[k]) && [...o[k]].sort().join() === '0,1,2') p[k] = o[k].map(Number); });
    const ent = (n, a, z) => Math.min(z, Math.max(a, Math.round(+n) || 0));
    p.defauts = ent(o.defauts, 0, E.regles[o.ed].maxDefauts || 0);
    p.sang0 = ent(o.sang0, 1, 10);
    const cles = new Set(toutesCles(o.ed));
    ['b', 'f'].forEach((m) => Object.entries(o[m] || {}).forEach(([k, n]) => { if (cles.has(k)) p[m][k] = ent(n, 0, 10); }));
    if (Array.isArray(o.x)) p.x = o.x.filter((a) => a && cles.has(a.k)).slice(0, 500).map((a) => ({ k: a.k, n: ent(a.n, 1, 10), c: ent(a.c, 0, 200) }));
    if (Array.isArray(o.gains)) p.gains = o.gains.slice(0, 500).map((g) => ({ n: ent(g?.n, -200, 500), m: String(g?.m ?? '').slice(0, 200), d: /^\d{4}-\d\d-\d\d$/.test(g?.d) ? g.d : '' }));
    Object.entries(o.pouvoirs || {}).forEach(([d, l]) => { if (E.disc[d]?.p[5] && Array.isArray(l)) p.pouvoirs[d] = l.slice(0, 5).map((i) => (E.disc[d].p[5][i] ? +i : -1)); });
    const j = o.jeu || {};
    ['sang', 'volonte', 'soif', 'souillures'].forEach((k) => { if (Number.isFinite(j[k])) p.jeu[k] = ent(j[k], 0, 50); });
    ['sante', 'volontes'].forEach((k) => { if (Array.isArray(j[k])) p.jeu[k] = j[k].slice(0, 20).map((n) => ent(n, 0, 3)); });
    return p;
  };

  /* ------------------------------------------------ Calculs */
  const R = (p) => E.regles[p.ed];
  const groupesA = (p) => Object.entries(R(p).attributs);
  const groupesC = (p) => Object.entries(R(p).capacites);
  function toutesCles(ed) {
    const r = E.regles[ed];
    return [
      ...Object.values(r.attributs).flat().map((n) => 'a:' + n), ...Object.values(r.capacites).flat().map((n) => 'c:' + n),
      ...E.disciplines.filter((d) => d.nom[ed]).map((d) => 'd:' + d.id),
      ...(ed === 5 ? [...r.atouts.map(([n]) => 't:' + n), ...r.handicaps.map(([n]) => 'k:' + n), 'ps'] : [...r.historiques.map((n) => 'h:' + n), ...r.vertus.map((n) => 'v:' + n), 'w', 'u'])];
  }
  const nomTrait = (p, k) => ({ w: 'Volonté', u: 'Humanité', ps: 'Puissance du sang' }[k] || (k[0] === 'd' ? E.disc[k.slice(2)].nom[p.ed] : k.slice(2)));
  const pred = (p) => E.predateurs.find((x) => x.id === p.pred);
  const laid = (p, k) => p.clan === 'nosferatu' && k === 'a:Apparence';
  const depart = (p, k) => {
    if (k[0] === 'a') return laid(p, k) ? 0 : 1;
    if (k[0] === 'v') return 1;
    if (k === 'w') return 1 + (p.b['v:Courage'] || 0);
    if (k === 'u') return 2 + (p.b['v:Conscience'] || 0) + (p.b['v:Maîtrise de soi'] || 0);
    if (k === 'ps') return p.clan === 'sangclair' ? 0 : Math.min(G(p)[1], Math.max(G(p)[0], R(p).ages[p.age].ps) + (pred(p)?.ps || 0));
    if (k[0] === 'd' && p.ed === 5 && p.pred && p.predDisc === k.slice(2) && p.clan !== 'sangclair') return 1;
    return 0;
  };
  /* Génération et code de table */
  const genAge = { infant: 13, nouveaune: 13, ancilla: 11 }, genAgeMin = { infant: 12, nouveaune: 12, ancilla: 10 };
  const numGen = (p) => (p.ed === 5 ? (p.clan === 'sangclair' ? 14 : p.gen || genAge[p.age]) : p.gen || 13 - (p.b['h:Génération'] || 0) - (p.f['h:Génération'] || 0));
  const G = (p) => E.generations[p.ed][numGen(p)];
  const table = (p) => (p.table ? E.lireTable(p.table) : null);
  const clanPermis = (p, id) => { const t = table(p); return !t || t.clans.includes(id); };
  const discPermise = (p, d) => { const t = table(p); return !t || t.disc.has(d); };
  const agePermis = (p, a) => { const t = table(p); return !t || genAgeMin[a] >= t.gen; };
  const gensPermises = (p) => { const t = table(p); return E.generationsAccordees[p.ed].filter((g) => !t || g >= t.gen); };
  // Points que l'Historique Génération peut encore recevoir
  const maxiHistGen = (p) => { const t = table(p); return p.gen ? 0 : t ? Math.min(5, 13 - t.gen) : 5; };
  const horsTable = (p) => {
    const t = table(p);
    if (!t) return [];
    const genOk = p.ed !== 5 ? numGen(p) >= t.gen : p.clan === 'sangclair' || (p.gen ? p.gen >= t.gen : agePermis(p, p.age));
    const disc = E.disciplines.some((d) => d.nom[p.ed] && val(p, 'd:' + d.id) > 0 && !t.disc.has(d.id));
    return [p.clan && !t.clans.includes(p.clan) && 'un clan autorisé à votre table', !genOk && `une génération autorisée (${t.gen}e au plus bas)`, disc && 'des disciplines autorisées à votre table'];
  };
  /* Dates : l'année de la table l'emporte sur celle du personnage */
  const annee = (p) => table(p)?.annee || E.annee(p.annee);
  const lieu = (p) => { const t = table(p); return E.lieu(t?.lieu) ? t.lieu : p.lieu; };
  const dates = (p) => {
    const a = annee(p), n = E.annee(p.naissance), e = E.annee(p.etreinte);
    return { a, n, e, age: n && e && e >= n ? e - n : null, nonVie: a && e && a >= e ? a - e : null };
  };
  const ans = (n) => `${n} an${n > 1 ? 's' : ''}`;
  const datesFausses = (p) => {
    const { a, n, e } = dates(p);
    return [['annee', "l'année de la campagne"], ['naissance', "l'année de naissance"], ['etreinte', "l'année de l'Étreinte"]].filter(([k]) => !(k === 'annee' && table(p)?.annee) && p[k].trim() && !E.annee(p[k])).map(([, t]) => `${t} en chiffres, de 1 à 2999`)
      .concat([n && e && e < n && "une Étreinte après la naissance", a && e && e > a && 'une Étreinte avant la campagne', a && n && !e && n > a && 'une naissance avant la campagne']);
  };
  // Capacités peu crédibles avant une certaine année : signalées, jamais interdites
  const APPARITION = { 'c:Armes à feu': 1400, 'c:Conduite': 1890, 'c:Informatique': 1950, 'c:Technologie': 1850 };
  const xn = (p, k) => p.x.reduce((s, a) => s + (a.k === k ? 1 : 0), 0);
  const creation = (p, k) => depart(p, k) + (p.b[k] || 0) + (p.f[k] || 0);
  const val = (p, k) => creation(p, k) + xn(p, k);
  const maxi = (k) => (k === 'w' || k === 'u' ? 10 : 5);
  // Plafond d'un trait en jeu : la génération permet de dépasser 5 avec l'expérience
  const plafond = (p, k) => (k === 'ps' ? G(p)[1] : p.ed !== 5 && ['a', 'c', 'd'].includes(k[0]) ? G(p)[0] : maxi(k));
  const somme = (o, pre) => Object.entries(o).reduce((s, [k, n]) => s + (k.startsWith(pre) ? n : 0), 0);
  const sommeG = (p, pre, noms) => noms.reduce((s, n) => s + (p.b[pre + n] || 0), 0);
  const discDuClan = (p) => E.clan[p.clan]?.d[p.ed] || null;
  const discOuvertes = (p) => (p.clan === 'sangclair' ? ['alchimie'] : discDuClan(p) || E.disciplines.filter((d) => d.nom[p.ed] && d.id !== 'alchimie' && discPermise(p, d.id)).map((d) => d.id));
  const volonte = (p) => (p.ed === 5 ? val(p, 'a:Sang-froid') + val(p, 'a:Résolution') : val(p, 'w'));
  const humanite = (p) => (p.ed === 5 ? 7 + (pred(p)?.hum || 0) + (R(p).ages[p.age].hum || 0) : val(p, 'u'));
  const sante = (p) => (p.ed === 5 ? val(p, 'a:Vigueur') + 3 + val(p, 'd:force') * (aPouvoir(p, 'force', 'Résilience') ? 1 : 0) : 7);
  const aPouvoir = (p, d, nom) => (p.pouvoirs[d] || []).some((i) => E.disc[d].p[5][i]?.[1] === nom);
  const generation = (p) => (p.ed === 5 ? (p.clan === 'sangclair' ? '14e ou au-delà' : p.gen ? `${p.gen}e` : R(p).ages[p.age].gen) : `${numGen(p)}e`);
  const reserve = (p) => G(p)[1];
  const bonusTotal = (p) => R(p).bonus + p.defauts;
  const bonusPris = (p) => Object.entries(p.f).reduce((s, [k, n]) => s + n * R(p).coutBonus[k[0]], 0);
  const xpDepart = (p) => (p.ed === 5 && p.clan !== 'sangclair' ? R(p).ages[p.age].xp : 0);
  const xpTotal = (p) => xpDepart(p) + p.gains.reduce((s, g) => s + g.n, 0);
  const xpPris = (p) => p.x.reduce((s, a) => s + a.c, 0);
  const cout = (p, k) => {
    const n = val(p, k), x = R(p).xp;
    if (n >= plafond(p, k)) return null;
    const type = k[0];
    const clan = discDuClan(p);
    if (p.ed === 5) {
      const nv = n + 1;
      if (k === 'ps') return p.clan === 'sangclair' ? null : nv * x.ps;
      if (type === 'a') return nv * x.a;
      if (type === 'c') return nv * x.c;
      if (type === 't') return n < plafondAtout(k) ? x.at : null;
      if (type === 'd') return nv * (p.clan === 'caitiff' ? x.dCaitiff : clan?.includes(k.slice(2)) || k === 'd:alchimie' ? x.dClan : x.dAutre);
      return null;
    }
    if (laid(p, k)) return null;
    if (k === 'w') return n * x.w;
    if (k === 'u') return x.u ? n * x.u : null;
    if (type === 'a') return n * x.a;
    if (type === 'c') return n ? n * x.c : x.nouvC;
    if (type === 'v') return n * x.v;
    if (type === 'd') return n ? n * (p.clan === 'caitiff' ? x.dCaitiff : clan?.includes(k.slice(2)) ? x.dClan : x.dAutre) : x.nouvD;
    return null;
  };
  const plafondAtout = (k) => (E.regles[5].atouts.find(([n]) => 't:' + n === k) || E.regles[5].handicaps.find(([n]) => 'k:' + n === k) || [0, 5])[1];
  const compte = (p, pre, noms) => noms.reduce((o, n) => { const v = depart(p, pre + n) + (p.b[pre + n] || 0); o[v] = (o[v] || 0) + 1; return o; }, {});
  const ptsAtouts = (p) => R(p).ptsAtouts + (p.clan === 'sangclair' ? 0 : R(p).ages[p.age].plusA);
  const ptsHandi = (p) => R(p).ptsHandicaps + (p.clan === 'sangclair' ? 0 : R(p).ages[p.age].plusH);
  const nbPouvoirs = (p, d) => Math.min(5, val(p, 'd:' + d));

  /* ------------------------------------------------ Étapes : [id, titre, contrôle → liste de manques] */
  const quotas = (p, pre, noms, q) => { const c = compte(p, pre, noms); return Object.entries(q).filter(([n, m]) => (c[n] || 0) !== m); };
  const etapes = (p) => {
    const r = R(p);
    const L = [['depart', 'Départ', () => []],
      ['clan', 'Clan et concept', () => [!p.clan && 'un clan', p.ed !== 5 && !p.nature && 'une Nature', p.ed !== 5 && !p.attitude && 'une Attitude', p.ed === 5 && p.clan !== 'sangclair' && !p.pred && 'un style de prédation', p.ed === 5 && p.pred && p.clan !== 'sangclair' && !p.predDisc && 'la discipline du prédateur', ...horsTable(p)]]];
    if (p.ed === 5) {
      L.push(['attributs', 'Attributs', () => [quotas(p, 'a:', Object.values(r.attributs).flat(), r.repartAttr).length && 'la répartition des Attributs']],
        ['capacites', 'Compétences', () => [quotas(p, 'c:', Object.values(r.capacites).flat(), r.reparts[p.repart].q).length && 'la répartition des Compétences']],
        ['disciplines', 'Disciplines', () => {
          if (p.clan === 'sangclair') return [];
          const n = Object.entries(p.b).filter(([k, v]) => k[0] === 'd' && v).map(([, v]) => v).sort().join();
          return [n !== '1,2' && 'deux disciplines, à 2 et à 1', L5(p).some((d) => (p.pouvoirs[d] || []).filter((i) => i >= 0).length < nbPouvoirs(p, d)) && 'des pouvoirs à choisir'];
        }],
        ['avantages', 'Avantages', () => [somme(p.b, 't:') < ptsAtouts(p) && `${ptsAtouts(p) - somme(p.b, 't:')} en Avantages`, somme(p.b, 'k:') < ptsHandi(p) && `${ptsHandi(p) - somme(p.b, 'k:')} en Handicaps`]]);
    } else {
      L.push(['attributs', 'Attributs', () => { const m = groupesA(p).reduce((s, [, n], i) => s + r.ptsAttr[p.prioA[i]] - sommeG(p, 'a:', n), 0); return [m && `${m} point${m > 1 ? 's' : ''} d'Attributs`]; }],
        ['capacites', 'Capacités', () => { const m = groupesC(p).reduce((s, [, n], i) => s + r.ptsCap[p.prioC[i]] - sommeG(p, 'c:', n), 0); return [m && `${m} point${m > 1 ? 's' : ''} de Capacités`]; }],
        ['disciplines', 'Avantages', () => [[r.ptsDisc - somme(p.b, 'd:'), 'de disciplines'], [r.ptsHist - somme(p.b, 'h:'), "d'Historique"], [r.ptsVertus - somme(p.b, 'v:'), 'de Vertus']].map(([n, t]) => n > 0 && `${n} point${n > 1 ? 's' : ''} ${t}`)],
        ['bonus', 'Points de bonus', () => { const m = bonusTotal(p) - bonusPris(p); return [m > 0 && `${m} point${m > 1 ? 's' : ''} de bonus`]; }]);
    }
    L.push(['identite', 'Identité', () => [!p.nom.trim() && 'un nom', ...datesFausses(p)]], ['evolution', 'Expérience', () => []], ['fiche', 'Fiche', () => []]);
    return L;
  };
  const L5 = (p) => E.disciplines.filter((d) => d.nom[p.ed] && val(p, 'd:' + d.id) > 0).map((d) => d.id);
  const manques = (p, id) => etapes(p).find((e) => e[0] === id)[2]().filter(Boolean);

  /* ------------------------------------------------ Remplissage automatique (portraits et hasard) */
  const trier = (noms, ordre) => [...noms].sort((a, b) => (ordre.indexOf(a) + 1 || 99) - (ordre.indexOf(b) + 1 || 99));
  function remplir(p, m) {
    const r = R(p);
    Object.assign(p, { clan: m.clan, concept: m.concept, b: {}, f: {}, x: [], pouvoirs: {}, jeu: {} });
    const attrs = groupesA(p), caps = groupesC(p);
    if (p.ed === 5) {
      trier(Object.values(r.attributs).flat(), m.pa).forEach((n, i) => { p.b['a:' + n] = [3, 2, 2, 2, 1, 1, 1, 1, 0][i]; });
      const niv = Object.entries(r.reparts[p.repart].q).sort((a, b) => b[0] - a[0]).flatMap(([n, q]) => Array(q).fill(+n));
      trier(Object.values(r.capacites).flat(), m.pc).forEach((n, i) => { if (niv[i]) p.b['c:' + n] = niv[i]; });
      const pr = E.predateurs.find((x) => x.id === m.pred);
      if (p.clan !== 'sangclair') {
        p.pred = pr.id; p.predSpe = 0;
        const possibles = pr.disc.filter((d) => !pr.restr?.[d] || pr.restr[d].includes(p.clan));
        p.predDisc = possibles.find((d) => m.pd.includes(d)) || possibles[0];
        p.b['d:' + m.pd[0]] = 2; p.b['d:' + m.pd[1]] = 1;
      } else p.pred = p.predDisc = '';
      const verser = (pre, noms, total) => { let reste = total; for (let g = 0; reste > 0 && g < 40; g++) { const k = pre + noms[g % noms.length]; if ((p.b[k] || 0) < plafondAtout(k)) { p.b[k] = (p.b[k] || 0) + 1; reste--; } } };
      verser('t:', m.pat, ptsAtouts(p)); verser('k:', m.pha, ptsHandi(p));
      ajusterPouvoirs(p, true);
    } else {
      p.nature = m.nature; p.attitude = m.attitude;
      const rang = (noms, ordre) => noms.reduce((s, n) => { const i = ordre.indexOf(n); return s + (i < 0 ? 0 : 20 - i); }, 0);
      const classer = (gs, ordre) => { const o = gs.map(([, n], i) => [rang(n, ordre), i]).sort((a, b) => b[0] - a[0]); const pr = [0, 0, 0]; o.forEach(([, i], j) => { pr[i] = j; }); return pr; };
      p.prioA = classer(attrs, m.pa); p.prioC = classer(caps, m.pc);
      attrs.forEach(([, noms], i) => {
        const t = trier(noms.filter((n) => !laid(p, 'a:' + n)), m.pa);
        const modele = t.length === 2 ? [[4, 3], [3, 2], [2, 1]] : [[3, 2, 2], [2, 2, 1], [2, 1, 0]];
        t.forEach((n, j) => { p.b['a:' + n] = modele[p.prioA[i]][j]; });
      });
      caps.forEach(([, noms], i) => { const mod = [[3, 3, 2, 2, 1, 1, 1], [3, 2, 2, 1, 1], [2, 2, 1]][p.prioC[i]]; trier(noms, m.pc).forEach((n, j) => { if (mod[j]) p.b['c:' + n] = mod[j]; }); });
      p.b['d:' + m.pd[0]] = 2; p.b['d:' + m.pd[1]] = 1;
      const ph = m.ph.map((h) => (h === 'Génération' && maxiHistGen(p) < 1 ? 'Contacts' : h)), hi = ph.length > 2 ? [2, 2, 1] : [3, 2]; ph.slice(0, 3).forEach((h, j) => { p.b['h:' + h] = hi[j]; });
      (r.ptsVertus === 5 ? [2, 1, 2] : [2, 2, 3]).forEach((n, j) => { p.b['v:' + r.vertus[j]] = n; });
      const top = trier(Object.values(r.capacites).flat(), m.pc);
      p.f = { ['d:' + m.pd[0]]: 1, w: 3, ['c:' + top[0]]: 1, ['c:' + top[1]]: 1, ['h:' + m.ph[0]]: 1 };
      p.sang0 = 1 + Math.floor(Math.random() * 10);
    }
  }
  const melange = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const pioche = (l) => l[Math.floor(Math.random() * l.length)];
  const PRENOMS = ['Adèle', 'Bastien', 'Clémence', 'Diane', 'Élias', 'Faustine', 'Gaspard', 'Hélène', 'Isaure', 'Joachim', 'Léonie', 'Mathias', 'Noémie', 'Octave', 'Perrine', 'Raphaël', 'Solène', 'Théodore', 'Ursule', 'Victor', 'Yasmine', 'Zacharie'];
  const NOMS = ['Arnoult', 'Belcastel', 'Carnot', 'Delorme', 'Esterel', 'Fauvel', 'Garance', 'Haddad', 'Jourdain', 'Kermadec', 'Lacombe', 'Montrevel', 'Nivelle', 'Okonjo', 'Pellerin', 'Rochebrune', 'Santini', 'Tremblay', 'Valcourt', 'Wagner'];
  const auChoix = () => E.clansDe(p.ed).filter((x) => x.id !== 'sangclair' && clanPermis(p, x.id));
  const auHasard = (ed) => {
    const r = E.regles[ed];
    const c = pioche(auChoix());
    const libres = c.d[ed] || E.disciplines.filter((d) => d.nom[ed] && d.id !== 'alchimie' && discPermise(p, d.id)).map((d) => d.id);
    return { clan: c.id, concept: pioche(E.concepts), nature: pioche(E.archetypes)[0], attitude: pioche(E.archetypes)[0], pred: pioche(E.predateurs.filter((x) => !x.interdit?.includes(c.id))).id, pa: melange(Object.values(r.attributs).flat()), pc: melange(Object.values(r.capacites).flat()), pd: melange(libres), ph: melange(['Alliés', 'Contacts', 'Mentor', 'Ressources', 'Servants', 'Statut', 'Troupeau', 'Renommée', 'Influence']), pat: melange(E.regles[5].atouts.map((x) => x[0])).slice(0, 4), pha: melange(E.regles[5].handicaps.map((x) => x[0])).slice(0, 2) };
  };
  // Un pouvoir par point ; le n-ième ne dépasse pas le niveau n
  function ajusterPouvoirs(p, auto) {
    if (p.ed !== 5) return;
    Object.keys(p.pouvoirs).forEach((d) => { if (!L5(p).includes(d)) delete p.pouvoirs[d]; });
    L5(p).forEach((d) => {
      const n = nbPouvoirs(p, d), l = (p.pouvoirs[d] || []).slice(0, n);
      while (l.length < n) l.push(-1);
      l.forEach((i, j) => { if (i >= 0 && E.disc[d].p[5][i][0] > j + 1) l[j] = -1; });
      if (auto) l.forEach((i, j) => { if (i < 0) l[j] = E.disc[d].p[5].map((q, idx) => [q, idx]).filter(([q, idx]) => q[0] <= j + 1 && !q[3] && !l.includes(idx)).sort((a, b) => b[0][0] - a[0][0])[0]?.[1] ?? -1; });
      p.pouvoirs[d] = l;
    });
  }

  /* ------------------------------------------------ État de l'écran */
  let p, etape = 'depart', aSupprimer = '', message = '';
  const vierge = (x) => !x.clan && !x.nom && !Object.keys(x.b).length;
  const sauver = () => {
    const i = persos.findIndex((x) => x.uid === p.uid);
    const vide = vierge(p);
    if (i >= 0) persos[i] = p; else if (!vide) persos.unshift(p);
    if (!ecrire(CLE, persos)) message = "Ce navigateur refuse l'enregistrement. Exportez votre fichier avant de fermer la page.";
    const a = lire(CLE_ACTIF, {}); a[p.ed] = p.uid; ecrire(CLE_ACTIF, a);
  };
  const ouvrir = (ed) => {
    const id = lire(CLE_ACTIF, {})[ed];
    p = persos.find((x) => x.uid === id && x.ed === ed) || persos.find((x) => x.ed === ed) || neuf(ed);
  };

  /* ------------------------------------------------ Rendu : briques */
  const rang = (k, mode, opts = {}) => {
    const v = mode === 'x' ? val(p, k) : mode === 'f' ? creation(p, k) : creation(p, k) - (p.f[k] || 0);
    if (k === 'h:Génération') opts = { ...opts, bloque: !maxiHistGen(p), note: p.gen ? `${p.gen}e accordée par le Conteur` : maxiHistGen(p) < 5 ? `Limite de la table : ${maxiHistGen(p)}` : '' };
    if (APPARITION[k] && annee(p) && annee(p) < APPARITION[k]) opts = { ...opts, note: `Anachronique en ${annee(p)}` };
    const m = opts.max || maxi(k), nom = opts.nom || nomTrait(p, k);
    const fixe = mode === 'f' ? depart(p, k) + (p.b[k] || 0) : 0;
    const boutons = Array.from({ length: m }, (_, i) => `<button type="button" class="pt${i < v ? ' p' : ''}${mode === 'f' && i >= fixe && i < v ? ' plus' : ''}" data-act="point" data-k="${esc(k)}" data-n="${i + 1}" data-mode="${mode}" aria-label="${esc(nom)} : ${i + 1}" ${opts.bloque ? 'disabled' : ''}></button>`).join('');
    return `<div class="rang"><span class="rn">${esc(nom)}${opts.note ? `<small>${opts.note}</small>` : ''}</span><span class="pts" role="group" aria-label="${esc(nom)}, ${v} sur ${m}">${boutons}</span></div>`;
  };
  const bloc = (titre, tete, corps) => `<section class="cc-bloc"><header><h3>${titre}</h3>${tete || ''}</header>${corps}</section>`;
  const reste = (n, mot = 'à répartir') => `<span class="reste${n === 0 ? ' fini' : n < 0 ? ' trop' : ''}">${n === 0 ? 'Complet' : n < 0 ? `${-n} de trop` : `${n} ${mot}`}</span>`;
  const champ = (k, titre, liste, aide) => `<label class="champ">${titre}<input type="text" id="f-${k}" data-champ="${k}" value="${esc(p[k])}" ${liste ? `list="l-${k}"` : ''} autocomplete="off">${liste ? `<datalist id="l-${k}">${liste.map((x) => `<option value="${esc(x)}">`).join('')}</datalist>` : ''}${aide ? `<small>${aide}</small>` : ''}</label>`;
  const zoneTexte = (k, titre, aide) => `<label class="champ">${titre}<textarea id="f-${k}" data-champ="${k}" rows="4">${esc(p[k])}</textarea>${aide ? `<small>${aide}</small>` : ''}</label>`;
  const choix = (k, titre, opts, vide) => `<label class="champ">${titre}<select id="s-${k}" data-choix="${k}">${vide ? `<option value="">${vide}</option>` : ''}${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(p[k]) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const compteurs = (noms, pre, q) => { const c = compte(p, pre, noms); return `<p class="compteurs">${Object.entries(q).sort((a, b) => b[0] - a[0]).map(([n, m]) => `<span class="${(c[n] || 0) === m ? 'fini' : (c[n] || 0) > m ? 'trop' : ''}">À ${n} : <b>${c[n] || 0} sur ${m}</b></span>`).join('')}</p>`; };

  /* ------------------------------------------------ Rendu : étapes */
  const vues = {
    depart: () => {
      const miens = persos.filter((x) => x.ed === p.ed);
      return `<h2>Par où commencer ?</h2>
      <div class="cc-actions"><button type="button" class="btn" data-act="neuf">Partir d'une page blanche</button><button type="button" class="btn sec" data-act="hasard" ${auChoix().length ? '' : 'disabled'}>Tirer un vampire au hasard</button><label class="btn sec fichier">Importer un fichier<input type="file" id="importer" accept=".json,application/json"></label></div>
      ${blocTable()}
      ${miens.length ? `<h3>Vos personnages, ${E.EDITIONS[p.ed].nom}</h3><div class="cc-persos">${miens.map((x) => `<article class="${x.uid === p.uid ? 'actif' : ''}"><span class="emb">${E.embleme(E.clan[x.clan]?.signe)}</span><div><b>${esc(x.nom) || 'Sans nom'}</b><span>${E.clan[x.clan]?.nom[x.ed] || 'Clan à choisir'}${x.concept ? `, ${esc(x.concept)}` : ''}</span></div><div class="acts">${aSupprimer === x.uid ? `<button type="button" class="btn" data-act="supprimer" data-uid="${x.uid}">Confirmer</button><button type="button" class="btn sec" data-act="garder">Garder</button>` : `<button type="button" class="btn sec" data-act="ouvrir" data-uid="${x.uid}">Ouvrir</button><button type="button" class="btn sec" data-act="demander" data-uid="${x.uid}" aria-label="Supprimer ${esc(x.nom) || 'ce personnage'}">Supprimer</button>`}</div></article>`).join('')}</div>` : ''}
      <h3>Portraits prêts à jouer</h3><p>Chacun remplit toute la fiche. Vous pouvez ensuite tout modifier.</p>
      <div class="cc-portraits">${E.portraits.filter((m) => clanPermis(p, m.clan)).map((m) => `<button type="button" data-act="portrait" data-id="${m.id}"><span class="emb">${E.embleme(E.clan[m.clan].signe)}</span><b>${m.nom}</b><i>${E.clan[m.clan].nom[p.ed]}</i><span>${m.txt}</span></button>`).join('')}</div>`;
    },

    clan: () => {
      const c = E.clan[p.clan];
      const arch = E.archetypes.map(([n]) => [n, n]);
      const aide = (n) => E.archetypes.find((a) => a[0] === n)?.[1] || '';
      let h = `<h2>Clan et concept</h2><div class="cc-clans" role="radiogroup" aria-label="Clan">${E.clansDe(p.ed).filter((x) => clanPermis(p, x.id)).map((x) => `<button type="button" role="radio" aria-checked="${x.id === p.clan}" data-act="clan" data-id="${x.id}">${E.embleme(x.signe)}<b>${x.nom[p.ed]}</b></button>`).join('')}</div>`;
      if (c) h += `<div class="cc-clan"><h3>${c.nom[p.ed]}, ${c.surnom[p.ed]}</h3><p>${c.pitch}</p><p><strong>Disciplines :</strong> ${c.d[p.ed] ? c.d[p.ed].map((d) => E.disc[d].nom[p.ed]).join(', ') : c.id === 'sangclair' ? "l'alchimie du sang clair" : 'au choix'}</p><p><strong>${p.ed === 5 ? 'Fléau' : 'Faiblesse'} :</strong> ${c.f[p.ed]}</p>${p.ed === 5 ? `<p><strong>Compulsion :</strong> ${c.c}</p>` : ''}</div>`;
      h += `<div class="cc-champs">${champ('concept', 'Concept', E.concepts, 'Qui était cette personne avant l\'Étreinte ?')}`;
      if (p.ed !== 5) h += `<div>${choix('nature', 'Nature', arch, 'Choisir')}<small class="aide">${aide(p.nature)}</small></div><div>${choix('attitude', 'Attitude', arch, 'Choisir')}<small class="aide">${aide(p.attitude)}</small></div>`;
      else if (p.clan !== 'sangclair') h += choix('age', 'Âge', Object.entries(R(p).ages).filter(([k]) => p.gen || agePermis(p, k) || k === p.age).map(([k, a]) => [k, `${a.nom}, ${a.gen}, ${a.xp} d'expérience`]));
      if (p.clan !== 'sangclair') h += choixGen();
      h += '</div>';
      if (p.ed === 5 && p.clan !== 'sangclair') {
        const pr = pred(p);
        h += `<h3>Style de prédation</h3><div class="cc-preds" role="radiogroup" aria-label="Style de prédation">${E.predateurs.map((x) => { const non = x.interdit?.includes(p.clan); return `<button type="button" role="radio" aria-checked="${x.id === p.pred}" data-act="pred" data-id="${x.id}" ${non ? 'disabled' : ''}><b>${x.nom}</b><span>${non ? 'Interdit à ce clan.' : x.txt}</span></button>`; }).join('')}</div>`;
        if (pr) {
          const ds = pr.disc.filter((d) => !pr.restr?.[d] || pr.restr[d].includes(p.clan));
          h += `<div class="cc-champs">${choix('predDisc', 'Point de discipline offert', ds.map((d) => [d, E.disc[d].nom[5]]), 'Choisir')}${choix('predSpe', 'Spécialité offerte', pr.spe.map((s, i) => [i, s]))}</div><p class="note">Ce style donne aussi : ${[pr.hum ? `Humanité ${pr.hum > 0 ? '+1' : '−1'}` : '', pr.ps ? 'Puissance du sang +1' : '', ...pr.plus].filter(Boolean).join(', ')}.</p>`;
        }
      }
      return h;
    },

    attributs: () => {
      const r = R(p);
      if (p.ed === 5) {
        const tous = Object.values(r.attributs).flat();
        return `<h2>Attributs</h2><p>Un Attribut à 4, trois à 3, quatre à 2 et un seul à 1.</p>${compteurs(tous, 'a:', r.repartAttr)}<div class="cc-g3">${groupesA(p).map(([g, n]) => bloc(g, '', n.map((x) => rang('a:' + x, 'b', { max: 4 })).join(''))).join('')}</div>`;
      }
      return `<h2>Attributs</h2><p>Choisissez le groupe qui reçoit 7 points, celui qui en reçoit 5, puis 3. Chaque Attribut part de 1.</p><div class="cc-g3">${groupesA(p).map(([g, n], i) => bloc(g, prio('prioA', i, r.ptsAttr) + reste(r.ptsAttr[p.prioA[i]] - sommeG(p, 'a:', n)), n.map((x) => rang('a:' + x, 'b', { bloque: laid(p, 'a:' + x), note: laid(p, 'a:' + x) ? 'Nosferatu' : '' })).join(''))).join('')}</div>`;
    },

    capacites: () => {
      const r = R(p);
      if (p.ed === 5) {
        const tous = Object.values(r.capacites).flat(), q = r.reparts[p.repart].q;
        return `<h2>Compétences</h2><div class="cc-champs">${choix('repart', 'Répartition', Object.entries(r.reparts).map(([k, x]) => [k, x.nom]))}${champ('specialites', 'Spécialités', null, 'Une de votre choix, plus une en Artisanat, Érudition, Représentation et Sciences si vous les avez.')}</div>${compteurs(tous, 'c:', q)}<div class="cc-g3">${groupesC(p).map(([g, n]) => bloc(g, '', n.map((x) => rang('c:' + x, 'b', { max: 4 })).join(''))).join('')}</div>`;
      }
      return `<h2>Capacités</h2><p>13, 9 et 5 points selon vos priorités. Rien au-dessus de 3 pour l'instant. Vous pourrez aller plus haut avec les points de bonus.</p><div class="cc-g3">${groupesC(p).map(([g, n], i) => bloc(g, prio('prioC', i, r.ptsCap) + reste(r.ptsCap[p.prioC[i]] - sommeG(p, 'c:', n)), n.map((x) => rang('c:' + x, 'b', { max: 3 })).join(''))).join('')}</div>${p.ed !== 1 ? `<div class="cc-champs">${champ('specialites', 'Spécialités', null, 'Une par trait à 4 ou plus.')}</div>` : ''}`;
    },

    disciplines: () => {
      const r = R(p);
      if (!p.clan) return '<h2>Disciplines</h2><p class="note">Choisissez d\'abord un clan.</p>';
      const ds = discOuvertes(p);
      if (p.ed === 5) {
        if (p.clan === 'sangclair') return `<h2>Disciplines</h2><p>Les Sang-clair n'ont pas de discipline à la création. L'Atout « Alchimiste » ouvre l'alchimie du sang clair : ajoutez-la ensuite avec l'expérience.</p>`;
        const affich = (k) => `<div class="cc-pouvoirs"><h4>${E.disc[k].nom[5]} ${points(val(p, 'd:' + k))}</h4>${(p.pouvoirs[k] || []).map((i, j) => `<label class="champ"><span class="sr">Pouvoir ${j + 1} de ${E.disc[k].nom[5]}</span><select id="p-${k}-${j}" data-pouvoir="${k}" data-j="${j}"><option value="-1">Choisir un pouvoir</option>${E.disc[k].p[5].map((q, idx) => (q[0] <= j + 1 ? `<option value="${idx}" ${idx === i ? 'selected' : ''} ${idx !== i && p.pouvoirs[k].includes(idx) ? 'disabled' : ''}>${q[0]}. ${q[1]}${q[3] ? ` (avec ${q[3]})` : ''}</option>` : '')).join('')}</select>${i >= 0 ? `<small>${E.disc[k].p[5][i][2]}</small>` : ''}</label>`).join('')}</div>`;
        return `<h2>Disciplines</h2><p>Deux disciplines du clan : l'une à 2, l'autre à 1.${p.predDisc ? ` Votre style de prédation ajoute un point en ${E.disc[p.predDisc].nom[5]}, déjà compté.` : ''}</p><div class="cc-g2">${bloc('Points', '', ds.map((d) => rang('d:' + d, 'b', { max: 3 })).join(''))}<div>${bloc('Pouvoirs', '', L5(p).map(affich).join('') || '<p>Placez vos points pour choisir vos pouvoirs.</p>')}</div></div>`;
      }
      return `<h2>Avantages</h2><div class="cc-g3">${bloc('Disciplines', reste(r.ptsDisc - somme(p.b, 'd:')), ds.map((d) => rang('d:' + d, 'b')).join(''))}${bloc('Historiques', reste(r.ptsHist - somme(p.b, 'h:')), r.historiques.map((h) => rang('h:' + h, 'b')).join(''))}${bloc('Vertus', reste(r.ptsVertus - somme(p.b, 'v:')), r.vertus.map((v) => rang('v:' + v, 'b')).join('') + `<p class="calc">Humanité <b>${depart(p, 'u')}</b><br>Volonté <b>${depart(p, 'w')}</b></p><p><button type="button" class="btn sec" data-act="sang">Tirer la réserve de sang : ${p.sang0}</button></p>`)}</div>`;
    },

    bonus: () => {
      const r = R(p), c = r.coutBonus, m = bonusTotal(p) - bonusPris(p);
      const ds = p.clan ? discOuvertes(p) : [];
      return `<h2>Points de bonus</h2><p>${r.bonus} points à placer où vous voulez, sans les limites des étapes précédentes. Ceux que vous ajoutez ici ont un cœur clair.</p><p class="barre">${reste(m)}<label>Défauts joués à table<select data-choix="defauts" id="s-defauts">${Array.from({ length: r.maxDefauts + 1 }, (_, i) => `<option value="${i}" ${p.defauts === i ? 'selected' : ''}>${i ? `+${i} point${i > 1 ? 's' : ''}` : 'aucun'}</option>`).join('')}</select></label></p>
      <div class="cc-g3">${groupesA(p).map(([g, n]) => bloc(g, `<span class="cout">${c.a} par point</span>`, n.map((x) => rang('a:' + x, 'f', { bloque: laid(p, 'a:' + x) })).join(''))).join('')}${groupesC(p).map(([g, n]) => bloc(g, `<span class="cout">${c.c} par point</span>`, n.map((x) => rang('c:' + x, 'f')).join(''))).join('')}${bloc('Disciplines', `<span class="cout">${c.d} par point</span>`, ds.map((d) => rang('d:' + d, 'f')).join('') || '<p>Choisissez un clan.</p>')}${bloc('Historiques', `<span class="cout">${c.h} par point</span>`, r.historiques.map((h) => rang('h:' + h, 'f')).join(''))}${bloc('Vertus et le reste', `<span class="cout">${c.u === c.w ? `Vertu ${c.v}, reste ${c.w}` : `Vertu ${c.v}, Humanité ${c.u}, Volonté ${c.w}`}</span>`, r.vertus.map((v) => rang('v:' + v, 'f')).join('') + rang('w', 'f') + rang('u', 'f'))}</div>`;
    },

    avantages: () => {
      const r = R(p), pr = p.clan !== 'sangclair' && pred(p);
      return `<h2>Avantages et Handicaps</h2>${pr ? `<p class="note">En plus, grâce à votre style de prédation : ${pr.plus.join(', ')}.</p>` : ''}<div class="cc-g2">${bloc('Avantages', reste(ptsAtouts(p) - somme(p.b, 't:')), r.atouts.map(([n, m]) => rang('t:' + n, 'b', { max: m })).join(''))}${bloc('Handicaps', reste(ptsHandi(p) - somme(p.b, 'k:')), r.handicaps.map(([n, m]) => rang('k:' + n, 'b', { max: m })).join(''))}</div>`;
    },

    identite: () => `<h2>Identité</h2><div class="cc-champs">${champ('nom', 'Nom du personnage')}${champ('joueur', 'Nom du joueur ou de la joueuse')}${champ('chronique', 'Chronique')}${champ('pere', 'Père ou Mère vampirique')}${champ('refuge', 'Refuge')}${champ('but', 'Ambition')}</div><p><button type="button" class="btn sec" data-act="nom">Proposer un nom</button></p>${blocDates()}<div class="cc-g2">${p.ed === 5 ? zoneTexte('convictions', 'Convictions', 'Une à trois règles que le personnage refuse d\'enfreindre.') + zoneTexte('attaches', 'Attaches', 'Le mortel qui incarne chaque Conviction.') : ''}${zoneTexte('apparence', 'Apparence et manières')}${zoneTexte('notes', 'Histoire et notes')}</div>`,

    evolution: () => {
      const solde = xpTotal(p) - xpPris(p);
      const ligne = (k) => { const c = cout(p, k); return `<div class="rang"><span class="rn">${esc(nomTrait(p, k))}</span>${points(val(p, k), Math.max(maxi(k), plafond(p, k)))}${c === null ? '<span class="cout">au plus haut</span>' : `<button type="button" class="btn sec mini" data-act="acheter" data-k="${esc(k)}" ${c > solde ? 'disabled' : ''} aria-label="Augmenter ${esc(nomTrait(p, k))} pour ${c} points">${c} XP</button>`}</div>`; };
      const discs = E.disciplines.filter((d) => d.nom[p.ed] && (d.id !== 'alchimie' || p.clan === 'sangclair') && !(p.clan === 'sangclair' && d.id !== 'alchimie') && (discPermise(p, d.id) || val(p, 'd:' + d.id)));
      const clan = discDuClan(p) || [];
      discs.sort((a, b) => clan.includes(b.id) - clan.includes(a.id));
      return `<h2>Expérience</h2><p class="solde"><b>${solde}</b> à dépenser <span>${xpTotal(p)} reçus, ${xpPris(p)} dépensés</span></p>
      <div class="cc-g2">${bloc('Ajouter une séance', '', `<form data-act-form="gain" class="cc-gain"><label class="champ">Points<input type="number" id="g-n" min="-50" max="200" value="3" required></label><label class="champ">Séance<input type="text" id="g-m" placeholder="Le bal du Prince"></label><button class="btn">Ajouter</button></form>${p.gains.length ? `<ul class="journal">${p.gains.map((g, i) => `<li><b>${g.n > 0 ? '+' : ''}${g.n}</b><span>${esc(g.m) || 'Séance'}${g.d ? ` <small>${g.d.split('-').reverse().join('/')}</small>` : ''}</span><button type="button" class="btn sec mini" data-act="ote-gain" data-i="${i}" aria-label="Retirer ce gain">Retirer</button></li>`).join('')}</ul>` : ''}`)}
      ${bloc('Achats', p.x.length ? '<button type="button" class="btn sec mini" data-act="annuler">Annuler le dernier</button>' : '', p.x.length ? `<ul class="journal">${[...p.x].reverse().map((a) => `<li><b>${a.c}</b><span>${esc(nomTrait(p, a.k))} passe à ${a.n}</span></li>`).join('')}</ul>` : '<p>Aucun achat pour le moment.</p>')}</div>
      <div class="cc-g3">${groupesA(p).map(([g, n]) => bloc(g, '', n.map((x) => ligne('a:' + x)).join(''))).join('')}${groupesC(p).map(([g, n]) => bloc(g, '', n.map((x) => ligne('c:' + x)).join(''))).join('')}${bloc('Disciplines', '', discs.map((d) => ligne('d:' + d.id)).join(''))}${p.ed === 5 ? bloc('Avantages', '', R(p).atouts.map(([n]) => ligne('t:' + n)).join('')) + bloc('Sang', '', ligne('ps')) : bloc('Vertus et le reste', '', R(p).vertus.map((v) => ligne('v:' + v)).join('') + ligne('w') + (R(p).xp.u ? ligne('u') : ''))}</div>`;
    },

    fiche: () => {
      const m = etapes(p).flatMap(([, , f]) => f().filter(Boolean));
      return `<div class="cc-actions sans-impression"><button type="button" class="btn" data-act="imprimer">Imprimer ou enregistrer en PDF</button><button type="button" class="btn sec" data-act="png">Image PNG</button><button type="button" class="btn sec" data-act="json">Fichier de sauvegarde</button><button type="button" class="btn sec" data-act="foundry">Foundry VTT</button></div>${E.aideFoundry(p.ed, 'vampire')}${m.length ? `<p class="note sans-impression">Il manque encore : ${m.join(', ')}.</p>` : ''}<p class="sans-impression">En jeu, touchez les cases de sang, de Soif, de Volonté et de Santé pour les cocher.</p>${fiche()}`;
    },
  };
  const effetDates = () => { const d = dates(p); return [d.age !== null && `Corps de ${ans(d.age)}`, d.nonVie !== null && `${ans(d.nonVie)} de non-vie`].filter(Boolean).join(', ') || "L'âge du corps et les années de non-vie se calculent ici."; };
  const effetLieu = () => (lieu(p) ? `${E.enBref(lieu(p), annee(p))}<a href="${E.lienMonde(lieu(p), annee(p))}">Lire la situation politique</a>` : '');
  const blocDates = () => {
    const an = table(p)?.annee;
    const nombre = (k, titre) => `<label class="champ">${titre}<input type="text" inputmode="numeric" maxlength="4" id="f-${k}" data-champ="${k}" value="${esc(p[k])}" autocomplete="off"></label>`;
    const fixe = E.lieu(table(p)?.lieu);
    return `<h3>Lieu et dates</h3><div class="cc-champs">${fixe ? `<label class="champ">Lieu de la campagne<input type="text" value="${fixe.nom}" disabled><small>Fixé par votre table.</small></label>` : `<label class="champ">Lieu de la campagne<select id="f-lieu" data-lieu>${E.optionsLieux(p.lieu)}</select></label>`}${an ? `<label class="champ">Année de la campagne<input type="text" value="${an}" disabled><small>Fixée par votre table.</small></label>` : nombre('annee', 'Année de la campagne')}${nombre('naissance', 'Année de naissance')}${nombre('etreinte', "Année de l'Étreinte")}</div><p id="effet-dates" role="status">${effetDates()}</p><p id="effet-lieu" role="status">${effetLieu()}</p>`;
  };
  const blocTable = () => {
    const code = tableActive(p.ed), t = code ? E.lireTable(code) : null;
    if (!t) return `<section class="cc-table"><h3>Votre MJ vous a donné un code ?</h3><p>Entrez-le ici : le créateur ne vous proposera que ce qui est autorisé à sa table.</p><form class="tm-relire" id="form-table"><label>Code de table<input type="text" id="code-table" autocomplete="off" spellcheck="false" maxlength="20" placeholder="XXXX-XXXX"></label><button class="btn">Rejoindre la table</button></form><p><a href="table.html">Vous êtes MJ ? Créez un code</a></p></section>`;
    const autre = p.table !== code && !vierge(p);
    return `<section class="cc-table"><h3>Table <span>${t.code}</span></h3>${E.resumeTable(t)}<div class="cc-boutons">${autre ? `<button type="button" class="btn" data-act="rattacher">Appliquer à ${esc(p.nom) || 'ce personnage'}</button>` : ''}<button type="button" class="btn sec" data-act="quitter-table">Quitter cette table</button></div></section>`;
  };
  const choixGen = () => {
    const l = gensPermises(p);
    if (p.gen && !l.includes(p.gen)) l.push(p.gen);
    if (!l.length) return '';
    const effet = (g) => { const x = E.generations[p.ed][g]; return p.ed === 5 ? `Puissance du sang ${x[0]} à ${x[1]}` : `traits jusqu'à ${x[0]}, ${x[1]} points de sang`; };
    const defaut = p.ed === 5 ? "Selon l'âge" : "Selon l'Historique, de la 13e à la 8e";
    return `<div>${choix('gen', 'Génération', [[0, defaut], ...l.map((g) => [g, `${g}e, ${effet(g)}`])])}<small class="aide">${p.gen ? (p.ed === 5 ? "La V5 n'a pas de barème de création pour les Anciens : voyez l'expérience avec votre Conteur." : 'À la création, rien ne dépasse 5. Les niveaux au-dessus se prennent avec l\'expérience.') : `De la ${l[0]}e à la ${l[l.length - 1]}e, il faut l'accord du Conteur.`}</small></div>`;
  };
  const prio = (k, i, pts) => `<label class="prio"><span class="sr">Points du groupe</span><select data-prio="${k}" data-i="${i}" id="${k}-${i}">${pts.map((n, j) => `<option value="${j}" ${p[k][i] === j ? 'selected' : ''}>${n} points</option>`).join('')}</select></label>`;

  /* ------------------------------------------------ Fiche */
  const cases = (n, plein, act, extra = '') => `<span class="cases">${Array.from({ length: n }, (_, i) => `<button type="button" class="${i < plein ? 'p' : ''}" data-act="${act}" data-n="${i + 1}" aria-label="${i + 1}" ${extra}></button>`).join('')}</span>`;
  const NIV = ['', 'superficiel ou contondant', 'létal ou aggravé', 'aggravé'];
  const pistes = (n, etat, act) => Array.from({ length: n }, (_, i) => { const s = etat?.[i] || 0; return `<button type="button" class="dg s${s}" data-act="${act}" data-n="${i}" aria-label="Case ${i + 1}${s ? `, ${NIV[s]}` : ''}"></button>`; });
  const ligneF = (nom, k) => { const v = val(p, k), m = Math.max(5, v); return `<div class="lf${v ? '' : ' zero'}"><span>${esc(nom)}</span>${points(v, m)}</div>`; };
  function fiche() {
    const r = R(p), c = E.clan[p.clan], v5 = p.ed === 5, j = p.jeu, pr = v5 && p.clan !== 'sangclair' && pred(p);
    const id = [['Joueur', p.joueur], ['Chronique', p.chronique], ['Concept', p.concept], ...(v5 ? [['Prédateur', pr?.nom], ['Ambition', p.but]] : [['Nature', p.nature], ['Attitude', p.attitude]]), ['Génération', generation(p).replace(' génération', '')], ['Père ou Mère', p.pere], ['Refuge', p.refuge], ['Campagne', [E.lieu(lieu(p))?.nom, dates(p).a].filter(Boolean).join(', ')], ['Étreinte', dates(p).e && `${dates(p).e}${dates(p).age !== null ? `, à ${ans(dates(p).age)}` : ''}`], ['Non-vie', dates(p).nonVie !== null && ans(dates(p).nonVie)]];
    const groupe = (gs, pre) => `<div class="f3">${gs.map(([g, n]) => `<div><h4>${g}</h4>${n.map((x) => ligneF(x, pre + x)).join('')}</div>`).join('')}</div>`;
    const discs = L5(p);
    const listeT = (noms, pre) => noms.filter((n) => val(p, pre + n)).map((n) => ligneF(n, pre + n)).join('');
    const nS = sante(p), nV = volonte(p), nH = humanite(p);
    const etatSante = v5
      ? `<div class="bloc-f"><h4>Santé</h4><span class="cases dgs">${pistes(nS, j.sante, 'sante').join('')}</span></div><div class="bloc-f"><h4>Volonté</h4><span class="cases dgs">${pistes(nV, j.volontes, 'volontes').join('')}</span></div><div class="bloc-f"><h4>Soif</h4>${cases(5, j.soif ?? 1, 'soif')}</div><div class="bloc-f"><h4>Humanité ${nH}</h4><span class="cases hum">${Array.from({ length: 10 }, (_, i) => `<button type="button" class="${i < nH ? 'p' : i >= 10 - (j.souillures || 0) ? 'tache' : ''}" data-act="souillure" data-n="${10 - i}" aria-label="${i < nH ? `Humanité ${i + 1}` : `Souillure ${10 - i}`}" ${i < nH ? 'disabled' : ''}></button>`).join('')}</span></div><div class="bloc-f"><h4>Puissance du sang</h4>${points(val(p, 'ps'), val(p, 'ps') > 5 ? 10 : 5)}</div>`
      : `<div class="bloc-f"><h4>Humanité</h4>${points(nH, 10)}</div><div class="bloc-f"><h4>Volonté</h4>${points(nV, 10)}${cases(10, j.volonte ?? nV, 'volonte')}</div><div class="bloc-f"><h4>Réserve de sang, ${reserve(p)} au plus, ${G(p)[2]} par tour</h4>${cases(reserve(p), j.sang ?? p.sang0, 'sangj')}</div>`;
    const lignesSante = v5 ? '' : `<div><h4>Santé</h4>${r.sante.map(([n, m], i) => `<div class="lf sante"><span>${n}</span><em>${m === null ? '' : m === 0 ? '0' : '−' + -m}</em>${pistes(7, j.sante, 'sante')[i]}</div>`).join('')}</div>`;
    const pouv = discs.map((d) => {
      const D = E.disc[d], n = val(p, 'd:' + d);
      const l = v5 ? (p.pouvoirs[d] || []).filter((i) => i >= 0).map((i) => D.p[5][i]).map(([, nom, t]) => [nom, '', t]) : D.p[p.ed].length === 1 ? [['', D.p[p.ed][0][1], D.p[p.ed][0][2]]] : [...D.p[p.ed].slice(0, n), ...(n > 5 ? [['Niveau 6 et plus', '', "Pouvoirs d'Ancien, à choisir avec le Conteur."]] : [])];
      return `<div class="pf"><h4>${D.nom[p.ed]} ${points(n, Math.max(5, n))}</h4>${l.map(([nom, jet, t]) => `<p>${nom ? `<b>${nom}.</b> ` : ''}${t}${jet ? ` <i>${jet}</i>` : ''}</p>`).join('')}</div>`;
    }).join('');
    const texte = (t, v) => (v?.trim() ? `<div class="tf"><h4>${t}</h4><p>${esc(v).replace(/\n/g, '<br>')}</p></div>` : '');
    const tete = (suite) => `<header class="f-tete marbre">${E.embleme(c?.signe)}<div><h2>${esc(p.nom) || 'Sans nom'}</h2><p>${c ? `${c.nom[p.ed]}, ${c.surnom[p.ed]}` : 'Clan à choisir'}</p></div><span>${suite || `Vampire, ${E.EDITIONS[p.ed].nom}${p.table ? `<br>Table ${p.table}` : ''}`}</span></header>`;
    return `<div class="fiche" id="fiche"><section class="feuille">${tete()}
      <dl class="f-id">${id.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v || '')}</dd></div>`).join('')}</dl>
      <h3>Attributs</h3>${groupe(groupesA(p), 'a:')}<h3>${v5 ? 'Compétences' : 'Capacités'}</h3>${groupe(groupesC(p), 'c:')}
      ${p.specialites || pr ? `<p class="spe"><b>Spécialités :</b> ${[esc(p.specialites), pr ? pr.spe[p.predSpe] : ''].filter(Boolean).join(', ')}</p>` : ''}
      <h3>Avantages</h3><div class="f3"><div><h4>Disciplines</h4>${discs.map((d) => ligneF(E.disc[d].nom[p.ed], 'd:' + d)).join('') || '<p>Aucune</p>'}</div>${v5 ? `<div><h4>Avantages</h4>${listeT(r.atouts.map((x) => x[0]), 't:')}</div><div><h4>Handicaps</h4>${listeT(r.handicaps.map((x) => x[0]), 'k:')}${pr ? `<p class="petit">Prédateur : ${pr.plus.join(', ')}</p>` : ''}</div>` : `<div><h4>Historiques</h4>${listeT(r.historiques, 'h:')}</div><div><h4>Vertus</h4>${r.vertus.map((v) => ligneF(v, 'v:' + v)).join('')}</div>`}</div>
      <div class="f-etat${v5 ? ' v5' : ''}"><div class="etats">${etatSante}</div>${lignesSante}</div></section>
      <section class="feuille">${tete('Pouvoirs et mémoire')}<div class="f2"><div><h3>Pouvoirs</h3>${pouv || '<p>Aucun pouvoir.</p>'}</div><div><h3>Malédiction</h3>${c ? `<p>${c.f[p.ed]}</p>${v5 ? `<p><b>Compulsion.</b> ${c.c}</p>` : ''}` : ''}${texte('Convictions', v5 ? p.convictions : '')}${texte('Attaches', v5 ? p.attaches : '')}${texte('Apparence', p.apparence)}${texte('Ambition', v5 ? '' : p.but)}${texte('Histoire et notes', p.notes)}<div class="tf"><h4>Expérience</h4><p>${xpTotal(p) - xpPris(p)} à dépenser, ${xpTotal(p)} reçus.</p></div><div class="lignes" aria-hidden="true"></div></div></div></section></div>`;
  }

  /* ------------------------------------------------ Rendu général */
  function rendre(haut) {
    const y = window.scrollY, actif = document.activeElement;
    const focus = zone.contains(actif) ? (actif.id ? `#${CSS.escape(actif.id)}` : actif.dataset?.act ? `[data-act="${actif.dataset.act}"]${['k', 'n', 'id', 'uid', 'mode'].filter((a) => actif.dataset[a]).map((a) => `[data-${a}="${CSS.escape(actif.dataset[a])}"]`).join('')}` : '') : '';
    ajusterPouvoirs(p);
    const L = etapes(p);
    if (!L.some((e) => e[0] === etape)) etape = 'depart';
    const i = L.findIndex((e) => e[0] === etape), c = E.clan[p.clan];
    zone.innerHTML = `<nav class="cc-etapes sans-impression" aria-label="Étapes"><ol>${L.map(([id, t, f]) => { const ok = p.clan && !['depart', 'evolution', 'fiche'].includes(id) && !f().filter(Boolean).length; return `<li><button type="button" data-act="etape" data-id="${id}" ${id === etape ? 'aria-current="step"' : ''} class="${ok ? 'ok' : ''}">${t}${ok ? '<span class="sr">, complet</span>' : ''}</button></li>`; }).join('')}</ol></nav>
      <div class="cc-corps${etape === 'fiche' || etape === 'depart' ? ' plein' : ''}"><div class="cc-main">${message ? `<p class="note" role="status">${esc(message)}</p>` : ''}${vues[etape]()}
      <div class="cc-pas sans-impression">${i > 0 ? `<button type="button" class="btn sec" data-act="etape" data-id="${L[i - 1][0]}">${L[i - 1][1]}</button>` : '<span></span>'}${i < L.length - 1 ? `<button type="button" class="btn" data-act="etape" data-id="${L[i + 1][0]}">${L[i + 1][1]}</button>` : ''}</div></div>
      <aside class="cc-cote marbre" aria-label="Résumé">${resume(c)}</aside></div>`;
    message = '';
    // Beaucoup de texte : la seconde feuille imprimée se resserre pour tenir sur une page.
    const f2 = zone.querySelector('.f2');
    if (f2) f2.style.setProperty('--serre', Math.max(.6, Math.min(1, ...[...f2.children].map((col) => Math.sqrt(1900 / (col.textContent.length + 45 * col.querySelectorAll('p, h3, h4').length))))).toFixed(2));
    const f1 = zone.querySelector('.feuille'); // idem pour la première quand les disciplines s'allongent
    if (f1) f1.style.setProperty('--rang', Math.max(...[...[...f1.querySelectorAll('.f3')].pop().children].map((col) => col.querySelectorAll('.lf').length)) > 6 ? '20px' : '26px');
    if (haut) { const t = zone.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--haut'), 10) || 64); if (window.scrollY > t) window.scrollTo(0, t); zone.querySelector('.cc-etapes [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); } else window.scrollTo(0, y);
    if (focus) zone.querySelector(focus)?.focus({ preventScroll: true });
  }
  const resume = (c) => `${E.embleme(c?.signe)}<b class="nom">${esc(p.nom) || 'Sans nom'}</b><span>${c ? c.nom[p.ed] : 'Clan à choisir'}${p.concept ? `, ${esc(p.concept)}` : ''}</span><dl><div><dt>Génération</dt><dd>${generation(p).replace(' génération', '')}</dd></div>${annee(p) ? `<div><dt>Année</dt><dd>${annee(p)}</dd></div>` : ''}<div><dt>Volonté</dt><dd>${volonte(p)}</dd></div><div><dt>Humanité</dt><dd>${humanite(p)}</dd></div>${p.ed === 5 ? `<div><dt>Santé</dt><dd>${sante(p)}</dd></div>` : `<div><dt>Sang</dt><dd>${p.sang0} sur ${reserve(p)}</dd></div>`}</dl>${manques(p, etape).length ? `<p>À cette étape, il reste : ${manques(p, etape).join(', ')}.</p>` : ''}`;
  const maj = (haut) => { sauver(); rendre(haut); };
  const petitResume = () => { const a = zone.querySelector('.cc-cote'); if (a) a.innerHTML = resume(E.clan[p.clan]); };

  /* ------------------------------------------------ Placer un point */
  function placer(k, n, mode) {
    const r = R(p), type = k[0];
    if (k === 'h:Génération') n = Math.min(n, maxiHistGen(p));
    if (mode === 'f') {
      const fixe = depart(p, k) + (p.b[k] || 0), actuel = p.f[k] || 0;
      if (fixe + actuel === n) n--;
      const voulu = Math.max(0, n - fixe), cu = r.coutBonus[type];
      const libre = bonusTotal(p) - bonusPris(p) + actuel * cu;
      p.f[k] = Math.min(voulu, Math.floor(libre / cu));
      if (!p.f[k]) delete p.f[k];
      return;
    }
    const d = depart(p, k), actuel = p.b[k] || 0;
    if (d + actuel === n) n--;
    let voulu = Math.max(0, n - d), libre = Infinity;
    if (p.ed !== 5) {
      const g = (gs, pts, pr, pre) => { const i = gs.findIndex(([, l]) => l.includes(k.slice(2))); return pts[p[pr][i]] - sommeG(p, pre, gs[i][1]); };
      if (type === 'a') libre = g(groupesA(p), r.ptsAttr, 'prioA', 'a:');
      if (type === 'c') libre = g(groupesC(p), r.ptsCap, 'prioC', 'c:');
      if (type === 'd') libre = r.ptsDisc - somme(p.b, 'd:');
      if (type === 'h') libre = r.ptsHist - somme(p.b, 'h:');
      if (type === 'v') libre = r.ptsVertus - somme(p.b, 'v:');
    } else {
      if (type === 't') libre = ptsAtouts(p) - somme(p.b, 't:');
      if (type === 'k') libre = ptsHandi(p) - somme(p.b, 'k:');
      if (type === 'd') libre = 3 - somme(p.b, 'd:');
    }
    voulu = Math.min(voulu, actuel + Math.max(0, libre));
    if (type === 'd' && p.ed === 5) voulu = Math.min(voulu, 2);
    if (voulu) p.b[k] = voulu; else delete p.b[k];
    // Un trait ne dépasse jamais 5, bonus compris
    if (p.f[k]) { p.f[k] = Math.min(p.f[k], maxi(k) - d - voulu); if (p.f[k] <= 0) delete p.f[k]; }
  }
  // Changer de génération : l'Historique, la Puissance du sang et les traits au-dessus du plafond suivent
  function ajusterGeneration() {
    const avant = p.x.length;
    if (p.gen) ['b', 'f'].forEach((m) => delete p[m]['h:Génération']);
    p.x = p.x.filter((a) => a.k !== 'ps' && a.n <= plafond(p, a.k));
    if (p.x.length < avant) message = 'La génération a changé : les achats devenus impossibles sont remboursés.';
  }
  // Changer un choix peut rendre des points illégaux : on rogne ce qui dépasse
  const rogner = (pre, noms, max) => { let trop = sommeG(p, pre, noms) - max; for (const n of [...noms].reverse()) while (trop > 0 && p.b[pre + n] > 0) { p.b[pre + n]--; trop--; } };
  function choisirClan(id) {
    p.clan = id;
    const ok = discOuvertes(p);
    ['b', 'f'].forEach((m) => Object.keys(p[m]).forEach((k) => { if (k[0] === 'd' && !ok.includes(k.slice(2))) delete p[m][k]; }));
    if (id === 'nosferatu') { delete p.b['a:Apparence']; delete p.f['a:Apparence']; }
    if (id === 'sangclair') { p.pred = p.predDisc = ''; Object.keys(p.b).forEach((k) => { if (k[0] === 'd') delete p.b[k]; }); }
    const pr = pred(p);
    if (pr?.interdit?.includes(id)) { p.pred = ''; p.predDisc = ''; }
    else if (pr?.restr?.[p.predDisc] && !pr.restr[p.predDisc].includes(id)) p.predDisc = '';
  }

  /* ------------------------------------------------ Exports */
  const fichier = (nom, href) => { const a = document.createElement('a'); a.href = href; a.download = nom; document.body.append(a); a.click(); a.remove(); };
  const nomFichier = () => E.norm(p.nom || 'vampire').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'vampire';
  const enFichier = (o, nom) => { const u = URL.createObjectURL(new Blob([JSON.stringify(o, null, 2)], { type: 'application/json' })); fichier(nom, u); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  // Description neutre du personnage, que foundry.js traduit pour le système voulu
  function pourFoundry(p) {
    const v5 = p.ed === 5, pr = v5 && p.clan !== 'sangclair' ? pred(p) : null, { a, n, e, age, nonVie } = dates(p), j = p.jeu, spe = pr?.spe[p.predSpe];
    return E.foundry({
      ed: p.ed, type: 'vampire', pnj: false, nom: p.nom, clan: p.clan, gen: numGen(p), v: (k) => val(p, k), pouvoirs: p.pouvoirs, predateur: pr,
      specialites: [p.specialites, spe].filter(Boolean).join(', '),
      sante: j.sante, volontes: j.volontes, volonte: j.volonte, sang: j.sang ?? p.sang0, soif: j.soif, souillures: j.souillures,
      humanite: humanite(p), volonteMax: volonte(p), santeMax: sante(p), xp: [xpTotal(p) - xpPris(p), xpTotal(p)],
      champs: { concept: p.concept, chronique: p.chronique, sire: p.pere, nature: p.nature, attitude: p.attitude, but: p.but, apparence: p.apparence, convictions: p.convictions, attaches: p.attaches, naissance: n ? String(n) : '', etreinte: e ? String(e) : '', ageCorps: age === null ? '' : String(age), ageReel: a && n && a >= n ? String(a - n) : '' },
      textes: [['Histoire et notes', p.notes]],
      notes: [['Joueur', p.joueur], ['Chronique', v5 ? '' : p.chronique], ['Ambition', v5 ? '' : p.but], ['Refuge', p.refuge], ['Campagne', [E.lieu(lieu(p))?.nom, a].filter(Boolean).join(', ')], ['Étreinte', v5 ? '' : [e, nonVie !== null && `${ans(nonVie)} de non-vie`].filter(Boolean).join(', ')], ['Expérience', v5 ? '' : `${xpTotal(p) - xpPris(p)} à dépenser sur ${xpTotal(p)}`]],
      meneur: [],
    });
  }
  async function enImage(b) {
    const f = document.getElementById('fiche');
    b.disabled = true; b.textContent = 'Préparation…';
    f.classList.add('export');
    try {
      if (!window.htmlToImage) throw new Error('module absent');
      await document.fonts.ready;
      const o = { pixelRatio: 2, backgroundColor: getComputedStyle(document.body).getPropertyValue('--papier') || '#fff', width: f.offsetWidth, height: f.offsetHeight, style: { margin: '0', position: 'static' } };
      await window.htmlToImage.toPng(f, o); // premier passage : charge polices et textures (Safari)
      fichier(`${nomFichier()}.png`, await window.htmlToImage.toPng(f, o));
    } catch (e) {
      message = "L'image n'a pas pu être créée. L'impression en PDF reste disponible.";
    }
    f.classList.remove('export');
    rendre();
  }

  /* ------------------------------------------------ Événements */
  const actions = {
    etape: (b) => { etape = b.dataset.id; aSupprimer = ''; rendre(true); },
    neuf: () => { p = neuf(p.ed); etape = 'clan'; maj(true); },
    hasard: () => { p = neuf(p.ed); remplir(p, auHasard(p.ed)); p.nom = `${pioche(PRENOMS)} ${pioche(NOMS)}`; etape = 'fiche'; maj(true); },
    portrait: (b) => { const m = E.portraits.find((x) => x.id === b.dataset.id); p = neuf(p.ed); remplir(p, m); p.nom = `${pioche(PRENOMS)} ${pioche(NOMS)}`; p.notes = m.txt; etape = 'fiche'; maj(true); },
    ouvrir: (b) => { p = persos.find((x) => x.uid === b.dataset.uid); etape = 'fiche'; maj(true); },
    rattacher: () => { p.table = tableActive(p.ed); etape = 'clan'; maj(true); },
    'quitter-table': () => { activerTable(p.ed, ''); p.table = ''; maj(); },
    demander: (b) => { aSupprimer = b.dataset.uid; rendre(); },
    garder: () => { aSupprimer = ''; rendre(); },
    supprimer: (b) => { persos = persos.filter((x) => x.uid !== b.dataset.uid); ecrire(CLE, persos); if (p.uid === b.dataset.uid) p = persos.find((x) => x.ed === p.ed) || neuf(p.ed); aSupprimer = ''; rendre(); },
    clan: (b) => { choisirClan(b.dataset.id); maj(); },
    pred: (b) => { const pr = E.predateurs.find((x) => x.id === b.dataset.id); p.pred = pr.id; p.predSpe = 0; const ds = pr.disc.filter((d) => !pr.restr?.[d] || pr.restr[d].includes(p.clan)); p.predDisc = ds.length === 1 ? ds[0] : ''; maj(); },
    point: (b) => { placer(b.dataset.k, +b.dataset.n, b.dataset.mode); maj(); },
    sang: () => { p.sang0 = 1 + Math.floor(Math.random() * 10); maj(); },
    nom: () => { p.nom = `${pioche(PRENOMS)} ${pioche(NOMS)}`; maj(); },
    acheter: (b) => { const k = b.dataset.k, c = cout(p, k); if (c !== null && c <= xpTotal(p) - xpPris(p)) { p.x.push({ k, n: val(p, k) + 1, c }); maj(); } },
    annuler: () => { p.x.pop(); maj(); },
    'ote-gain': (b) => { p.gains.splice(+b.dataset.i, 1); maj(); },
    imprimer: () => { const t = document.title; document.title = nomFichier(); window.print(); document.title = t; },
    png: (b) => enImage(b),
    json: () => enFichier(p, `${nomFichier()}.json`),
    foundry: () => enFichier(pourFoundry(p), `${nomFichier()}-foundry.json`),
    soif: (b) => compteur('soif', +b.dataset.n, 1), sangj: (b) => compteur('sang', +b.dataset.n, p.sang0), volonte: (b) => compteur('volonte', +b.dataset.n, volonte(p)), souillure: (b) => compteur('souillures', +b.dataset.n, 0),
    sante: (b) => cocher('sante', +b.dataset.n), volontes: (b) => cocher('volontes', +b.dataset.n),
  };
  const compteur = (k, n, d) => { p.jeu[k] = (p.jeu[k] ?? d) === n ? n - 1 : n; maj(); };
  const cocher = (k, i) => { const l = p.jeu[k] || []; while (l.length <= i) l.push(0); l[i] = (l[i] + 1) % (p.ed === 5 ? 3 : 4); p.jeu[k] = l; maj(); };

  zone.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) actions[b.dataset.act]?.(b); });
  zone.addEventListener('input', (e) => { const k = e.target.dataset.champ; if (k) { p[k] = e.target.value; sauver(); petitResume(); const d = document.getElementById('effet-dates'); if (d) { d.textContent = effetDates(); document.getElementById('effet-lieu').innerHTML = effetLieu(); } } });
  zone.addEventListener('change', (e) => {
    if ('lieu' in e.target.dataset) { p.lieu = +e.target.value; sauver(); document.getElementById('effet-lieu').innerHTML = effetLieu(); return; }
    const t = e.target, d = t.dataset;
    if (d.choix) {
      p[d.choix] = ['predSpe', 'defauts', 'gen'].includes(d.choix) ? +t.value : t.value;
      if (d.choix === 'gen' || d.choix === 'age') ajusterGeneration();
      if (d.choix === 'age') { rogner('t:', R(p).atouts.map((x) => x[0]), ptsAtouts(p)); rogner('k:', R(p).handicaps.map((x) => x[0]), ptsHandi(p)); }
      if (d.choix === 'defauts' && bonusPris(p) > bonusTotal(p)) { p.f = {}; message = 'Le total a baissé : les points de bonus sont à replacer.'; }
      maj();
    } else if (d.prio) {
      const l = p[d.prio], i = +d.i, n = +t.value, autre = l.indexOf(n);
      l[autre] = l[i]; l[i] = n;
      const [gs, pts, pre] = d.prio === 'prioA' ? [groupesA(p), R(p).ptsAttr, 'a:'] : [groupesC(p), R(p).ptsCap, 'c:'];
      gs.forEach(([, noms], j) => rogner(pre, noms, pts[l[j]]));
      maj();
    } else if (d.pouvoir) { p.pouvoirs[d.pouvoir][+d.j] = +t.value; maj(); } else if (t.id === 'importer' && t.files[0]) {
      t.files[0].text().then((s) => {
        let o = null;
        try { o = nettoyer(JSON.parse(s)); } catch (err) { /* fichier illisible */ }
        if (!o) { message = "Ce fichier n'est pas une sauvegarde de l'Élysium."; rendre(); return; }
        persos = persos.filter((x) => x.uid !== o.uid);
        p = o; etape = 'fiche'; sauver();
        if (E.ed() !== o.ed) E.choisirEdition(o.ed); else rendre(true);
      });
    }
  });
  zone.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'form-table') { rejoindre(document.getElementById('code-table').value); return; }
    const n = parseInt(document.getElementById('g-n').value, 10);
    if (!n) return;
    const j = new Date(), z = (x) => String(x).padStart(2, '0');
    p.gains.push({ n, m: document.getElementById('g-m').value.trim(), d: `${j.getFullYear()}-${z(j.getMonth() + 1)}-${z(j.getDate())}` });
    maj();
  });
  // Entrer un code ouvre une fiche vierge : les personnages d'une autre table ne changent pas
  function rejoindre(texte) {
    const t = E.lireTable(texte);
    if (!t) { message = "Ce code n'est pas valide. Vérifiez-le avec votre MJ."; rendre(true); return; }
    activerTable(t.ed, t.code);
    p = neuf(t.ed); p.table = t.code; etape = 'depart';
    message = `Vous avez rejoint la table ${t.code}. Le créateur suit maintenant ses règles.`;
    if (E.ed() !== t.ed) E.choisirEdition(t.ed); else rendre(true);
  }
  document.addEventListener('edition', (e) => { if (p.ed !== e.detail) { ouvrir(e.detail); if (etape !== 'fiche' || !p.clan) etape = 'depart'; } rendre(); });

  /* ------------------------------------------------ Démarrage */
  persos = (lire(CLE, []) || []).map(nettoyer).filter(Boolean);
  ouvrir(E.ed());
  const h = /^#clan-([a-z]+)$/.exec(location.hash);
  if (h && E.clan[h[1]]?.nom[E.ed()]) { p = neuf(E.ed()); choisirClan(h[1]); etape = 'clan'; history.replaceState(null, '', location.pathname + location.search); sauver(); }
  const ht = /^#table=([\w-]+)$/.exec(location.hash);
  if (ht) { history.replaceState(null, '', location.pathname + location.search); rejoindre(ht[1]); } else rendre();
  // Pour les tests depuis la console
  E.createur = { etat: () => p, manques: () => etapes(p).flatMap(([, , f]) => f().filter(Boolean)), val: (k) => val(p, k), bonus: () => [bonusPris(p), bonusTotal(p)], foundry: () => pourFoundry(p) };
})();

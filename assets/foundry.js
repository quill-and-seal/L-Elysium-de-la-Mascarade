/* ==========================================================
   Export vers Foundry VTT.
   V5 : système « World of Darkness 5e » (wod5e), acteurs vampire, ghoul et mortal.
   1re, 3e et V20 : système « World of Darkness 20th » (worldofdarkness), acteur PC.
   E.foundry(f) reçoit une description neutre du personnage et rend l'acteur à importer.
   f = { ed, type, pnj, nom, clan, gen, v(clé), specialites, sante, volontes, volonte, sang, soif, souillures,
         humanite, volonteMax, santeMax, xp, predateur, pouvoirs, champs, textes, meneur }
   ========================================================== */
(() => {
  'use strict';
  const E = window.ELYSIUM, { esc } = E;
  const CORE = '14.360';
  const SYSTEMES = { wod5e: '5.3.29', worldofdarkness: '7.7.1' };

  const ATTRIBUTS = { Force: 'strength', Dextérité: 'dexterity', Vigueur: 'stamina', Charisme: 'charisma', Manipulation: 'manipulation', Apparence: 'appearance', 'Sang-froid': 'composure', Perception: 'perception', Intelligence: 'intelligence', Astuce: 'wits', Résolution: 'resolve' };
  // La même capacité ne porte pas la même clé dans les deux systèmes : [20e, V5]
  const CAPACITES = {
    Animaux: ['animalken', 'animalken'], 'Armes à feu': ['firearms', 'firearms'], Artisanat: ['craft', 'craft'], Athlétisme: ['athletics', 'athletics'], Bagarre: ['brawl', 'brawl'], Bureaucratie: ['bureaucracy'], Comédie: ['acting'], Commandement: ['leadership', 'leadership'], Conduite: ['drive', 'drive'],
    'Connaissance de la rue': ['streetwise'], Droit: ['law'], Empathie: ['empathy', 'insight'], Érudition: ['academics', 'academics'], Esquive: ['dodge'], Étiquette: ['etiquette', 'etiquette'], 'Expérience de la rue': ['streetwise', 'streetwise'], Expression: ['expression'], Finances: ['finance', 'finance'], Furtivité: ['stealth', 'stealth'],
    Informatique: ['computer'], Intimidation: ['intimidation', 'intimidation'], Intuition: ['awareness'], Investigation: ['investigation', 'investigation'], Larcin: ['larceny', 'larceny'], Linguistique: ['linguistics'], Médecine: ['medicine', 'medicine'], Mêlée: ['melee', 'melee'], Musique: ['music'], Occultisme: ['occult', 'occult'],
    Persuasion: [null, 'persuasion'], Politique: ['politics', 'politics'], Réparations: ['repair'], Représentation: ['performance', 'performance'], Sciences: ['science', 'science'], Sécurité: ['security'], Subterfuge: ['subterfuge', 'subterfuge'], Survie: ['survival', 'survival'], Technologie: ['technology', 'technology'], Vigilance: ['alertness', 'awareness'],
  };
  const SANS_LIBELLE = ['acting', 'music', 'repair']; // le système 20e ne les connaît pas : notre nom français sert de libellé
  const DISCIPLINES = { animalisme: 'animalism', auspex: 'auspex', celerite: 'celerity', domination: 'dominate', force: 'fortitude', metamorphose: 'protean', neant: 'oblivion', occultation: 'obfuscate', presence: 'presence', puissance: 'potence', thaumaturgie: 'sorcery', alchimie: 'alchemy' };
  const VERTUS = { Conscience: 'conscience', 'Maîtrise de soi': 'selfcontrol', Courage: 'courage' };
  const MERITES = ['Beauté', 'Estomac de fer', 'Manducation', 'Résistance aux liens', 'Traqueur sanguin'];
  const RANGS = ['bruised', 'hurt', 'injured', 'wounded', 'mauled', 'crippled', 'incapacitated'];

  const html = (t) => (String(t || '').trim() ? `<p>${esc(String(t).trim()).replace(/\n/g, '<br>')}</p>` : '');
  const titres = (l) => l.filter(([, v]) => String(v || '').trim()).map(([t, v]) => `<h3>${t}</h3>${html(v)}`).join('');
  const compter = (l, n) => (l || []).filter((x) => x === n).length;
  const id = () => { const c = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'; return Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) => c[n % c.length]).join(''); };

  // « Mêlée (couteaux), Conduite : camions » devient une spécialité par capacité ; le reste part dans les notes
  function specialites(texte, noms) {
    const parCap = {}, reste = [];
    String(texte || '').split(/[,;\n](?![^(]*\))/).map((s) => s.trim()).filter(Boolean).forEach((s) => {
      const m = /^([^(:]+?)\s*[(:]\s*(.+?)\s*\)?$/.exec(s), n = m && noms.find((x) => E.norm(x) === E.norm(m[1]));
      if (n) (parCap[n] ??= []).push(m[2]); else reste.push(s);
    });
    return { parCap, reste: reste.join(', ') };
  }
  // « Manipulation + Occultisme, diff. 7 » : seuls les jets chiffrables deviennent des jets à lancer
  function jet(t) {
    const d = /diff\. (\d+)/.exec(t), difficulty = d ? +d[1] : /diff\./.test(t) ? -1 : 6;
    const m = /^(\p{L}+) \+ (\p{L}+(?: à feu)?)/u.exec(t);
    if (m && ATTRIBUTS[m[1]]) { const b = CAPACITES[m[2]]?.[0] || VERTUS[m[2]]; if (b) return { dice1: ATTRIBUTS[m[1]], dice2: b, difficulty, isrollable: true }; }
    if (/^(Jet de )?Volonté(?! contre)/.test(t) || /, Volonté diff\./.test(t)) return { dice1: 'willpower', dice2: '', difficulty, isrollable: true };
    return { dice1: '', dice2: '', difficulty: 0, isrollable: false };
  }

  const acteur = (f, systeme, type, system, items) => ({
    name: f.nom.trim() || 'Sans nom', type, system,
    prototypeToken: { name: f.nom.trim() || 'Sans nom', actorLink: !f.pnj },
    items: items.map((o, i) => ({ _id: o._id || id(), name: o.name, type: o.type, ...(o.img ? { img: o.img } : {}), system: o.system, effects: [], sort: (i + 1) * 1000, flags: {} })),
    effects: [], flags: {}, _stats: { coreVersion: CORE, systemId: systeme, systemVersion: SYSTEMES[systeme] },
  });

  /* ------------------------------------------------ V5 */
  function cinq(f) {
    const r = E.regles[5], c = E.clan[f.clan], items = [], noms = Object.values(r.capacites).flat(), spe = specialites(f.specialites, noms);
    const type = { vampire: 'vampire', goule: 'ghoul' }[f.type] || 'mortal';
    const piste = (max, l) => { const a = compter(l, 2), s = compter(l, 1); return { max, aggravated: a, superficial: s, value: max - a - s / 2 }; };
    const volontes = f.volontes || (Number.isFinite(f.volonte) ? Array(Math.max(0, f.volonteMax - f.volonte)).fill(1) : []);
    if (c && type === 'vampire') items.push({ name: c.nom[5], type: 'clan', system: { description: html(c.pitch), bane: html(c.f[5]) } });
    if (f.predateur) items.push({ name: f.predateur.nom, type: 'predatorType', system: { description: html(`${f.predateur.txt}\n${f.predateur.plus.join(', ')}`), dicepool: {} } });
    r.atouts.forEach(([n]) => { if (f.v('t:' + n)) items.push({ name: n, type: 'feature', system: { featuretype: MERITES.includes(n) ? 'merit' : 'background', points: f.v('t:' + n), description: '' } }); });
    r.handicaps.forEach(([n]) => { if (f.v('k:' + n)) items.push({ name: n, type: 'feature', system: { featuretype: 'flaw', points: f.v('k:' + n), description: '' } }); });
    const disciplines = {}, perdues = [];
    E.disciplines.filter((d) => d.nom[5] && f.v('d:' + d.id)).forEach((d) => {
      const n = f.v('d:' + d.id), k = DISCIPLINES[d.id];
      if (type === 'mortal') { perdues.push(`${d.nom[5]} ${n}`); return; }
      disciplines[k] = { value: n, visible: true, description: '', powers: [], selected: false };
      (f.pouvoirs?.[d.id] || []).filter((i) => i >= 0).map((i) => d.p[5][i]).forEach(([niveau, nom, t]) => items.push({ name: nom, type: 'power', system: { discipline: k, level: niveau, cost: 0, description: html(t), dicepool: {} } }));
    });
    const system = {
      locked: false,
      bio: { age: { trueage: f.champs.ageReel, apparent: f.champs.ageCorps }, dateof: { birth: f.champs.naissance, death: f.champs.etreinte }, history: '' },
      headers: { concept: f.champs.concept, chronicle: f.champs.chronique, ambition: f.champs.but, desire: '', touchstones: html(f.champs.attaches), tenets: html(f.champs.convictions), sire: f.champs.sire, generation: type === 'vampire' ? `${f.gen}e` : '' },
      exp: { value: f.xp?.[0] || 0, max: f.xp?.[1] || 0 },
      health: piste(f.santeMax, f.sante), willpower: piste(f.volonteMax, volontes),
      attributes: Object.fromEntries(Object.values(r.attributs).flat().map((n) => [ATTRIBUTS[n], { value: f.v('a:' + n), active: false }])),
      skills: Object.fromEntries(noms.map((n) => { const k = CAPACITES[n][1]; return [k, { value: f.v('c:' + n), active: false, description: '', macroid: '', bonuses: (spe.parCap[n] || []).map((s) => ({ source: s, value: 1, paths: [`skills.${k}`], displayWhenInactive: true })) }]; })),
      humanity: { value: f.humanite, stains: f.souillures || 0 },
      ...(type === 'vampire' ? { hunger: { value: f.soif ?? 1, max: 5 }, blood: { potency: f.v('ps'), generation: `${f.gen}e` } } : { hunger: { value: 0, max: 5 } }),
      disciplines,
      biography: titres(f.textes), appearance: html(f.champs.apparence),
      notes: titres([...f.notes, ['Autres spécialités', spe.reste], ['Disciplines', perdues.join(', ')]]), privatenotes: titres(f.meneur),
    };
    return acteur(f, 'wod5e', type, system, items);
  }

  /* ------------------------------------------------ 1re, 3e et V20 */
  const IMG = 'systems/worldofdarkness/assets/img/items/';
  const etat = (o) => ({ iscreated: true, isupdated: false, isactive: false, isvisible: true, isremovable: false, version: SYSTEMES.worldofdarkness, order: 0, itemuuid: '', ...o });
  const commun = { iscreated: true, isactive: false, isvisible: true, isremovable: true, order: 0, version: SYSTEMES.worldofdarkness, parentid: '', itemuuid: '', worldanvil: '', reference: '', description: '', details: '', property: [], bonuslist: [], placement: 'feature', level: '0', value: 0, max: 5 };
  const pouvoir = { ...commun, game: 'vampire', arttype: '', charmtype: '', category: '', dice1: '', dice2: '', secondaryabilityid: '', bonus: 0, difficulty: 0, isrollable: false, rollresult: 'power', spendwillpower: false, spendrage: false, spendgnosis: false, spendblood: false, spendglamour: false };
  function vingt(f) {
    const ed = f.ed, r = E.regles[ed], c = E.clan[f.clan], items = [], noms = Object.values(r.capacites).flat(), spe = specialites(f.specialites, [...noms, ...Object.values(r.attributs).flat()]);
    const boit = f.type === 'vampire', sang = boit || f.type === 'goule', gen = Math.min(16, Math.max(4, f.gen));
    // Le système tire le plafond des traits de la génération ; on ne descend jamais sous une valeur de la fiche
    const plafond = Math.max(5, boit ? { 7: 6, 6: 7, 5: 8, 4: 9 }[gen] || 5 : 5, ...['a:', 'c:', 'd:'].flatMap((p) => (p === 'a:' ? Object.values(r.attributs).flat() : p === 'c:' ? noms : E.disciplines.map((d) => d.id)).map((n) => f.v(p + n))));
    ['talent', 'skill', 'knowledge'].forEach((t, i) => Object.values(r.capacites)[i].forEach((n) => {
      const k = CAPACITES[n][0], v = f.v('c:' + n);
      items.push({ name: n, type: 'Ability', img: `${IMG}feature.svg`, system: { settings: etat({ alwaysspeciality: false, isfavorited: false, ismeleeweapon: k === 'melee', israngedeweapon: k === 'firearms', ispower: false }), id: k, reference: '', type: `wod.abilities.${t}`, label: SANS_LIBELLE.includes(k) ? n : `wod.abilities.${k}`, value: v, bonus: 0, total: v, max: plafond, speciality: (spe.parCap[n] || []).join(', '), description: '' } });
    }));
    const avantage = (n, k, label, v, o = {}, s = {}) => items.push({ name: n, type: 'Advantage', img: `${IMG}feature.svg`, system: { settings: etat({ usepermanent: true, usetemporary: false, useroll: true, ...s }), id: k, reference: '', type: 'wod.advantages.advantages', group: '', label: `wod.advantages.${label}`, permanent: v, temporary: 0, max: 10, roll: v, perturn: 0, bearing: 0, bearingtext: '', description: '', ...o } });
    avantage('Humanité', 'path', 'path.humanity', Math.min(10, f.humanite));
    avantage('Volonté', 'willpower', 'willpower', Math.min(10, f.volonteMax), { temporary: Math.min(10, f.volonte ?? f.volonteMax) }, { usetemporary: true, order: 1 });
    if (sang) {
      const g = (boit && E.generations[ed][f.gen]) || [5, 10, 1];
      avantage('Réserve de sang', 'bloodpool', 'bloodpool', 0, { temporary: Math.min(g[1], f.sang ?? g[1]), max: g[1], perturn: g[2], roll: 0 }, { usepermanent: false, usetemporary: true, useroll: false, order: 2 });
    }
    r.vertus.forEach((n, i) => avantage(n, VERTUS[n], `virtue.${VERTUS[n]}`, f.v('v:' + n), { group: 'virtue', max: Math.max(5, f.v('v:' + n)) }, { order: 3 + i }));
    r.historiques.forEach((n) => { const v = f.v('h:' + n); if (v) items.push({ name: n, type: 'Feature', img: `${IMG}feature.svg`, system: { ...commun, isrollable: false, type: 'wod.types.background', level: String(v), value: v, max: Math.max(5, v) } }); });
    E.disciplines.filter((d) => d.nom[ed] && f.v('d:' + d.id)).forEach((d) => {
      const n = f.v('d:' + d.id), l = d.p[ed], _id = id(), seul = l.length === 1;
      items.push({ _id, name: d.nom[ed], type: 'Power', img: `${IMG}mainpower_vampire.svg`, system: { ...pouvoir, type: 'wod.types.discipline', value: n, max: plafond, level: '0', description: seul ? html(`${l[0][2]}\n${l[0][1]}`) : '' } });
      if (!seul) l.slice(0, n).forEach(([nom, j, t], i) => items.push({ name: nom, type: 'Power', img: `${IMG}power_vampire.svg`, system: { ...pouvoir, ...jet(j), type: 'wod.types.disciplinepower', parentid: _id, level: String(i + 1), max: plafond, spendblood: /\bsang\b/i.test(j), spendwillpower: /\d Volonté/.test(j), description: html(j ? `${t}\n${j}` : t) } }));
    });
    const champ = (k, value) => [k, { label: `wod.bio.vampire.${k}`, value, type: 'input', listdata: '', isremovable: false, isvisible: true }];
    const vig = f.v('a:Vigueur'), jets = (bashing, lethal) => ({ bashing: { bonus: 0, isrollable: bashing }, lethal: { bonus: 0, isrollable: lethal }, aggravated: { bonus: 0, isrollable: false } });
    const coches = [1, 2, 3].map((n) => compter(f.sante, n));
    const system = {
      settings: {
        iscreated: true, isupdated: true, version: SYSTEMES.worldofdarkness, era: 'modern', splat: boit ? 'vampire' : 'mortal', game: 'vampire', variant: f.type === 'goule' ? 'ghoul' : 'general', variantsheet: boit ? 'vampire' : 'mortal', dicesetting: '', usechimerical: false,
        haswillpower: true, hasvirtue: true, hasdisciplines: items.some((o) => o.type === 'Power'),
        attributes: { defaultmaxvalue: plafond }, abilities: { defaultmaxvalue: plafond }, powers: { defaultmaxvalue: plafond },
        soak: { ...jets(true, boit), chimerical: jets(false, false) },
      },
      traits: { health: { totalhealthlevels: { value: 7 - coches[0] - coches[1] - coches[2], max: 7 } } },
      bio: {
        name: f.nom, nature: f.champs.nature, demeanor: f.champs.attitude, derangement: '', concept: f.champs.concept,
        splatfields: boit ? Object.fromEntries([champ('sect', ''), champ('clan', c?.nom[ed] || ''), champ('bloodline', ''), champ('weakness', c?.f[ed] || ''), champ('sire', f.champs.sire), ['generation', { ...champ('generation', gen)[1], mod: 0, type: 'select', listdata: 'Generation' }]]) : {},
        appearance: html(f.champs.apparence), background: titres(f.textes), roleplaytip: titres(f.meneur),
        notes: titres([...f.notes, ['Autres spécialités', spe.reste], ['Génération', f.gen < 4 && boit ? `${f.gen}e. Le système ne descend pas sous la 4e.` : '']]),
      },
      attributes: Object.fromEntries(Object.values(r.attributs).flat().map((n) => { const v = f.v('a:' + n); return [ATTRIBUTS[n], { value: v, bonus: 0, total: v, max: plafond, speciality: (spe.parCap[n] || []).join(', ') }]; })),
      soak: { bashing: vig, lethal: boit ? vig : 0, aggravated: 0, chimerical: { bashing: 0, lethal: 0, aggravated: 0 } },
      health: { damage: { bashing: coches[0], lethal: coches[1], aggravated: coches[2] }, ...Object.fromEntries(RANGS.map((k, i) => [k, { value: 1, total: 1, penalty: r.sante[i][1] ?? -99, label: `wod.health.${k}` }])) },
    };
    return acteur(f, 'worldofdarkness', 'PC', system, items);
  }

  E.foundry = (f) => (f.ed === 5 ? cinq(f) : vingt(f));
  // Ce qu'il faut faire du fichier, une fois dans Foundry
  E.aideFoundry = (ed, type) => {
    const [nom, version, acteurs] = ed === 5 ? ['World of Darkness 5e', SYSTEMES.wod5e, { vampire: 'Vampire', goule: 'Goule' }[type] || 'Mortel'] : ['World of Darkness 20th', SYSTEMES.worldofdarkness, 'PC'];
    return `<details class="aide-foundry sans-impression"><summary>Utiliser le fichier dans Foundry VTT</summary><ol><li>Votre monde doit tourner avec le système « ${nom} ». Le fichier suit sa version ${version}, pour Foundry 14.</li><li>Créez un acteur de type « ${acteurs} ». Le type doit être celui-là, sinon l'import échoue.</li><li>Dans la liste des acteurs, faites un clic droit sur lui, puis choisissez l'import de données (« Import Data »).</li><li>Choisissez le fichier. Il remplace tout ce que contenait l'acteur.</li></ol>${ed === 5 ? '<p>Les pouvoirs arrivent avec leur texte. Leurs réserves de dés et leur coût restent à régler dans Foundry.</p>' : '<p>Les pouvoirs qui ont un jet simple se lancent depuis la fiche. Vérifiez la difficulté avant de jeter les dés.</p>'}</details>`;
  };
})();

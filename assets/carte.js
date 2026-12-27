/* Carte du monde : un point par lieu de E.lieux (lat, lon).
   E.carte(choisir) crée la carte ; choisir(n) est appelé quand on clique sur un lieu.
   Elle rend { noeud, montrer(n) } : on place le nœud où l'on veut, montrer() suit un choix fait ailleurs. */
(() => {
  const E = window.ELYSIUM;
  const L = 10000, brut = (lat) => -1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)) * L / (2 * Math.PI);
  const HAUT = brut(84), H = brut(-57) - HAUT, ZOOM = 60, GROUPE = 30;
  const borne = (v, a, b) => Math.min(b, Math.max(a, v));

  E.carte = (choisir) => {
    const noeud = document.createElement('div');
    noeud.className = 'mappe';
    noeud.innerHTML = `<div class="mappe-vue" tabindex="0" role="group" aria-label="Carte du monde. Flèches pour se déplacer, plus et moins pour zoomer."><canvas aria-hidden="true"></canvas><div class="mappe-points"></div></div>
      <div class="mappe-boutons"><button type="button" data-zoom="2" aria-label="Zoomer">+</button><button type="button" data-zoom="0.5" aria-label="Dézoomer">−</button><button type="button" data-zoom="0">Monde</button></div>
      <p class="mappe-aide">Cliquez sur une ville. Pour zoomer, utilisez la molette, deux doigts ou les boutons. Un chiffre signale plusieurs villes proches.</p>`;
    const vue = noeud.querySelector('.mappe-vue'), toile = noeud.querySelector('canvas'), calque = noeud.querySelector('.mappe-points'), ctx = toile.getContext('2d');
    const terre = new Path2D(E.FOND.terre), frontieres = new Path2D(E.FOND.frontieres);
    const pts = E.lieux.map((l, i) => ({ n: i + 1, nom: l.nom, id: l.id, x: (l.lon + 180) / 360 * L, y: brut(l.lat) - HAUT }));
    const boutons = new Map(), doigts = new Map();
    let l = 0, h = 0, min = 1, k = 1, cx = L / 2, cy = H * 0.42, actif = 0, demande = 0, vol = 0, glisse = false;

    const caler = () => { k = borne(k, min, min * ZOOM); cx = borne(cx, l / 2 / k, L - l / 2 / k); cy = borne(cy, h / 2 / k, H - h / 2 / k); };
    const redessiner = () => { if (!demande) demande = requestAnimationFrame(dessiner); };

    function dessiner() {
      demande = 0;
      if (!l) return;
      const s = getComputedStyle(document.documentElement), c = (n) => s.getPropertyValue(n).trim(), r = devicePixelRatio || 1;
      ctx.setTransform(r, 0, 0, r, 0, 0); ctx.fillStyle = c('--mur-2'); ctx.fillRect(0, 0, l, h);
      ctx.setTransform(r * k, 0, 0, r * k, r * (l / 2 - cx * k), r * (h / 2 - cy * k));
      ctx.fillStyle = c('--mur-3'); ctx.fill(terre, 'evenodd');
      ctx.lineJoin = 'round'; ctx.strokeStyle = c('--sur-mur-2'); ctx.globalAlpha = 0.55; ctx.lineWidth = 0.8 / k; ctx.stroke(terre);
      ctx.globalAlpha = 0.25; ctx.stroke(frontieres); ctx.globalAlpha = 1;
      vue.style.touchAction = k <= min * 1.01 ? 'pan-y' : 'none';
      placer();
    }

    // Les villes trop proches à l'écran forment un seul bouton, qui zoome sur elles
    function placer() {
      const groupes = [];
      for (const p of pts) {
        const px = l / 2 + (p.x - cx) * k, py = h / 2 + (p.y - cy) * k;
        const g = groupes.find((q) => Math.hypot(q.px - px, q.py - py) < GROUPE);
        if (g) g.pts.push(p); else groupes.push({ px, py, pts: [p] });
      }
      const vus = new Set(), pris = [];
      for (const g of groupes) {
        if (g.px < 4 || g.py < 4 || g.px > l - 4 || g.py > h - 4) continue;
        const seul = g.pts.length === 1, cle = g.pts.map((p) => p.id).join(' '), noms = g.pts.map((p) => p.nom).join(', ');
        let b = boutons.get(cle);
        if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.id = `carte-${g.pts[0].id}${seul ? '' : '-groupe'}`;
          b.className = `mappe-point${seul ? '' : ' groupe'}`; b.title = noms; b.pts = g.pts;
          b.innerHTML = seul ? `<i></i><span>${noms}</span>` : `<i>${g.pts.length}</i>`;
          if (!seul) b.setAttribute('aria-label', `Zoomer sur ${noms}`);
          boutons.set(cle, b); calque.append(b);
        }
        vus.add(cle);
        b.style.transform = `translate(${g.px}px, ${g.py}px)`;
        const choisi = g.pts.some((p) => p.n === actif);
        b.classList.toggle('actif', choisi);
        if (seul) {
          b.setAttribute('aria-pressed', String(choisi));
          // Le nom passe à gauche s'il gêne ou s'il sort, et disparaît s'il gêne des deux côtés
          const large = g.pts[0].nom.length * 10 + 24, libre = (x) => x > 0 && x + large < l && !pris.some((q) => Math.abs(q.y - g.py) < 22 && x < q.x + q.large && q.x < x + large) && !groupes.some((q) => q !== g && Math.abs(q.py - g.py) < 20 && q.px > x && q.px < x + large);
          const droite = libre(g.px), gauche = !droite && libre(g.px - large);
          b.classList.toggle('gauche', gauche); b.classList.toggle('muet', !droite && !gauche && !choisi);
          if (droite || gauche) pris.push({ x: droite ? g.px : g.px - large, y: g.py, large });
        }
      }
      for (const [cle, b] of boutons) if (!vus.has(cle)) { b.remove(); boutons.delete(cle); }
    }

    function aller(k2, x2, y2) {
      cancelAnimationFrame(vol);
      const de = [k, cx, cy], t0 = performance.now(), duree = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420;
      const pas = (t) => {
        const a = duree ? borne((t - t0) / duree, 0, 1) : 1, f = 1 - (1 - a) ** 3;
        k = de[0] * (k2 / de[0]) ** f;
        // Le centre suit le zoom, sinon la ville visée sort de l'écran en cours de route
        const m = Math.abs(k2 / de[0] - 1) < 0.01 ? f : (1 / de[0] - 1 / k) / (1 / de[0] - 1 / k2);
        cx = de[1] + (x2 - de[1]) * m; cy = de[2] + (y2 - de[2]) * m;
        caler(); redessiner(); if (a < 1) vol = requestAnimationFrame(pas);
      };
      vol = requestAnimationFrame(pas);
    }
    function zoomer(f, px = l / 2, py = h / 2) {
      cancelAnimationFrame(vol);
      const x = cx + (px - l / 2) / k, y = cy + (py - h / 2) / k;
      k = borne(k * f, min, min * ZOOM); cx = x - (px - l / 2) / k; cy = y - (py - h / 2) / k;
      caler(); redessiner();
    }
    function cadrer(liste) {
      const xs = liste.map((p) => p.x), ys = liste.map((p) => p.y), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys);
      aller(borne(Math.min(l * 0.5 / (x2 - x1 || 1), h * 0.5 / (y2 - y1 || 1)), k * 1.5, min * ZOOM), (x1 + x2) / 2, (y1 + y2) / 2);
    }

    noeud.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || glisse) return;
      if (b.dataset.zoom) { const f = +b.dataset.zoom; if (f) aller(borne(k * f, min, min * ZOOM), cx, cy); else aller(min, L / 2, H * 0.42); }
      else if (b.pts.length > 1) { cadrer(b.pts); vue.focus({ preventScroll: true }); }
      else { actif = b.pts[0].n; redessiner(); choisir(actif); }
    });
    vue.addEventListener('wheel', (e) => {
      // Au plus large, la molette vers le bas fait défiler la page
      if (e.deltaY > 0 && k <= min * 1.01) return;
      e.preventDefault();
      const r = vue.getBoundingClientRect();
      zoomer(Math.exp(-borne(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0025), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    vue.addEventListener('dblclick', (e) => { if (!e.target.closest('button')) { const r = vue.getBoundingClientRect(); zoomer(2, e.clientX - r.left, e.clientY - r.top); } });
    vue.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d) { cancelAnimationFrame(vol); cx += d[0] * 80 / k; cy += d[1] * 80 / k; caler(); redessiner(); } else if (e.key === '+' || e.key === '=') zoomer(1.5); else if (e.key === '-') zoomer(1 / 1.5); else return;
      e.preventDefault();
    });

    const milieu = () => { const v = [...doigts.values()], n = v.length; return { x: v.reduce((a, p) => a + p.x, 0) / n, y: v.reduce((a, p) => a + p.y, 0) / n, e: n > 1 ? Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y) : 0 }; };
    vue.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      if (!doigts.size) glisse = false;
      doigts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
      if (doigts.size > 1) { glisse = true; doigts.forEach((_, id) => vue.setPointerCapture(id)); }
    });
    vue.addEventListener('pointermove', (e) => {
      const p = doigts.get(e.pointerId);
      if (!p) return;
      if (!glisse) {
        if (Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 6) return;
        glisse = true; vue.setPointerCapture(e.pointerId);
      }
      cancelAnimationFrame(vol);
      const a = milieu(); p.x = e.clientX; p.y = e.clientY; const b = milieu(), r = vue.getBoundingClientRect();
      cx -= (b.x - a.x) / k; cy -= (b.y - a.y) / k;
      if (a.e && b.e) zoomer(b.e / a.e, b.x - r.left, b.y - r.top); else { caler(); redessiner(); }
    });
    // Le clic qui suit un glissement arrive juste après : on attend un tour avant de l'autoriser
    const lever = (e) => { doigts.delete(e.pointerId); if (!doigts.size) setTimeout(() => { if (!doigts.size) glisse = false; }); };
    vue.addEventListener('pointerup', lever); vue.addEventListener('pointercancel', lever);

    new ResizeObserver(() => {
      const premier = !l, zoom = k / min;
      if (!vue.clientWidth) return;
      l = vue.clientWidth; h = vue.clientHeight;
      const r = devicePixelRatio || 1; toile.width = l * r; toile.height = h * r;
      min = Math.max(l / L, h / H); k = premier ? min : min * zoom;
      // Sur téléphone le monde entier ne tient pas : on ouvre sur la ville choisie
      if (premier) { const p = pts[(actif || 1) - 1]; cx = p.x; }
      caler(); dessiner();
    }).observe(vue);
    document.addEventListener('edition', redessiner);

    return {
      noeud,
      montrer(n) {
        if (n === actif) return;
        actif = n;
        const p = pts[n - 1];
        if (p && l) { const seul = !pts.some((q) => q !== p && Math.hypot(q.x - p.x, q.y - p.y) * k < GROUPE); if (seul && Math.abs(p.x - cx) * k < l * 0.42 && Math.abs(p.y - cy) * k < h * 0.42) redessiner(); else { const proche = Math.min(...pts.filter((q) => q !== p).map((q) => Math.hypot(q.x - p.x, q.y - p.y))); aller(borne(Math.max(k, 60 / proche), min, min * ZOOM), p.x, p.y); } }
        redessiner();
      },
    };
  };
})();

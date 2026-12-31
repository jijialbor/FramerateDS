{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), src = p => `assets/img/${p}.webp`;
const smooth = t => t * t * (3 - 2 * t);

/* 1. The pictures in the air.
   [picture, place on a wide screen x y, place on a phone x y, distance, size]. 0 0 is the middle, 1 is the edge. */
const pieces = [
  ['aqp-sign', -.74, -.52, -.62, -.78, 1.5, .30], ['dip-valentine', .75, -.5, .66, -.74, 1.7, .25], ['kano-orange', -.8, .5, -.62, .7, 1.8, .28],
  ['paper-pastry', .72, .52, .6, .68, 1.45, .29], ['wise-canada', -.3, -.86, .02, -.93, 2.6, .30], ['pressure-pouch', .36, .9, .02, .93, 2.5, .30],
  ['four-patrick', .4, -.86, .8, -.45, 2.9, .28], ['por-nimo', -.36, .9, -.86, .4, 2.8, .28],
  ['kano-samurai', -.5, .1, -.5, -.6, 4.4, .34], ['aqp-cup', .5, -.12, .5, .6, 4.8, .34], ['mitsu-xpander', .2, .55, .5, -.6, 5.4, .32], ['wise-branches', -.24, -.56, -.5, .62, 5.7, .3],
  ['dip-tumbler', .56, .3, .55, .5, 6.3, .3], ['por-sync', -.56, .34, -.55, -.5, 6.6, .3], ['four-cny', .3, -.55, .4, -.7, 7.1, .3], ['paper-kraft', -.3, .56, -.4, .7, 7.4, .32]
];
const END = 7.2, air = $('#air'), room = $('#room'), fly = $('#fly'), first = $('#first'), second = $('#second');
const imgs = pieces.map(([p]) => { const m = new Image(); m.alt = ''; m.src = src(p); air.append(m); m.onload = () => wake(); return m; });
let cam = calm ? 0 : -2.6, mx = 0, my = 0, tx = 0, ty = 0, seen = true, raf = 0;
if (calm) fly.append(second); else fly.classList.add('live');
const draw = () => {
  raf = 0;
  const w = room.clientWidth, h = room.clientHeight, tall = h > w, unit = tall ? h * .62 : Math.min(w, h * 1.7);
  const travel = calm ? 0 : clamp(-fly.getBoundingClientRect().top / (fly.offsetHeight - h) / .86), goal = travel * END;
  cam += (goal - cam) * (calm ? 1 : .085); mx += (tx - mx) * .06; my += (ty - my) * .06;
  pieces.forEach(([, wx, wy, px, py, dist, size], i) => {
    const m = imgs[i], d = dist - cam, near = clamp((d - .32) / .4), far = clamp((4.3 - d) / 1.2), o = Math.min(near, far);
    m.style.opacity = o.toFixed(3); m.style.visibility = o ? 'visible' : 'hidden'; if (!o) return;
    const base = i < 8 ? dist : 2.3, x = (tall ? px : wx) * base / d * w / 2 - mx * 46 / d, y = (tall ? py : wy) * base / d * h / 2 - my * 34 / d;
    m.style.width = unit * size * .8 * Math.min(1.08, Math.sqrt(m.naturalWidth / m.naturalHeight || 1)) + 'px'; m.style.zIndex = Math.round(100 - d * 10);
    m.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%) scale(${(1.6 / d).toFixed(4)})`;
  });
  if (!calm) {
    const a = clamp(cam / 1.25), b = smooth(clamp((cam - 5.5) / 1.3));
    first.style.opacity = 1 - a; first.style.transform = `scale(${(1 + a * .35).toFixed(4)})`; first.style.visibility = a === 1 ? 'hidden' : 'visible';
    second.style.opacity = b; second.style.transform = `scale(${(.62 + .38 * b).toFixed(4)})`;
    if (seen && (Math.abs(goal - cam) > .0008 || Math.abs(tx - mx) + Math.abs(ty - my) > .002)) wake();
  }
};
const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(fly);
addEventListener('scroll', () => seen && wake(), { passive: true }); addEventListener('resize', wake); wake();
if (!calm) room.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; wake(); });

/* 2. Client work. To add a client, copy a line and put the pictures in assets/img. The first picture is the cover. */
const clients = [
  ['A Quite Place Coffee House', 'Logo, sign, cups and menu', ['aqp-sign', 'aqp-cup', 'aqp-logo', 'aqp-menu', 'aqp-post']],
  ['Dip & Dose', 'Promos for a coffee and milk tea shop', ['dip-tumbler', 'dip-valentine', 'dip-coffee']],
  ['Kano Kimonos', 'Jiu-jitsu apparel', ['kano-samurai', 'kano-bunny', 'kano-orange', 'kano-maze']],
  ['Pressure Cafe', 'Logo and coffee packaging', ['pressure-pouch', 'pressure-seal', 'pressure-label']],
  ['Paper &', 'Box design and packaging', ['paper-pastry', 'paper-kraft', 'paper-parcel']],
  ['Wise Immigration & Study Services', 'Social media ads and campaigns', ['wise-canada', 'wise-study', 'wise-branches', 'wise-review']],
  ['Plant of Renown Church', 'Event posters and greetings', ['por-nimo', 'por-sync', 'por-youth', 'por-christmas']],
  ['Four Seasons Immigration', 'Social media posts', ['four-patrick', 'four-cny', 'four-expo']],
  ['District 8 Christ Faith Fellowship', 'Logo', ['district8']],
  ['Mitsubishi sales, Jeiel Albor', 'Vehicle promos for a sales executive', ['mitsu-xpander']]
];
const ring = $('#ring'), who = $('#who'), thumbs = $('#thumbs'), C = clients.length, view = $('#view');
const wrapTo = v => ((v + C / 2) % C + C) % C - C / 2;
const sides = clients.map(([name, , pics]) => { const d = document.createElement('div'), m = new Image(); d.className = 'side'; m.src = src(pics[0]); m.alt = name; m.draggable = false; d.append(m); ring.append(d); return d; });
let pos = 0, aim = 0, spin = 0, was = 0, grab = null, now = -1;
const turn = () => sides.forEach((s, i) => {
  const o = wrapTo(i - pos), a = Math.abs(o), gap = Math.min(ring.clientWidth * .5, s.clientWidth * .8);
  s.style.transform = `translate3d(${(Math.sign(o) * (Math.min(a, 1) * gap + Math.max(0, a - 1) * gap * .55)).toFixed(1)}px,0,${(-Math.min(a, 3) * 210).toFixed(1)}px) rotateY(${(clamp(o, -1, 1) * -42).toFixed(2)}deg)`;
  s.style.zIndex = 50 - Math.round(a * 10); s.style.opacity = clamp(3.2 - a).toFixed(3); s.style.visibility = a > 3.2 ? 'hidden' : 'visible';
});
const show = () => {
  const n = ((Math.round(aim) % C) + C) % C; if (n === now) return;
  if (now >= 0) $('img', sides[now]).src = src(clients[now][2][0]);
  now = n; const [name, what, pics] = clients[n]; who.firstElementChild.textContent = name; who.lastElementChild.textContent = what;
  thumbs.replaceChildren(...(pics.length < 2 ? [] : pics.map((p, i) => {
    const b = document.createElement('button'), m = new Image(); b.type = 'button'; b.setAttribute('aria-label', `Picture ${i + 1} of ${pics.length}`); b.setAttribute('aria-pressed', !i); m.src = src(p); m.alt = ''; b.append(m);
    b.onclick = () => { const t = $('img', sides[n]); $$('button', thumbs).forEach(x => x.setAttribute('aria-pressed', x === b)); t.classList.remove('swap'); t.src = src(p); t.offsetWidth; t.classList.add('swap'); };
    return b;
  })));
};
const roll = t => {
  const dt = clamp((t - was) / 1000, 0, .05); was = t; pos += (aim - pos) * (1 - Math.exp(-8 * dt));
  if (Math.abs(aim - pos) < .001 && !grab) { pos = aim; spin = 0; } else spin = requestAnimationFrame(roll);
  turn();
};
const to = v => { aim = v; if (!grab) show(); if (calm) { pos = aim; turn(); } else if (!spin) { was = performance.now(); spin = requestAnimationFrame(roll); } };
$('#back').onclick = () => to(Math.round(aim) - 1); $('#fore').onclick = () => to(Math.round(aim) + 1);
ring.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') to(Math.round(aim) - 1); if (e.key === 'ArrowRight') to(Math.round(aim) + 1); if (e.key === 'Enter') zoom(); });
const zoom = () => { const m = $('img', sides[now]); $('#big').src = m.src; $('#big').alt = m.alt; view.showModal(); };
$('#shut').onclick = () => view.close();
ring.addEventListener('pointerdown', e => { if (e.button) return; grab = { x: e.clientX, from: aim, far: 0 }; ring.setPointerCapture(e.pointerId); });
ring.addEventListener('pointermove', e => { if (!grab) return; const d = e.clientX - grab.x; grab.far = Math.max(grab.far, Math.abs(d)); to(grab.from - d / (sides[0].clientWidth * .7)); });
const drop = e => {
  if (!grab) return; const g = grab; grab = null;
  if (e.type === 'pointerup' && g.far < 6) {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.parentElement?.classList.contains('side')), i = hit ? sides.indexOf(hit.parentElement) : -1;
    to(g.from); if (i === now) zoom(); else if (i >= 0) to(g.from + wrapTo(i - g.from));
  } else { const d = aim - g.from; to(Math.abs(d) > .12 && Math.abs(d) < .5 ? g.from + Math.sign(d) : Math.round(aim)); }
};
ring.addEventListener('pointerup', drop); ring.addEventListener('pointercancel', drop);
new ResizeObserver(turn).observe(ring); show(); turn();

/* 3. Videos play while they are on screen */
const eye = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { on && !v.dataset.held ? v.play().catch(() => {}) : v.pause(); }), { threshold: .4 });
$$('.films button').forEach(b => { const v = $('video', b); if (calm) v.dataset.held = 1; eye.observe(v); b.onclick = () => { if (v.paused) { delete v.dataset.held; v.play(); } else { v.dataset.held = 1; v.pause(); } }; });

/* 4. Product slabs shrink a little as the next one slides over */
if (!calm) {
  const [a, b] = $$('.slab');
  addEventListener('scroll', () => { const r = b.getBoundingClientRect(); if (r.top < innerHeight * 1.2 && r.bottom > -400) a.style.setProperty('--s', getComputedStyle(a).position === 'sticky' ? 1 - .07 * clamp(1 - r.top / (innerHeight * .9)) : 1); }, { passive: true });
  $$('#small a').forEach(k => {
    k.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = k.getBoundingClientRect(); k.style.setProperty('--y', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); k.style.setProperty('--x', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg'); });
    k.addEventListener('pointerleave', () => { k.style.removeProperty('--x'); k.style.removeProperty('--y'); });
  });
}

/* 5. The menu marks where you are */
const links = $$('#bar a:not(.home)');
const spot = new IntersectionObserver(es => es.forEach(e => links.find(l => l.hash === '#' + e.target.id).classList.toggle('on', e.isIntersecting)), { rootMargin: '-50% 0px -49% 0px' });
links.forEach(l => spot.observe($(l.hash)));

/* 6. Contact: the chosen needs start the email */
const needs = $('#needs'), mail = $('#mail');
const write = () => {
  const v = $$(':checked', needs).map(i => i.value), t = v.length > 1 ? v.slice(0, -1).join(', ') + ' and ' + v.at(-1) : v[0];
  mail.textContent = v.length ? `Email about ${v.length > 1 ? 'these ' + v.length : t}` : 'Email Framerate';
  mail.href = 'mailto:jephonealbor19@gmail.com?subject=' + encodeURIComponent('New project') + (t ? '&body=' + encodeURIComponent(`Hi Framerate,\n\nI need ${t}.\n\nHere is a little more about my business:\n`) : '');
};
needs.onchange = write; write();
}

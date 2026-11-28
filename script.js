(() => {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Icons ---------------- */
  const ICONS = {
    github: '<svg class="fill" viewBox="0 0 24 24"><path d="M12 .5C5.7.5.5 5.7.5 12a11.5 11.5 0 0 0 7.9 10.9c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>',
    linkedin: '<svg class="fill" viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    instagram: '<svg class="fill" viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    chain: '<svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    cap: '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 17h4"/></svg>',
    crown: '<svg viewBox="0 0 24 24"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- Static fills ---------------- */
  $$('[data-resume]').forEach((a) => (a.href = S.resume));
  $('#tagline').textContent = S.tagline;
  $('#year').textContent = new Date().getFullYear();
  const socialHTML = S.socials
    .map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">${ICONS[s.icon]}</a>`)
    .join('');
  $('#heroSocials').innerHTML = socialHTML;
  $('#footerSocials').innerHTML = socialHTML;

  /* ---------------- About ---------------- */
  $('#aboutText').innerHTML = S.about.map((p) => `<p>${p}</p>`).join('');
  $('#facts').innerHTML = S.facts
    .map((f) => `<li><span class="ico">${ICONS[f.icon]}</span><div><small>${f.label}</small><span>${f.value}</span></div></li>`)
    .join('');

  const yearsSince = (y, m) => {
    const now = new Date();
    return Math.max(1, Math.floor(((now.getFullYear() - y) * 12 + (now.getMonth() - m)) / 12 * 2) / 2); // half-year steps
  };
  $('#stats').innerHTML = S.stats
    .map((s) => {
      const v = s.value === 'auto-years' ? yearsSince(2024, 4) : s.value;
      const dec = s.decimals ?? (v % 1 ? 1 : 0);
      return `<div class="stat reveal"><b data-count="${v}" data-dec="${dec}" data-suffix="${s.suffix}">0</b><span>${s.label}</span></div>`;
    })
    .join('');

  /* ---------------- Experience ---------------- */
  const tabs = $('#expTabs');
  const panel = $('#expPanel');
  tabs.innerHTML = S.experience
    .map(
      (e, i) => `<button class="exp-tab" role="tab" id="tab-${i}" aria-controls="expPanel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--c:${e.color}">
        <span class="exp-logo">${e.logo}</span>
        <span><b>${e.company}</b><small>${e.role}${e.badge ? ` · ${e.badge}` : ''}</small></span>
        ${e.end === 'Present' ? '<span class="now">NOW</span>' : ''}
      </button>`
    )
    .join('');

  function renderExp(i) {
    const e = S.experience[i];
    panel.style.setProperty('--c', e.color);
    panel.setAttribute('aria-labelledby', `tab-${i}`);
    panel.innerHTML = `
      <h3>${e.role} <em>@ ${e.company}</em>${e.badge ? ` <span class="role-badge">★ ${e.badge}</span>` : ''}</h3>
      <div class="exp-meta"><span>${e.start} – ${e.end}</span><span>${e.type}</span><span>${e.location}</span></div>
      <p class="exp-summary">${e.summary}</p>
      ${e.lead ? `<div class="lead-callout"><span class="lead-ico">${ICONS.crown}</span><div><h4>${e.lead.title}</h4><p>${e.lead.text}</p></div>${e.lead.stat ? `<div class="lead-stat"><b>${e.lead.stat.from}<span>→</span>${e.lead.stat.to}</b><small>${e.lead.stat.label}</small></div>` : ''}</div>` : ''}
      ${
        e.split
          ? `<div class="split"><div class="split-bar">${e.split.map((s) => `<i data-w="${s.pct}"></i>`).join('')}</div>
             <div class="split-legend">${e.split.map((s, k) => `<span style="--dot:${['var(--accent)', 'var(--accent-2)', '#a78bfa'][k]}">${s.label} ~${s.pct}%</span>`).join('')}</div></div>`
          : ''
      }
      ${e.highlights ? `<div class="highlights">${e.highlights.map((h) => `<div class="hl"><h4>${h.title}</h4>${h.text}</div>`).join('')}</div>` : ''}
      <ul class="bullets">${e.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
      ${e.links ? `<p class="exp-links">${e.links.map((l) => `<a class="link-arrow" href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join(' ')}</p>` : ''}
      <div class="tags">${e.tools.map((t) => `<span class="tag">${t}</span>`).join('')}</div>`;
    panel.classList.remove('swap');
    void panel.offsetWidth;
    panel.classList.add('swap');
    requestAnimationFrame(() => $$('.split-bar i', panel).forEach((b) => (b.style.width = b.dataset.w + '%')));
  }
  function selectTab(i, focus) {
    $$('.exp-tab', tabs).forEach((t, k) => {
      t.setAttribute('aria-selected', k === i);
      t.tabIndex = k === i ? 0 : -1;
    });
    const t = $(`#tab-${i}`);
    if (focus) t.focus();
    t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    renderExp(i);
  }
  tabs.addEventListener('click', (ev) => {
    const t = ev.target.closest('.exp-tab');
    if (t) selectTab(+t.id.split('-')[1]);
  });
  tabs.addEventListener('keydown', (ev) => {
    const cur = $$('.exp-tab', tabs).findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const n = S.experience.length;
    const map = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (map[ev.key]) { ev.preventDefault(); selectTab((cur + map[ev.key] + n) % n, true); }
    if (ev.key === 'Home') { ev.preventDefault(); selectTab(0, true); }
    if (ev.key === 'End') { ev.preventDefault(); selectTab(n - 1, true); }
  });
  renderExp(0);

  /* ---------------- Projects ---------------- */
  const grid = $('#projectGrid');
  grid.innerHTML = S.projects
    .map(
      (p) => `<article class="project reveal" data-tags="${p.tags.join(' ')}">
        <div class="project-media">
          ${p.featured ? '<span class="project-badge">Featured</span>' : ''}
          ${p.image ? `<img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy" />` : `<span class="emoji" aria-hidden="true">${p.icon}</span>`}
        </div>
        <div class="project-body">
          <h3>${p.title} ${ICONS.ext}</h3>
          <p>${p.description}</p>
          <div class="tags">${p.tech.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
        <a class="project-link" href="${p.url}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub"></a>
      </article>`
    )
    .join('');
  // landscape screenshots get a wide treatment
  $$('.project-media img', grid).forEach((img) => {
    const mark = () => img.naturalWidth > img.naturalHeight && img.classList.add('wide');
    img.complete ? mark() : img.addEventListener('load', mark);
  });
  $('#projectFilters').addEventListener('click', (ev) => {
    const b = ev.target.closest('.chip');
    if (!b) return;
    $$('#projectFilters .chip').forEach((c) => c.classList.toggle('active', c === b));
    const f = b.dataset.filter;
    $$('.project', grid).forEach((card) => {
      const show = f === 'all' || card.dataset.tags.split(' ').includes(f);
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('in');
    });
  });
  // 3D tilt on project cards
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    $$('.project', grid).forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => (card.style.transform = ''));
    });
  }

  /* ---------------- Skills ---------------- */
  const cats = Object.keys(S.skills);
  const allSkills = cats.flatMap((c) => S.skills[c].map((name) => ({ name, cat: c })));
  let skillCat = 'All';
  $('#skillFilters').innerHTML = ['All', ...cats]
    .map((c) => `<button class="chip ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}${c === 'All' ? '' : ` <small>${S.skills[c].length}</small>`}</button>`)
    .join('');
  function renderSkills() {
    const q = $('#skillSearch').value.trim().toLowerCase();
    const list = skillCat === 'All' ? allSkills : allSkills.filter((s) => s.cat === skillCat);
    $('#skillCloud').innerHTML = list
      .map((s, i) => {
        const cls = q ? (s.name.toLowerCase().includes(q) ? 'match' : 'dim') : '';
        return `<span class="skill ${cls}" style="animation-delay:${Math.min(i * 18, 500)}ms">${s.name}${skillCat === 'All' ? `<i>${s.cat}</i>` : ''}</span>`;
      })
      .join('');
  }
  $('#skillFilters').addEventListener('click', (ev) => {
    const b = ev.target.closest('.chip');
    if (!b) return;
    skillCat = b.dataset.cat;
    $$('#skillFilters .chip').forEach((c) => c.classList.toggle('active', c === b));
    renderSkills();
  });
  $('#skillSearch').addEventListener('input', renderSkills);
  renderSkills();

  /* ---------------- Education ---------------- */
  $('#eduGrid').innerHTML = S.education
    .map(
      (e) => `<article class="edu-card reveal">
        <span class="edu-dates">${e.dates}</span>
        <h3>${e.school}</h3>
        <p class="deg">${e.degree}</p>
        <p class="det">${e.detail}</p>
        ${e.progress ? (() => { const a = new Date(2026, 2, 1), b = new Date(2027, 2, 31); const pct = Math.round(Math.min(Math.max((Date.now() - a) / (b - a), 0.03), 1) * 100); return `<div class="edu-progress"><div class="bar"><i data-w="${pct}"></i></div><small>${pct}% complete · Expected graduation March 2027</small></div>`; })() : ''}
        ${e.honors ? `<div class="honors">${e.honors.map((h) => `<span>🏅 ${h}</span>`).join('')}</div>` : ''}
        <p class="course-label">Coursework</p>
        <div class="tags">${e.coursework.map((c) => `<span class="tag">${c}</span>`).join('')}</div>
      </article>`
    )
    .join('');
  // Certifications
  const cp = S.certProgram;
  $('#certProgram').innerHTML = `
    <div class="cp-head">
      <span class="ico">${ICONS.shield}</span>
      <div class="cp-title"><h4>${cp.title}</h4><small>${cp.issuer}</small><p>${cp.text}</p></div>
      <div class="cp-count"><b>${cp.courses.length}</b><small>verified course certificates</small></div>
    </div>
    <button class="cp-toggle" aria-expanded="false" aria-controls="cpList">Show all ${cp.courses.length} courses <span aria-hidden="true">▾</span></button>
    <ol class="cp-list" id="cpList" hidden>
      ${cp.courses.map((c, i) => `<li><span class="cp-num">${String(i + 1).padStart(2, '0')}</span><span class="cp-name">${c.name}</span><span class="cp-date">${c.date}</span><a href="${c.url}" target="_blank" rel="noopener" aria-label="Verify ${esc(c.name)} on Coursera">Verify ${ICONS.ext}</a></li>`).join('')}
    </ol>`;
  const cpBtn = $('.cp-toggle'), cpList = $('#cpList');
  cpBtn.addEventListener('click', () => {
    const open = cpList.hidden;
    cpList.hidden = !open;
    cpBtn.setAttribute('aria-expanded', open);
    cpBtn.firstChild.textContent = open ? 'Hide courses ' : `Show all ${cp.courses.length} courses `;
  });
  $('#certs').innerHTML = S.certifications
    .map((c) => `<div class="ach reveal"><span class="ico">${ICONS[c.icon]}</span><div><h4>${c.title}</h4><small>${c.meta}</small><p>${c.text}</p><a class="cert-link" href="${c.url}" target="_blank" rel="noopener">${c.cta} ${ICONS.ext}</a></div></div>`)
    .join('');
  $('#achievements').innerHTML = S.achievements
    .map((a) => `<div class="ach reveal"><span class="ico">${ICONS[a.icon]}</span><div><h4>${a.title}</h4><small>${a.meta}</small><p>${a.text}</p></div></div>`)
    .join('');

  /* ---------------- Contact ---------------- */
  $('#contactList').innerHTML = [
    `<li><button type="button" id="copyEmail"><span class="ico">${ICONS.mail}</span><div><small>Email</small>${S.email}</div><span class="hint" id="copyHint">click to copy</span></button></li>`,
    `<li><a href="${S.mapsUrl}" target="_blank" rel="noopener"><span class="ico">${ICONS.pin}</span><div><small>Location</small>${S.location} · open to relocate</div></a></li>`,
    ...S.socials.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener"><span class="ico">${ICONS[s.icon]}</span><div><small>${s.label}</small>${s.handle}</div></a></li>`),
    `<li><a href="${S.resume}" target="_blank" rel="noopener"><span class="ico">${ICONS.file}</span><div><small>Resume</small>Download PDF</div></a></li>`,
  ].join('');
  $('#copyEmail').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(S.email);
      $('#copyHint').textContent = 'copied ✓';
    } catch {
      location.href = 'mailto:' + S.email;
    }
    setTimeout(() => ($('#copyHint').textContent = 'click to copy'), 2000);
  });

  const form = $('#contactForm');
  const status = $('#formStatus');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    let ok = true;
    $$('input, textarea', form).forEach((f) => {
      const bad = !f.checkValidity() || !f.value.trim();
      f.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) { status.className = 'form-status err'; status.textContent = 'Please fill in every field with a valid email.'; return; }
    const data = Object.fromEntries(new FormData(form));
    const btn = $('#sendBtn');
    btn.disabled = true; btn.textContent = 'Sending…';
    status.className = 'form-status'; status.textContent = '';
    try {
      if (!window.emailjs) throw new Error('EmailJS not loaded');
      await emailjs.send(S.emailjs.serviceId, S.emailjs.templateId, data, { publicKey: S.emailjs.publicKey });
      form.reset();
      status.className = 'form-status ok';
      status.textContent = 'Thank you for reaching out! I’ll get back to you as soon as possible.';
    } catch (err) {
      console.warn('EmailJS failed', err);
      status.className = 'form-status err';
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      status.innerHTML = `Couldn’t send right now. <a href="mailto:${S.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${body}" style="text-decoration:underline">Email me directly instead →</a>`;
    } finally {
      btn.disabled = false; btn.textContent = 'Send message';
    }
  });

  /* ---------------- Typing effect ---------------- */
  const typed = $('#typed');
  if (reduced) typed.textContent = S.roles[0];
  else {
    let r = 0, c = 0, del = false;
    (function tick() {
      const word = S.roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % S.roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    })();
  }

  /* ---------------- Starfield ---------------- */
  const cvs = $('#stars');
  const ctx = cvs.getContext('2d');
  let stars = [], W = 0, H = 0, mx = 0, my = 0;
  function sizeStars() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cvs.clientWidth; H = cvs.clientHeight;
    cvs.width = W * dpr; cvs.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round((W * H) / 6000) }, () => ({
      x: Math.random() * W, y: Math.random() * H * 0.85, z: Math.random() * 0.8 + 0.2,
      r: Math.random() * 1.2 + 0.3, t: Math.random() * Math.PI * 2,
    }));
  }
  let shooting = null;
  function drawStars(time) {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(time / 900 + s.t);
      const x = s.x + mx * 18 * s.z, y = s.y + my * 12 * s.z;
      ctx.globalAlpha = tw * s.z;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x, y, s.r, 0, Math.PI * 2); ctx.fill();
      // constellation lines near the cursor
      if (!reduced && hoverPt) {
        const d = Math.hypot(x - hoverPt.x, y - hoverPt.y);
        if (d < 120) {
          ctx.globalAlpha = (1 - d / 120) * 0.5;
          ctx.strokeStyle = '#ffb86b';
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(hoverPt.x, hoverPt.y); ctx.stroke();
        }
      }
    }
    if (!reduced) {
      if (!shooting && Math.random() < 0.004) shooting = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.3, l: 0 };
      if (shooting) {
        shooting.l += 14;
        const a = 1 - shooting.l / 500;
        ctx.globalAlpha = Math.max(a, 0);
        const g = ctx.createLinearGradient(shooting.x + shooting.l, shooting.y + shooting.l * 0.4, shooting.x + shooting.l - 90, shooting.y + shooting.l * 0.4 - 36);
        g.addColorStop(0, '#fff'); g.addColorStop(1, 'transparent');
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(shooting.x + shooting.l, shooting.y + shooting.l * 0.4); ctx.lineTo(shooting.x + shooting.l - 90, shooting.y + shooting.l * 0.4 - 36); ctx.stroke();
        if (a <= 0) shooting = null;
      }
    }
    ctx.globalAlpha = 1;
  }
  let hoverPt = null, heroVisible = true;
  const hero = $('#hero');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5;
    my = (e.clientY - r.top) / r.height - 0.5;
    hoverPt = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  hero.addEventListener('mouseleave', () => (hoverPt = null));
  new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(hero);
  (function loop(t) {
    if (heroVisible) drawStars(t);
    if (!reduced) requestAnimationFrame(loop);
  })(0);
  sizeStars(); drawStars(0);
  addEventListener('resize', () => { sizeStars(); drawStars(0); });

  /* ---------------- Scroll: progress, nav, parallax ---------------- */
  const nav = $('#nav'), progress = $('#progress'), heroBg = $('.hero-bg');
  function onScroll() {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (y / max) * 100 + '%';
    nav.classList.toggle('scrolled', y > 20);
    if (!reduced && y < innerHeight) heroBg.style.transform = `translateY(${y * 0.3}px) scale(1.05)`;
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav link
  const links = $$('.nav-links a');
  const secObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }),
    { rootMargin: '-45% 0px -50% 0px' }
  );
  $$('main section[id]').forEach((s) => secObs.observe(s));

  // Reveal on scroll + counters + progress bars
  const countUp = (el) => {
    const target = +el.dataset.count, dec = +el.dataset.dec, suf = el.dataset.suffix;
    if (reduced) return (el.textContent = target.toFixed(dec) + suf);
    const start = performance.now(), dur = 1400;
    (function step(now) {
      const p = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(start);
  };
  const revObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const c = e.target.querySelector('[data-count]');
      if (c) countUp(c);
      $$('.edu-progress i', e.target).forEach((b) => (b.style.width = b.dataset.w + '%'));
      revObs.unobserve(e.target);
    }),
    { threshold: 0.12 }
  );
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (el.closest('.hero') ? i * 90 : 0) + 'ms';
    revObs.observe(el);
  });
  // stagger grid children
  ['#projectGrid', '#stats', '#eduGrid', '#certs', '#achievements'].forEach((g) =>
    $$(`${g} > .reveal`).forEach((el, i) => (el.style.transitionDelay = (i % 4) * 80 + 'ms'))
  );

  // Cursor glow
  const glow = $('#cursorGlow');
  if (!reduced) addEventListener('mousemove', (e) => (glow.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`), { passive: true });
  glow.style.transform = 'translate(-999px,-999px)';

  // Photo tilt
  const tilt = $('#tilt');
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    tilt.addEventListener('mousemove', (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg)`;
      tilt.style.setProperty('--mx', x * 100 + '%');
      tilt.style.setProperty('--my', y * 100 + '%');
    });
    tilt.addEventListener('mouseleave', () => (tilt.style.transform = ''));
  }

  /* ---------------- Theme + mobile menu ---------------- */
  $('#themeBtn').addEventListener('click', () => {
    const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
  });
  const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  links.forEach((l) => l.addEventListener('click', () => { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));

  /* ---------------- Quick-nav palette (⌘K / Ctrl+K) ---------------- */
  const pal = $('#palette'), pin = $('#paletteInput'), plist = $('#paletteList');
  const cmds = [
    ...['about', 'experience', 'projects', 'skills', 'education', 'contact'].map((id) => ({ label: id[0].toUpperCase() + id.slice(1), hint: 'section', run: () => $('#' + id).scrollIntoView() })),
    ...S.experience.map((e, i) => ({ label: `${e.company} — ${e.role}`, hint: 'experience', run: () => { $('#experience').scrollIntoView(); selectTab(i); } })),
    ...S.projects.map((p) => ({ label: p.title, hint: 'project ↗', run: () => open(p.url, '_blank', 'noopener') })),
    { label: 'Certifications', hint: 'section', run: () => $('#certProgram').scrollIntoView({ block: 'center' }) },
    { label: 'Download resume', hint: 'pdf', run: () => open(S.resume, '_blank', 'noopener') },
    ...S.socials.map((s) => ({ label: s.label, hint: 'link ↗', run: () => open(s.href, '_blank', 'noopener') })),
    { label: 'Copy email address', hint: 'email', run: () => $('#copyEmail').click() },
    { label: 'Toggle light / dark theme', hint: 'theme', run: () => $('#themeBtn').click() },
  ];
  let filtered = cmds, sel = 0;
  function renderPal() {
    const q = pin.value.toLowerCase();
    filtered = cmds.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(filtered.length - 1, 0));
    plist.innerHTML = filtered.length
      ? filtered.map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}">${esc(c.label)}<small>${c.hint}</small></li>`).join('')
      : '<li>No matches</li>';
    const cur = plist.children[sel];
    cur && cur.scrollIntoView({ block: 'nearest' });
  }
  function openPal() { pal.hidden = false; pin.value = ''; sel = 0; renderPal(); pin.focus(); }
  function closePal() { pal.hidden = true; }
  function runSel(i) { const c = filtered[i]; if (c) { closePal(); c.run(); } }
  $('#paletteBtn').addEventListener('click', openPal);
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); }
    else if (e.key === '/' && pal.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openPal(); }
    if (pal.hidden) return;
    if (e.key === 'Escape') closePal();
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % filtered.length; renderPal(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + filtered.length) % filtered.length; renderPal(); }
    if (e.key === 'Enter') { e.preventDefault(); runSel(sel); }
  });
  pin.addEventListener('input', () => { sel = 0; renderPal(); });
  plist.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) runSel(+li.dataset.i); });
  pal.addEventListener('click', (e) => { if (e.target === pal) closePal(); });
})();

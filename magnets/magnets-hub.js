// SCI06 · Ch 4: Exploring Magnets — Full BMRIT007-style Interactive Study Hub

const STORE_KEY = 'sci06_mag_mastered_v1';
let mastered = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
let view = 'engine';
let searchQ = '', qUnitFilter = 'all', qMasterFilter = 'all';
let magA = 'N', magB = 'S';
let fcIdx = 0, fcFlipped = false, fcOnlyUn = false;

const UNITS = [
  { id: 'u1', code: 'UNIT I', title: 'Shapes & Magnetic Materials', sub: 'Intro & Sec 4.1 · pp. 61–63' },
  { id: 'u2', code: 'UNIT II', title: 'Poles & Inseparable Pairs', sub: 'Sec 4.2 · pp. 63–66' },
  { id: 'u3', code: 'UNIT III', title: 'Earth as a Magnet & Compass', sub: 'Sec 4.3 · pp. 66–70' },
  { id: 'u4', code: 'UNIT IV', title: 'Repulsion Sure Test & Safe Care', sub: 'Sec 4.4–4.5 · pp. 70–74' },
];

const QUESTIONS = [
  { u: 'u4', tag: 'Sure Test', model: 'Eliminating False Positives', q: 'You have 3 identical unmarked bars (2 magnets, 1 plain iron). What single observation proves the 2 magnets?', ask: 'Why attraction alone cannot separate a magnet from plain iron.', think: '1. A magnet pulls BOTH an opposite pole AND plain iron → attraction proves nothing!<br/>2. Only TWO magnets can ever push apart (repel).<br/>3. Test pairs end-to-end; the pair that repels is the two magnets — the 3rd is plain iron.', ans: '<strong>Repulsion</strong> between two bars proves both are magnets; the remaining bar is plain iron.', note: 'Trap: Never say “they stuck together strongly, so both are magnets.”' },
  { u: 'u2', tag: 'Poles Puzzle', model: 'Invariant Rule', q: 'Snap a bar magnet cleanly in half. Do the two freshly broken faces attract or repel?', ask: 'Proving magnetic poles always exist in N–S pairs.', think: 'Left piece [N — ?] gains a new <strong>S</strong> pole on its broken face; right piece [? — S] gains a new <strong>N</strong> pole. Opposite faces meet!', ans: 'Each half becomes a full N–S magnet. The new S faces the new N, so the freshly broken faces <strong>attract</strong>.', note: 'Trap: You can NEVER isolate a lone North or lone South pole.' },
  { u: 'u1', tag: 'Material Trap', model: 'Eliminating False Generalization', q: 'A steel spoon, aluminium foil, and copper coin are all shiny metals. Which stick to a magnet?', ask: 'Separating “shiny metal” from “magnetic material.”', think: 'Only <strong>Fe, Ni, Co</strong> (and iron alloys like steel) are magnetic. Copper, Al, Ag, Au are NOT!', ans: 'Only the <strong>steel spoon</strong> sticks (contains iron). Aluminium and copper are non-magnetic.', note: 'Rule: Shiny metal ≠ magnetic!' },
  { u: 'u3', tag: 'DIY Compass', model: 'Procedure Logic', q: 'Why must you lift the magnet up and stroke a sewing needle in ONE direction (never back and forth)?', ask: 'Explaining internal magnetic alignment step by step.', think: 'One-way strokes line tiny magnetic units in one direction. Every return stroke reverses and scrambles them!', ans: 'One-way stroking aligns internal magnetic units consistently; back-and-forth rubbing cancels the alignment.', note: 'Repeat 30–40 times, always lifting straight up between strokes.' },
  { u: 'u3', tag: 'Earth Analogy', model: 'Law of Poles', q: 'A compass needle’s North tip points toward Geographic North. What magnetic pole acts near Earth’s Geographic North?', ask: 'Avoiding the “North attracts North” paradox.', think: 'Like poles repel, unlike attract! Since the compass N-tip is pulled toward geographic North, Earth behaves like a magnetic <strong>South</strong> pole there.', ans: 'Earth behaves like a giant magnetic <strong>South pole</strong> near Geographic North.', note: 'Trap: Never assume North attracts North!' },
  { u: 'u4', tag: 'Barriers', model: 'Test & Verify', q: 'Slide a cardboard, plastic, or glass sheet between a magnet and a compass needle. Does the needle still deflect?', ask: 'Whether magnetic force requires empty air or passes through non-magnetic barriers.', think: 'Non-magnetic materials do not block magnetic force — Activity 4.7 proves zero drop in deflection!', ans: '<strong>Yes!</strong> Magnetic force passes cleanly through non-magnetic materials (paper, wood, plastic, glass, water).', note: 'That’s how you fish a paper clip out of water without getting wet!' },
  { u: 'u4', tag: 'Safe Storage', model: 'Cause → Preservation', q: 'How should two bar magnets be stored safely to keep them strong for years?', ask: 'Preventing gradual demagnetization.', think: 'Avoid heat, drops, hammering. Store in pairs: <strong>unlike poles side by side</strong> + wood spacer + <strong>soft iron keepers</strong> across ends.', ans: 'Store bar magnets in pairs with <strong>unlike poles on the same side</strong>, a <strong>wood spacer</strong> between them, and <strong>soft iron keepers</strong> across both ends.', note: 'Keep away from phones, laptops, TVs, and magnetic cards.' },
  { u: 'u1', tag: 'Shapes', model: 'Form → Use', q: 'Name natural magnet rock and 5 artificial magnet shapes.', ask: 'Core Chapter 4 vocabulary.', think: 'Natural navigation rock = lodestone. Artificial: bar, U/horseshoe, ring, cylinder, disc/sphere.', ans: 'Natural: <strong>lodestone</strong>. Artificial: bar, U-shaped (horseshoe), ring, cylindrical, disc/spherical.', note: 'U-shape puts both poles on one side to lift heavy iron cleanly.' },
  { u: 'u2', tag: 'Activity 4.2', model: 'Observation', q: 'Where do iron filings cling most densely on a bar magnet — middle or ends?', ask: 'Visual proof of magnetic poles.', think: 'Strength concentrates sharply at the two ends (N & S); middle is almost bare.', ans: 'Most densely at the <strong>two ends (poles: N &amp; S)</strong>; fewest near the middle.', note: 'Poles = regions of maximum magnetic pull.' },
  { u: 'u3', tag: 'History', model: 'Context', q: 'What was the ancient Indian navigation device using a magnetized iron fish?', ask: 'Connecting modern compasses to Indian maritime heritage.', think: 'Magnetized fish-shaped iron floated in oil to point North–South.', ans: 'The <strong>matsya-yantra</strong> (machchh-yantra).', note: 'Worked even under overcast skies with zero Sun or stars!' },
  { u: 'u4', tag: 'Activity 4.5', model: 'Law of Poles', q: 'Two toy cars have N poles facing each other. What happens as you push one closer?', ask: 'Direct application of like-pole repulsion.', think: 'N ↔ N = like poles repel without touching!', ans: 'The second car <strong>rolls away (repels)</strong> before touching.', note: 'Same principle scaled up powers Maglev trains!' },
  { u: 'u1', tag: 'Flashcard', model: 'Classification', q: 'Which three elements are strongly magnetic?', ask: 'Instant recall.', think: 'Fe, Ni, Co (plus steel, an iron alloy).', ans: '<strong>Iron (Fe), Nickel (Ni), and Cobalt (Co)</strong>.', note: 'Not copper, aluminium, gold, or silver!' },
  { u: 'u2', tag: 'HOTS', model: 'Deductive Chain', q: 'If you break a bar magnet into 4 pieces, how many North poles exist in total?', ask: 'Testing pole inseparability quantitatively.', think: 'Every single piece has 1 N and 1 S pole → 4 pieces = 4 N + 4 S.', ans: '<strong>4 North poles</strong> (and 4 South poles — 4 complete mini-magnets!).', note: 'Rule: n pieces always yield n N–S pairs.' },
  { u: 'u4', tag: 'HOTS', model: 'Demagnetization', q: 'Name 3 actions that can cause a magnet to lose its magnetism.', ask: 'Connecting mistreatment to scrambled internal alignment.', think: 'Heat, dropping from height, hammering/banging.', ans: '<strong>Heating, dropping, and hammering</strong> (plus improper storage with like poles touching).', note: 'Physical shock or heat scrambles aligned internal units.' },
];
let fcOrder = QUESTIONS.map((_, i) => i);

function saveMastered() { localStorage.setItem(STORE_KEY, JSON.stringify([...mastered])); }
function unitCounts(uid) {
  const list = QUESTIONS.map((q, i) => ({ q, i })).filter((x) => x.q.u === uid);
  const done = list.filter((x) => mastered.has(x.i)).length;
  return { total: list.length, done, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
}

function renderPoleLab() {
  const repel = magA === magB;
  return `
    <div class="lab-card" id="poleLab">
      <div class="lab-head">
        <div><span class="lab-tag">Live Lab · Law of Poles &amp; Sure Test</span><h3 style="margin:6px 0 0">Flip Either Magnet — Watch Attraction vs Repulsion Live!</h3></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn-ctrl on" id="flipA">Flip Left (${magA === 'N' ? 'S–N' : 'N–S'})</button>
          <button type="button" class="btn-ctrl on" id="flipB">Flip Right (${magB === 'N' ? 'N–S' : 'S–N'})</button>
        </div>
      </div>
      <div class="svg-card" style="margin:6px 0 0">
        <svg viewBox="0 0 560 120" class="svg-fit">
          <!-- Left Magnet -->
          <rect x="64" y="38" width="76" height="44" rx="4" fill="${magA === 'N' ? '#2563eb' : '#dc2626'}"/>
          <rect x="140" y="38" width="76" height="44" rx="4" fill="${magA === 'N' ? '#dc2626' : '#2563eb'}"/>
          <text x="102" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${magA === 'N' ? 'S' : 'N'}</text>
          <text x="178" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${magA}</text>
          <!-- Right Magnet -->
          <rect x="344" y="38" width="76" height="44" rx="4" fill="${magB === 'N' ? '#dc2626' : '#2563eb'}"/>
          <rect x="420" y="38" width="76" height="44" rx="4" fill="${magB === 'N' ? '#2563eb' : '#dc2626'}"/>
          <text x="382" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${magB}</text>
          <text x="458" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${magB === 'N' ? 'S' : 'N'}</text>
          <!-- Force Arrows -->
          <text x="280" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="${repel ? '#dc2626' : '#047857'}">${repel ? '←  REPEL!  →' : '→  ATTRACT!  ←'}</text>
          <text x="280" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">${repel ? '★ SURE TEST: Proves both are magnets!' : 'Could be opposite pole OR plain iron'}</text>
        </svg>
      </div>
    </div>`;
}

function renderSidebar() {
  const pct = Math.round((mastered.size / QUESTIONS.length) * 100);
  document.getElementById('ovPct').textContent = `${pct}%`;
  document.getElementById('ovFill').style.width = `${pct}%`;
  document.getElementById('ovSub').textContent = `${mastered.size} of ${QUESTIONS.length} questions mastered`;
  const mkBtn = (id, label, tag, barPct = null) => `
    <button type="button" class="sb-btn ${view === id ? 'active' : ''}" data-view="${id}">
      <span class="sb-btn-top"><span>${label}</span><span class="sb-tag">${tag}</span></span>
      ${barPct !== null ? `<span class="sb-mini-bar"><span class="sb-mini-fill" style="width:${barPct}%"></span></span>` : ''}
    </button>`;
  document.getElementById('navFoundation').innerHTML = mkBtn('engine', 'Master Engine', 'HOME');
  document.getElementById('navUnits').innerHTML = UNITS.map((u) => {
    const c = unitCounts(u.id);
    return mkBtn(u.id, `${u.code.replace('UNIT ', '')} · ${u.title.split('&')[0].trim()}`, `${c.done}/${c.total}`, c.pct);
  }).join('');
  document.getElementById('navPractice').innerHTML = [
    mkBtn('qbank', '14-Question Bank', `${mastered.size}/${QUESTIONS.length}`),
    mkBtn('flash', 'Active Recall Cards', 'FLIP'),
    mkBtn('exam', 'Just Before Exam', '1-PG'),
  ].join('');
  document.querySelectorAll('.sb-btn').forEach((b) =>
    b.addEventListener('click', () => { view = b.dataset.view; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); })
  );
}

function renderEngine() {
  const pct = Math.round((mastered.size / QUESTIONS.length) * 100);
  return `
    <section class="hero">
      <div class="eyebrow">NCERT Class 6 · Science (Curiosity) · Chapter 04 · First Principles</div>
      <h1>Exploring Magnets</h1>
      <p>From Reshma’s sailor story and ancient lodestones to the <strong>Law of Poles</strong>, Earth’s giant magnetic field, and the <strong>Repulsion Sure Test</strong> — learn every rule visually from first principles.</p>
    </section>
    <div class="kpi-strip">
      <div class="kpi"><div class="kpi-val">4</div><div class="kpi-lbl">Units (pp. 61–78)</div></div>
      <div class="kpi"><div class="kpi-val">14</div><div class="kpi-lbl">NCERT &amp; HOTS Questions</div></div>
      <div class="kpi"><div class="kpi-val">7</div><div class="kpi-lbl">Hands-on Activities</div></div>
      <div class="kpi"><div class="kpi-val">${mastered.size}/14</div><div class="kpi-lbl">Mastered (${pct}%)</div></div>
    </div>
    <div class="sec-head"><h2>The 3 First Principles</h2></div>
    <div class="grid-3">
      <div class="card">
        <div class="card-meta">FP-1 · Material Rule</div><h3>Fe · Ni · Co Only</h3>
        <svg viewBox="0 0 220 76" class="svg-fit" style="margin:6px 0"><rect x="12" y="18" width="88" height="40" rx="8" fill="#dcfce7" stroke="#059669"/><text x="56" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">MAGNETIC ✓</text><text x="56" y="50" text-anchor="middle" font-size="8.5" fill="#047857">Fe, Ni, Co, steel</text><rect x="120" y="18" width="88" height="40" rx="8" fill="#fee2e2" stroke="#dc2626"/><text x="164" y="36" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991b1b">NO ✗</text><text x="164" y="50" text-anchor="middle" font-size="8.5" fill="#b91c1c">Cu, Al, Ag, wood</text></svg>
        <p>Magnetism depends on atomic material, never metallic shine.</p>
      </div>
      <div class="card">
        <div class="card-meta">FP-2 · Inseparable Poles</div><h3>Always N–S Pairs</h3>
        <svg viewBox="0 0 220 76" class="svg-fit" style="margin:6px 0"><rect x="12" y="24" width="38" height="28" fill="#dc2626"/><rect x="50" y="24" width="38" height="28" fill="#2563eb"/><text x="31" y="42" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">N</text><text x="69" y="42" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">S</text><text x="108" y="42" text-anchor="middle" font-size="12" font-weight="800">⇄</text><rect x="128" y="24" width="38" height="28" fill="#dc2626"/><rect x="166" y="24" width="38" height="28" fill="#2563eb"/><text x="147" y="42" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">N</text><text x="185" y="42" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">S</text></svg>
        <p>Break any magnet → smaller complete magnets (broken faces attract!).</p>
      </div>
      <div class="card">
        <div class="card-meta">FP-3 · Sure Test</div><h3>Repulsion Proves It</h3>
        <svg viewBox="0 0 220 76" class="svg-fit" style="margin:6px 0"><rect x="20" y="24" width="52" height="28" fill="#dc2626"/><text x="46" y="42" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">N</text><text x="110" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">← →</text><rect x="148" y="24" width="52" height="28" fill="#dc2626"/><text x="174" y="42" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">N</text></svg>
        <p>Attraction happens with plain iron too; ONLY two magnets repel.</p>
      </div>
    </div>
    <div class="sec-head"><h2>Explore the 4 Units</h2></div>
    <div class="grid-2">
      ${UNITS.map((u) => { const c = unitCounts(u.id); return `<button type="button" class="card card-btn" data-jump="${u.id}"><div class="card-meta">${u.code} · ${c.done}/${c.total} Mastered</div><h3>${u.title}</h3><p>${u.sub}</p></button>`; }).join('')}
    </div>
    <div class="sec-head"><h2>External Mastery Roadmap</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Stage</th><th>Resource</th><th>DO vs SKIP</th></tr></thead><tbody>
      <tr><td><strong>Visual &amp; Intuition</strong></td><td>PhET <em>Magnet and Compass</em> + Paul Hewitt Ch 24</td><td><strong>DO:</strong> move virtual compass, flip poles. <strong>SKIP:</strong> electromagnets &amp; induction.</td></tr>
      <tr><td><strong>Core Fluency</strong></td><td>NCERT <em>Curiosity</em> Ch 4 + Exemplar + Lakhmir Singh Ch 13</td><td><strong>DO:</strong> Activities 4.1–4.7, unmarked-bars test, safe storage.</td></tr>
      <tr><td><strong>Deep Challenge</strong></td><td>Yakov Perelman + NSO Level 2</td><td><strong>DO:</strong> broken-magnet &amp; Maglev/MRI puzzles.</td></tr>
    </tbody></table></div>`;
}

function renderUnit(uid) {
  const idx = UNITS.findIndex((u) => u.id === uid), u = UNITS[idx];
  const prev = idx > 0 ? UNITS[idx - 1] : null, next = idx < UNITS.length - 1 ? UNITS[idx + 1] : null;
  let body = '';
  if (uid === 'u1') {
    body = `<div class="table-wrap"><table><thead><tr><th>Shape</th><th>Form</th><th>Everyday Use</th></tr></thead><tbody>
      <tr><td><strong>Bar magnet</strong></td><td>Rectangular block</td><td>Classroom &amp; direction finding</td></tr>
      <tr><td><strong>U-shaped / Horseshoe</strong></td><td>Bent so both poles face one side</td><td>Lifting heavy iron cleanly</td></tr>
      <tr><td><strong>Ring magnet</strong></td><td>Disc with center hole</td><td>Speakers, motors, floating toys</td></tr>
      <tr><td><strong>Cylindrical</strong></td><td>Long round rod</td><td>Science kits &amp; stirrers</td></tr>
      <tr><td><strong>Disc / Spherical</strong></td><td>Flat coins or solid balls</td><td>Pencil boxes &amp; puzzles</td></tr>
    </tbody></table></div>
    <div class="sem-box trap"><div class="sem-lbl">Classic Trap</div>Copper, aluminium, gold, and silver are shiny metals yet <strong>NON-magnetic</strong>. Only Fe, Ni, Co (+ steel) stick!</div>`;
  } else if (uid === 'u2') {
    body = `<div class="svg-card"><svg viewBox="0 0 560 116" class="svg-fit">
      <rect x="20" y="34" width="90" height="36" fill="#dc2626"/><rect x="110" y="34" width="90" height="36" fill="#2563eb"/>
      <text x="48" y="57" fill="#fff" font-size="16" font-weight="800">N</text><text x="168" y="57" fill="#fff" font-size="16" font-weight="800">S</text>
      <text x="234" y="57" text-anchor="middle" font-size="16" font-weight="800">→ snap →</text>
      <rect x="276" y="34" width="52" height="36" fill="#dc2626"/><rect x="328" y="34" width="52" height="36" fill="#2563eb"/>
      <text x="302" y="57" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">N</text><text x="354" y="57" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">S</text>
      <text x="400" y="57" text-anchor="middle" font-size="18" font-weight="900" fill="#047857">⇄</text>
      <rect x="420" y="34" width="52" height="36" fill="#dc2626"/><rect x="472" y="34" width="52" height="36" fill="#2563eb"/>
      <text x="446" y="57" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">N</text><text x="498" y="57" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">S</text>
      <text x="280" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">New S faces new N → freshly broken faces ATTRACT each other!</text>
    </svg></div>`;
  } else if (uid === 'u3') {
    body = `<div class="card"><h3>4-Step Homemade Compass (Activity 4.4)</h3><p><strong>1.</strong> Lay iron sewing needle flat. &nbsp;<strong>2.</strong> Stroke from one end to the other with ONE pole of a bar magnet. &nbsp;<strong>3.</strong> Lift straight UP (never rub back &amp; forth!) and repeat <strong>30–40 times</strong>. &nbsp;<strong>4.</strong> Float on cork in still water → points North–South!</p></div>
    <div class="sem-box amber"><div class="sem-lbl">Heritage Note · Matsya-yantra</div>Ancient Indian sailors floated a magnetized fish-shaped iron piece in oil to find North–South under overcast skies.</div>`;
  } else {
    body = `${renderPoleLab()}
    <div class="sem-box ans"><div class="sem-lbl">Safe Storage Rule</div>Store bar magnets in <strong>pairs</strong> with <strong>unlike poles side by side</strong>, a <strong>wood spacer</strong> between, and <strong>soft iron keepers</strong> across both ends. Avoid heat, drops, hammering, and phones/cards.</div>`;
  }
  return `<section class="hero"><div class="eyebrow">${u.code} · ${u.sub}</div><h1>${u.title}</h1><div style="margin-top:12px"><button type="button" class="btn-ctrl on" data-jump-q="${uid}">Practice ${u.code} Questions →</button></div></section>
  ${body}
  <div class="unit-pager">
    ${prev ? `<button type="button" class="btn-ctrl" data-jump="${prev.id}">← ${prev.code}</button>` : `<button type="button" class="btn-ctrl" data-jump="engine">← Master Engine</button>`}
    ${next ? `<button type="button" class="btn-ctrl on" data-jump="${next.id}">${next.code}: ${next.title} →</button>` : `<button type="button" class="btn-ctrl on" data-jump="exam">Just Before Exam →</button>`}
  </div>`;
}

function renderQBank() {
  const rows = QUESTIONS.map((q, i) => ({ q, i })).filter(({ q, i }) => {
    const okU = qUnitFilter === 'all' || q.u === qUnitFilter;
    const okM = qMasterFilter === 'all' || (qMasterFilter === 'done' ? mastered.has(i) : !mastered.has(i));
    const okS = !searchQ || `${q.q} ${q.tag} ${q.model} ${q.think} ${q.ans} ${q.note}`.toLowerCase().includes(searchQ);
    return okU && okM && okS;
  });
  return `<div class="sec-head" style="margin-top:0"><h2>14-Question Bank (2-Column Model)</h2></div>
  <div class="filter-bar">
    <select class="sel" id="fUnit"><option value="all">All Units</option>${UNITS.map((u) => `<option value="${u.id}" ${qUnitFilter === u.id ? 'selected' : ''}>${u.code} · ${u.title}</option>`).join('')}</select>
    <select class="sel" id="fMast"><option value="all" ${qMasterFilter === 'all' ? 'selected' : ''}>All Status</option><option value="todo" ${qMasterFilter === 'todo' ? 'selected' : ''}>Unmastered</option><option value="done" ${qMasterFilter === 'done' ? 'selected' : ''}>Mastered</option></select>
    <button type="button" class="btn-ctrl" id="expAllBtn">Expand Visible</button><button type="button" class="btn-ctrl" id="colAllBtn">Collapse All</button>
    <span style="font-size:12px;color:var(--muted);margin-left:auto">${rows.length} of ${QUESTIONS.length}</span>
  </div>
  ${rows.map(({ q, i }) => `<details class="q-card"><summary><span>${q.tag}: ${q.q}</span><span style="display:flex;gap:6px;flex-shrink:0"><span class="badge-pill">${q.model}</span><button type="button" class="master-btn ${mastered.has(i) ? 'done' : ''}" data-mast="${i}">${mastered.has(i) ? '✓ Mastered' : 'Master'}</button></span></summary>
    <div class="q-cols">
      <div class="q-left"><div class="sem-box exp" style="margin-top:0"><div class="sem-lbl">What It’s Asking</div>${q.ask}</div><div class="sem-box ans"><div class="sem-lbl">Model Answer</div>${q.ans}</div></div>
      <div class="q-right"><div class="sem-box log" style="margin-top:0"><div class="sem-lbl">Logic &amp; Side Notes</div>${q.think}</div><div class="sem-box trap"><div class="sem-lbl">Trap &amp; Paper Cue</div>${q.note}</div><button type="button" class="btn-ctrl" style="margin-top:8px;width:100%" data-jump="${q.u}">Open Source Lesson →</button></div>
    </div></details>`).join('')}`;
}

function renderFlash() {
  const pool = fcOnlyUn ? fcOrder.filter((i) => !mastered.has(i)) : fcOrder;
  if (!pool.length) return `<div class="card" style="text-align:center;padding:42px"><h3>All 14 cards mastered!</h3><button type="button" class="btn-ctrl on" id="allCardsBtn">Show All</button></div>`;
  if (fcIdx >= pool.length) fcIdx = 0;
  const qi = pool[fcIdx], item = QUESTIONS[qi];
  return `<div class="sec-head" style="margin-top:0"><h2>Active Recall Flip Cards</h2></div>
  <div class="filter-bar"><button type="button" class="btn-ctrl ${fcOnlyUn ? 'on' : ''}" id="fcUnBtn">Unmastered Only</button><button type="button" class="btn-ctrl" id="fcShufBtn">Shuffle</button><span style="font-family:var(--mono);font-size:12px;color:var(--muted);margin-left:auto">${fcIdx + 1} / ${pool.length}</span></div>
  <div class="flash-wrap">
    <div class="flash-card" id="flashCard"><div class="flash-face">${fcFlipped ? 'Answer · ' : 'Prompt · '}${item.tag}</div>${fcFlipped ? `<div class="flash-ans">${item.ans}<div class="sem-box trap" style="text-align:left;margin-top:12px">${item.note}</div></div>` : `<div class="flash-text">${item.q}</div>`}</div>
    <div class="flash-controls"><button type="button" class="btn-ctrl" id="fcPrev">← Previous</button><button type="button" class="master-btn ${mastered.has(qi) ? 'done' : ''}" style="padding:7px 14px;font-size:12px" id="fcMast">${mastered.has(qi) ? '✓ Mastered' : 'Mark Mastered'}</button><button type="button" class="btn-ctrl" id="fcNext">Next →</button></div>
    <div class="flash-hints">Space = Flip · ← → = Navigate · M = Mastered</div>
  </div>`;
}

function renderExam() {
  return `<section class="hero"><div class="eyebrow">Standalone 1-Page Crash Sheet</div><h1>Just Before Exam — Exploring Magnets</h1><p>Sure Test, inseparable poles, compass alignment, and safe storage in 60 seconds.</p></section>
  <div class="table-wrap"><table><thead><tr><th>❌ Trap</th><th>✅ Exact Rule</th></tr></thead><tbody>
    <tr><td>All metals are magnetic</td><td>Only <strong>Fe, Ni, Co</strong> (+ steel) — NOT Cu, Al, Ag!</td></tr>
    <tr><td>Attraction proves a magnet</td><td>Only <strong>REPULSION</strong> proves both are magnets!</td></tr>
    <tr><td>Breaking separates N and S</td><td>Every piece is a full N–S magnet (broken faces attract)</td></tr>
    <tr><td>Rub needle back &amp; forth</td><td>Lift up and stroke <strong>ONE direction</strong> 30–40 times</td></tr>
    <tr><td>Earth’s North is magnetic N</td><td>Compass N points North ⇒ Earth acts like magnetic <strong>South</strong> there</td></tr>
    <tr><td>Non-magnetic sheets block force</td><td>Force passes cleanly through wood, paper, plastic, glass, water</td></tr>
  </tbody></table></div>`;
}

function render() {
  renderSidebar();
  const root = document.getElementById('viewRoot');
  if (view === 'engine') root.innerHTML = renderEngine();
  else if (['u1', 'u2', 'u3', 'u4'].includes(view)) root.innerHTML = renderUnit(view);
  else if (view === 'qbank') root.innerHTML = renderQBank();
  else if (view === 'flash') root.innerHTML = renderFlash();
  else if (view === 'exam') root.innerHTML = renderExam();

  document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.jump; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  document.querySelectorAll('[data-jump-q]').forEach((b) => b.addEventListener('click', () => { qUnitFilter = b.dataset.jumpQ; view = 'qbank'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  document.getElementById('flipA')?.addEventListener('click', () => { magA = magA === 'N' ? 'S' : 'N'; render(); });
  document.getElementById('flipB')?.addEventListener('click', () => { magB = magB === 'N' ? 'S' : 'N'; render(); });
  document.querySelectorAll('[data-mast]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); const i = Number(b.dataset.mast); if (mastered.has(i)) mastered.delete(i); else mastered.add(i); saveMastered(); renderSidebar(); b.classList.toggle('done', mastered.has(i)); b.textContent = mastered.has(i) ? '✓ Mastered' : 'Master'; }));
  const fU = document.getElementById('fUnit'), fM = document.getElementById('fMast');
  if (fU) fU.addEventListener('change', (e) => { qUnitFilter = e.target.value; render(); });
  if (fM) fM.addEventListener('change', (e) => { qMasterFilter = e.target.value; render(); });
  document.getElementById('expAllBtn')?.addEventListener('click', () => document.querySelectorAll('#viewRoot details.q-card').forEach((d) => { d.open = true; }));
  document.getElementById('colAllBtn')?.addEventListener('click', () => document.querySelectorAll('#viewRoot details.q-card').forEach((d) => { d.open = false; }));
  document.getElementById('flashCard')?.addEventListener('click', () => { fcFlipped = !fcFlipped; render(); });
  document.getElementById('fcPrev')?.addEventListener('click', () => { fcIdx = Math.max(0, fcIdx - 1); fcFlipped = false; render(); });
  document.getElementById('fcNext')?.addEventListener('click', () => { fcIdx++; fcFlipped = false; render(); });
  document.getElementById('fcUnBtn')?.addEventListener('click', () => { fcOnlyUn = !fcOnlyUn; fcIdx = 0; fcFlipped = false; render(); });
  document.getElementById('allCardsBtn')?.addEventListener('click', () => { fcOnlyUn = false; fcIdx = 0; render(); });
  document.getElementById('fcShufBtn')?.addEventListener('click', () => { fcOrder = [...fcOrder].sort(() => Math.random() - 0.5); fcIdx = 0; fcFlipped = false; render(); });
  document.getElementById('fcMast')?.addEventListener('click', () => { const pool = fcOnlyUn ? fcOrder.filter((i) => !mastered.has(i)) : fcOrder; const qi = pool[fcIdx]; if (mastered.has(qi)) mastered.delete(qi); else mastered.add(qi); saveMastered(); render(); });
}

document.getElementById('globalSearch').addEventListener('input', (e) => { searchQ = e.target.value.trim().toLowerCase(); if (searchQ && view !== 'qbank') view = 'qbank'; render(); });
document.getElementById('teachBtn').addEventListener('click', (e) => { const on = document.body.classList.toggle('teach-mode'); e.target.classList.toggle('on', on); });
document.getElementById('themeBtn').addEventListener('click', (e) => { const d = document.documentElement.getAttribute('data-theme') !== 'dark'; document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light'); e.target.textContent = d ? '☀' : '☾'; });
document.getElementById('resetBtn').addEventListener('click', () => { if (confirm('Reset all Magnets progress?')) { mastered.clear(); saveMastered(); render(); } });
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); document.getElementById('globalSearch').focus(); }
  if (view === 'flash' && document.activeElement.tagName !== 'INPUT') {
    if (e.code === 'Space') { e.preventDefault(); fcFlipped = !fcFlipped; render(); }
    if (e.key === 'ArrowRight') { fcIdx++; fcFlipped = false; render(); }
    if (e.key === 'ArrowLeft') { fcIdx = Math.max(0, fcIdx - 1); fcFlipped = false; render(); }
    if (e.key.toLowerCase() === 'm') document.getElementById('fcMast')?.click();
  }
});

render();

import { renderChordLab, renderAngleLab, renderCyclicLab } from './labs.js';
import { renderTheoremSVG } from './theorem-svgs.js';
import { QUESTIONS } from './questions-data.js';

const STORE_KEY = 'math09_hub_mastered_v1';
let mastered = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
let view = 'engine';
let searchQ = '';
let qUnitFilter = 'all';
let qMasterFilter = 'all';
let labChordD = 6, labAnglePos = -90, labAngleSpan = 120, labCyclicA = 78;
let proofCase = 0, proofHideSteps = false;
let fcIdx = 0, fcFlipped = false, fcOnlyUn = false, fcOrder = QUESTIONS.map((_, i) => i);

const UNITS = [
  { id: 'u1', code: 'UNIT I', title: 'Chords & Central Symmetry', sub: 'Thms 9.1–9.2 · Ex 9.1', tiers: ['e91'], qRange: 'Ex 9.1 (Q1–2)' },
  { id: 'u2', code: 'UNIT II', title: 'Perpendiculars & Pythagoras', sub: 'Thms 9.3–9.6 · Ex 9.2', tiers: ['e92'], qRange: 'Ex 9.2 (Q1–6)' },
  { id: 'u3', code: 'UNIT III', title: 'Arcs & Inscribed Angles', sub: 'Thms 9.7–9.9 · Semicircle', tiers: ['ex', 'e93'], qRange: 'Ex 9.3 + Examples' },
  { id: 'u4', code: 'UNIT IV', title: 'Cyclic Quads & Concyclicity', sub: 'Thms 9.10–9.11 · IAT Edge', tiers: ['iat'], qRange: 'Cyclic + IAT (3)' },
];

const THEOREMS = [
  { u: 'u1', id: '9.1', title: 'Thm 9.1 · Equal chords subtend equal central angles', model: 'SSS Congruence', given: 'Circle (O), AB = CD', prove: '∠AOB = ∠COD', steps: ['OA = OC, OB = OD (radii), AB = CD (given).', 'By SSS, △AOB ≅ △COD.', 'By CPCT, ∠AOB = ∠COD.'] },
  { u: 'u1', id: '9.2', title: 'Thm 9.2 (Converse) · Equal central angles ⇒ equal chords', model: 'SAS Congruence', given: 'Circle (O), ∠AOB = ∠COD', prove: 'AB = CD', steps: ['OA = OC, ∠AOB = ∠COD (given), OB = OD.', 'By SAS, △AOB ≅ △COD.', 'By CPCT, AB = CD.'] },
  { u: 'u2', id: '9.3', title: 'Thm 9.3 · Perpendicular from centre bisects the chord', model: 'RHS Congruence', given: 'OM ⊥ AB', prove: 'AM = BM', steps: ['Join OA, OB (radii).', 'In right △OMA, △OMB: ∠M = 90°, OA = OB, OM common.', 'By RHS, △OMA ≅ △OMB ⇒ AM = BM.'] },
  { u: 'u2', id: '9.4', title: 'Thm 9.4 (Converse) · Bisector from centre is ⊥ to chord', model: 'SSS + Linear Pair', given: 'AM = BM', prove: 'OM ⊥ AB', steps: ['Join OA, OB ⇒ SSS congruence.', 'CPCT gives ∠OMA = ∠OMB.', 'Linear pair = 180° ⇒ each is 90° ⇒ OM ⊥ AB.'] },
  { u: 'u2', id: '9.5', title: 'Thm 9.5 · Equal chords are equidistant from centre', model: 'RHS + Thm 9.3', given: 'AB = CD, OL ⊥ AB, OM ⊥ CD', prove: 'OL = OM', steps: ['Thm 9.3 gives AL = ½AB = ½CD = CM.', 'Right △OLA, △OMC: OA = OC, AL = CM.', 'By RHS, △OLA ≅ △OMC ⇒ OL = OM.'] },
  { u: 'u2', id: '9.6', title: 'Thm 9.6 (Converse) · Equidistant chords are equal', model: 'RHS + Thm 9.3', given: 'OL ⊥ AB, OM ⊥ CD, OL = OM', prove: 'AB = CD', steps: ['Right △OLA ≅ △OMC (RHS) ⇒ AL = CM.', 'By Thm 9.3, AB = 2AL = 2CM = CD.'] },
  { u: 'u3', id: '9.7', title: 'Thm 9.7 · Central angle = 2 × inscribed angle', model: 'Exterior Angle Engine', given: 'Arc PQ, centre O, point A on circle', prove: '∠POQ = 2∠PAQ (reflex on major arc)', steps: ['Extend AO to B. In isosceles △OAP, exterior ∠BOP = 2∠OAP.', 'In isosceles △OAQ, exterior ∠BOQ = 2∠OAQ.', 'Add: ∠POQ = 2∠PAQ. Corollary: diameter (180°) ⇒ semicircle = 90°.'] },
  { u: 'u3', id: '9.8', title: 'Thm 9.8 · Angles in the same segment are equal', model: 'Transitivity', given: 'A, B on same side of PQ', prove: '∠PAQ = ∠PBQ', steps: ['Thm 9.7: ∠POQ = 2∠PAQ and ∠POQ = 2∠PBQ.', 'Equate: ∠PAQ = ∠PBQ.'] },
  { u: 'u3', id: '9.9', title: 'Thm 9.9 (Converse) · Same-side equal angles ⇒ concyclic', model: 'Proof by Contradiction', given: '∠ACB = ∠ADB on same side', prove: 'A, B, C, D concyclic', steps: ['Draw circle through A, B, C. Suppose D misses it; AD meets circle at D′.', 'Thm 9.8 ⇒ ∠ACB = ∠AD′B ⇒ ∠ADB = ∠AD′B.', 'Contradicts exterior angle theorem unless D = D′!'] },
  { u: 'u4', id: '9.10', title: 'Thm 9.10 · Opposite angles of cyclic quad sum to 180°', model: '360° Complete Angle', given: 'Cyclic quad ABCD', prove: '∠A + ∠C = 180°', steps: ['Join OB, OD. Thm 9.7: θ₁ = 2∠A, reflex θ₂ = 2∠C.', 'Since θ₁ + θ₂ = 360°, 2(∠A + ∠C) = 360° ⇒ ∠A + ∠C = 180°.'] },
  { u: 'u4', id: '9.11', title: 'Thm 9.11 (Converse) · Opposite sum 180° ⇒ cyclic', model: 'Proof by Contradiction', given: '∠B + ∠D = 180°', prove: 'ABCD is cyclic', steps: ['Draw circle through A, B, C. If D misses it, AD meets circle at D′.', 'Cyclic ABCD′ ⇒ ∠B + ∠AD′C = 180° ⇒ ∠AD′C = ∠ADC.', 'Contradiction unless D = D′!'] },
];

const PROOF_CASES = [
  { tag: 'Ex 9.2 Q5', title: 'Reshma–Salma–Mandip (9.6 m)', layers: ['Spot the hidden kite: OR = OM = 5 m and SR = SM = 6 m ⇒ OS ⊥ RM and bisects RM.', 'Drop OK ⊥ RS → RK = 3 m → 3-4-5 triple gives OK = 4 m.', 'Compute Area(△ORS) TWO ways: ½(6)(4) = 12 m² = ½(5)(RL) ⇒ RL = 4.8 m.', 'Final answer: RM = 2 × 4.8 = 9.6 m.'], note: 'Whenever Pythagoras looks messy, ask: “Can I compute this triangle’s AREA two different ways?”' },
  { tag: 'Ex 9.2 Q6', title: 'Circular Park String (20√3 m)', layers: ['Equal spacing on circle ⇒ equilateral △ASD (side = 2a, half-side SM = a).', 'By symmetry, centre O is the centroid (2:1 split!) ⇒ OM = ½(20) = 10 m.', 'In right △OMS: a² = 20² − 10² = 300 ⇒ a = 10√3 m.', 'Final answer: each string = 2a = 20√3 m (shortcut: R√3).'], note: 'Any equilateral triangle inscribed in a circle of radius R has side R√3.' },
  { tag: 'Ex 9.3 Q8', title: 'Isosceles Trapezium is Cyclic', layers: ['Target: apply Thm 9.11 (show ∠A + ∠C = 180°).', 'Draw altitudes AE ⊥ CD and BF ⊥ CD (equal heights between parallel lines!).', 'RHS congruence: △AED ≅ △BFC (AD=BC, AE=BF) ⇒ ∠D = ∠C.', 'Parallel co-interior ∠A + ∠D = 180° ⇒ substitute ∠D = ∠C ⇒ ∠A + ∠C = 180° ⇒ cyclic!'], note: 'Parallel lines ALWAYS offer equal perpendicular heights — draw altitudes!' },
  { tag: 'Example 5', title: 'Angle Bisectors Form a Cyclic Quad', layers: ['Keep angles symbolic: ∠A, ∠B, ∠C, ∠D (no fake numbers!).', 'In △AEB: ∠AEB = 180° − ½(∠A + ∠B) = ∠FEH (vertically opposite).', 'Symmetrically, ∠FGH = 180° − ½(∠C + ∠D).', 'Add: 360° − ½(360°) = 180° ⇒ Thm 9.11 proves EFGH is cyclic!'], note: 'Keeping variables symbolic lets the 360° total cancel cleanly.' },
  { tag: 'IAT Twist 3', title: 'Broken Ceramic Plate Radius', layers: ['Mark chord AC = 2a and sagitta height h from midpoint M straight up to rim B.', 'Centre O satisfies OB = R and OM = R − h.', 'Pythagoras in △OMA: R² = (R − h)² + a².', 'Cancel R² ⇒ R = (a² + h²) / (2h). Maximize chord AC to reduce % error in h!'], note: 'Real experimental physics uses Class 9 circles directly!' },
];

function saveMastered() { localStorage.setItem(STORE_KEY, JSON.stringify([...mastered])); }
function qUnit(q) {
  if (q.tier === 'e91') return 'u1';
  if (q.tier === 'e92') return 'u2';
  if (q.tier === 'iat') return 'u4';
  return 'u3';
}
function unitCounts(uid) {
  const list = QUESTIONS.map((q, i) => ({ q, i })).filter((x) => qUnit(x.q) === uid);
  const done = list.filter((x) => mastered.has(x.i)).length;
  return { total: list.length, done, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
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
    mkBtn('qbank', '29-Question Bank', `${mastered.size}/${QUESTIONS.length}`),
    mkBtn('prooflab', 'Proof & Case Lab', '5'),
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
      <div class="eyebrow">NCERT Class 9 · Mathematics · Chapter 09 · First Principles</div>
      <h1>Circles: One Fixed Radius Unlocks Everything</h1>
      <p>Every theorem, numerical, and multi-step proof in this chapter grows out of <strong>one axiom</strong> — <code>OA = OB = r</code>. Learn the root principles once, play with the 3 live geometry labs, and solve all 29 problems without rote memorization.</p>
    </section>

    <div class="kpi-strip">
      <div class="kpi"><div class="kpi-val">4</div><div class="kpi-lbl">Core Units (Thms 9.1–9.11)</div></div>
      <div class="kpi"><div class="kpi-val">29</div><div class="kpi-lbl">Worked Problems (Full Logic)</div></div>
      <div class="kpi"><div class="kpi-val">3</div><div class="kpi-lbl">Live Interactive SVG Labs</div></div>
      <div class="kpi"><div class="kpi-val">${mastered.size}/29</div><div class="kpi-lbl">Questions Mastered (${pct}%)</div></div>
    </div>

    <div class="sec-head"><h2>The 3 First Principles</h2><p>Master these three axioms and all 11 theorems derive cleanly on blank paper.</p></div>
    <div class="grid-3">
      <div class="card">
        <div class="card-meta">FP-1 · Symmetry</div>
        <h3>Fixed Radius (OA = OB = r)</h3>
        <svg viewBox="0 0 220 96" class="svg-fit" style="margin:6px 0"><polygon points="110,12 46,80 174,80" fill="#eef2ff" stroke="#1e40af" stroke-width="2"/><line x1="72" y1="42" x2="82" y2="50" stroke="#dc2626" stroke-width="2.2"/><line x1="148" y1="42" x2="138" y2="50" stroke="#dc2626" stroke-width="2.2"/><text x="110" y="9" text-anchor="middle" font-size="9" font-weight="800" fill="#1e40af">O</text><text x="68" y="75" font-size="9" font-weight="800" fill="#047857">θ</text><text x="144" y="75" font-size="9" font-weight="800" fill="#047857">θ</text></svg>
        <p>Joining any chord’s endpoints to centre O immediately builds an <strong>isosceles triangle</strong>.</p>
        <div class="without">Without it: chord proofs have no equal sides to lock congruence.</div>
      </div>
      <div class="card">
        <div class="card-meta">FP-2 · Right-Triangle Lock</div>
        <h3>OM ⊥ AB Bisects the Chord</h3>
        <svg viewBox="0 0 220 96" class="svg-fit" style="margin:6px 0"><circle cx="110" cy="48" r="38" fill="#fff" stroke="#1e40af" stroke-width="1.6"/><line x1="79" y1="68" x2="141" y2="68" stroke="#0f172a" stroke-width="2.6"/><line x1="110" y1="48" x2="110" y2="68" stroke="#059669" stroke-width="2"/><line x1="110" y1="48" x2="141" y2="68" stroke="#dc2626" stroke-width="1.6"/><rect x="110" y="60" width="8" height="8" fill="none" stroke="#059669" stroke-width="1.4"/><text x="110" y="42" text-anchor="middle" font-size="9" font-weight="800">O</text></svg>
        <p>One perpendicular splits a chord in half and yields <code>r² = d² + (L/2)²</code>.</p>
        <div class="without">Without it: you cannot compute distances or lengths with Pythagoras.</div>
      </div>
      <div class="card">
        <div class="card-meta">FP-3 · Doubling Engine</div>
        <h3>Exterior Angle = 2θ</h3>
        <svg viewBox="0 0 220 96" class="svg-fit" style="margin:6px 0"><line x1="30" y1="76" x2="196" y2="76" stroke="#94a3b8" stroke-dasharray="3,3"/><polygon points="94,16 38,76 132,76" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/><text x="54" y="71" font-size="9" font-weight="800" fill="#6d28d9">θ</text><text x="90" y="34" font-size="9" font-weight="800" fill="#6d28d9">θ</text><text x="150" y="66" font-size="11" font-weight="900" fill="#dc2626">2θ!</text></svg>
        <p>In isosceles △OAP, the exterior angle doubles the base angle → <code>∠POQ = 2∠PAQ</code>.</p>
        <div class="without">Without it: Theorems 9.7–9.11 feel like arbitrary memorized facts.</div>
      </div>
    </div>

    <div class="sec-head"><h2>The Master Systems Map</h2><p>Watch how one root symmetry branches cleanly into every unit.</p></div>
    <div class="svg-card">
      <svg viewBox="0 0 760 170" class="svg-fit">
        <defs><marker id="msA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#1e40af"/></marker></defs>
        <rect x="14" y="54" width="150" height="62" rx="10" fill="#eef2ff" stroke="#1e40af" stroke-width="2"/>
        <text x="89" y="80" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#1e40af">OA = OB = r</text>
        <text x="89" y="99" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#3a414c">Isosceles △ Symmetry</text>

        <path d="M 164 74 L 222 44" stroke="#1e40af" stroke-width="2" marker-end="url(#msA)"/>
        <path d="M 164 96 L 222 126" stroke="#1e40af" stroke-width="2" marker-end="url(#msA)"/>

        <rect x="226" y="16" width="150" height="54" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
        <text x="301" y="39" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#047857">UNIT I (9.1–9.2)</text>
        <text x="301" y="55" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#16181d">Chords ↔ Central ∠</text>

        <rect x="226" y="100" width="150" height="54" rx="10" fill="#f5f3ff" stroke="#6d28d9" stroke-width="1.8"/>
        <text x="301" y="123" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#6d28d9">UNIT III (9.7–9.9)</text>
        <text x="301" y="139" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#16181d">Central = 2 × Inscribed</text>

        <path d="M 376 43 L 430 43" stroke="#1e40af" stroke-width="2" marker-end="url(#msA)"/>
        <path d="M 376 127 L 430 127" stroke="#1e40af" stroke-width="2" marker-end="url(#msA)"/>

        <rect x="434" y="16" width="152" height="54" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="510" y="39" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#1d4ed8">UNIT II (9.3–9.6)</text>
        <text x="510" y="55" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#16181d">OM ⊥ AB &amp; Pythagoras</text>

        <rect x="434" y="100" width="152" height="54" rx="10" fill="#fff1f2" stroke="#be123c" stroke-width="1.8"/>
        <text x="510" y="123" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#be123c">UNIT IV (9.10–9.11)</text>
        <text x="510" y="139" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#16181d">Cyclic Sum = 180°</text>

        <path d="M 586 43 L 620 74" stroke="#1e40af" stroke-width="1.8" marker-end="url(#msA)"/>
        <path d="M 586 127 L 620 96" stroke="#1e40af" stroke-width="1.8" marker-end="url(#msA)"/>

        <rect x="624" y="56" width="122" height="58" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="685" y="81" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#b45309">MASTERY</text>
        <text x="685" y="98" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#16181d">Proof &amp; IAT Lab</text>
      </svg>
    </div>

    <div class="sec-head"><h2>Explore the 4 Units &amp; Practice Labs</h2><p>Jump straight into any unit or test yourself in the Proof &amp; Case Lab.</p></div>
    <div class="grid-3">
      ${UNITS.map((u) => {
        const c = unitCounts(u.id);
        return `<button type="button" class="card card-btn" data-jump="${u.id}">
          <div class="card-meta">${u.code} · ${c.done}/${c.total} Mastered</div>
          <h3>${u.title}</h3>
          <p>${u.sub} · ${u.qRange}</p>
        </button>`;
      }).join('')}
      <button type="button" class="card card-btn dashed" data-jump="prooflab">
        <div class="card-meta" style="color:var(--sem-amber)">PRACTICE · PROOF LAB</div>
        <h3>5 Signature Proof Cases</h3>
        <p>Step-by-step self-test with Hide/Show Steps (Reshma–Salma, Park, Trapezium, Bisectors, Broken Plate).</p>
      </button>
      <button type="button" class="card card-btn dashed" data-jump="flash">
        <div class="card-meta" style="color:var(--sem-ans)">RECALL · FLIP CARDS</div>
        <h3>29 Active Recall Cards</h3>
        <p>Keyboard flip practice (Space / ← → / M) with Unmastered-Only focus filter.</p>
      </button>
    </div>

    <div class="sec-head"><h2>Your 5 Thinking Models Toolkit</h2><p>Transferable habits that win marks across Class 9, 10, 11 &amp; 12.</p></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Model</th><th>Core Rule</th><th>How It Wins Marks</th></tr></thead>
        <tbody>
          <tr><td><strong>1. First Principles</strong></td><td>Start from <code>OA = OB = r</code></td><td>Unlocks isosceles triangles in almost every proof automatically.</td></tr>
          <tr><td><strong>2. Auxiliary Construction</strong></td><td>Add the missing radius or altitude</td><td>Turns Ex 9.3 Q8, Example 1 &amp; Example 2 into 4-line solutions.</td></tr>
          <tr><td><strong>3. Converse &amp; Contradiction</strong></td><td>Flip Given ↔ To Prove; test “what if not?”</td><td>Nails Thms 9.2, 9.4, 9.6, 9.9, and 9.11 effortlessly.</td></tr>
          <tr><td><strong>4. Case Analysis</strong></td><td>Check major vs minor · same vs opposite side</td><td>Eliminates reflex-angle &amp; parallel-chord subtraction traps.</td></tr>
          <tr><td><strong>5. Area Two Ways</strong></td><td>½ b₁h₁ = ½ b₂h₂ on the same triangle</td><td>Solves Ex 9.2 Q5 (9.6 m) in 3 lines without messy algebra.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="sec-head"><h2>External Mastery Roadmap</h2><p>Exact resources to pair with this chapter.</p></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Stage</th><th>Resource &amp; Sections</th><th>DO vs SKIP</th></tr></thead>
        <tbody>
          <tr><td><strong>Visual &amp; Intuition</strong></td><td>GeoGebra Circle Applets + <em>AoPS Intro to Geometry</em> Ch 9</td><td><strong>DO:</strong> drag arcs &amp; cyclic vertices. <strong>SKIP:</strong> power of a point &amp; radical axes.</td></tr>
          <tr><td><strong>Core Fluency</strong></td><td>NCERT Class 9 Ch 9 (Thms 9.1–9.11, Ex 9.1–9.3) + Exemplar + R.D. Sharma</td><td><strong>DO:</strong> formal proofs for all 11 theorems &amp; Exemplar MCQs. <strong>SKIP:</strong> repetitive drill once automatic.</td></tr>
          <tr><td><strong>Deep Challenge</strong></td><td><em>Challenge &amp; Thrill of Pre-College Maths</em> Ch 2</td><td><strong>DO:</strong> multi-step angle chasing &amp; concyclicity. <strong>SKIP:</strong> Ptolemy &amp; nine-point circle.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="sec-head"><h2>Bridge Forward → Class 11 &amp; 12</h2></div>
    <div class="grid-3">
      <div class="card"><div class="card-meta">Coordinate Geometry</div><h3>(x−h)² + (y−k)² = r²</h3><p>Thm 9.3 becomes chord length <code>2√(r²−d²)</code> from point-to-line distance.</p></div>
      <div class="card"><div class="card-meta">Trigonometry</div><h3>Sine Rule &amp; Radians</h3><p>Central angle drives <code>θ = l/r</code>, chord <code>2R sin(θ/2)</code>, and <code>a/sin A = 2R</code>.</p></div>
      <div class="card"><div class="card-meta">Physics</div><h3>Circular Motion &amp; Loops</h3><p>Isosceles Δr triangle derives <code>a_c = v²/r</code>; symmetry powers Biot–Savart loops.</p></div>
    </div>`;
}

function renderUnit(uid) {
  const idx = UNITS.findIndex((u) => u.id === uid);
  const u = UNITS[idx];
  const thms = THEOREMS.filter((t) => t.u === uid);
  const labHtml = uid === 'u2' ? renderChordLab(labChordD) : uid === 'u3' ? renderAngleLab(labAnglePos, labAngleSpan) : uid === 'u4' ? renderCyclicLab(labCyclicA) : '';
  const prev = idx > 0 ? UNITS[idx - 1] : null;
  const next = idx < UNITS.length - 1 ? UNITS[idx + 1] : null;

  return `
    <section class="hero">
      <div class="eyebrow">${u.code} · ${u.sub}</div>
      <h1>${u.title}</h1>
      <p>Study the visual model below, prove each theorem on paper, then jump straight into ${u.qRange}.</p>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        <button type="button" class="btn-ctrl on" data-jump-q="${uid}">Practice ${u.code} Questions →</button>
        <button type="button" class="btn-ctrl" data-jump="flash">Open Flip Cards</button>
      </div>
    </section>

    ${labHtml ? `<div id="unitLabWrap">${labHtml}</div>` : ''}

    ${uid === 'u1' ? `<div class="sec-head"><h2>Essential Definitions (Zero Gaps)</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Term</th><th>Exact Definition</th></tr></thead><tbody>
      <tr><td><strong>Circle &amp; Radius (r)</strong></td><td>All points in a plane at fixed distance r from fixed centre O.</td></tr>
      <tr><td><strong>Chord &amp; Diameter</strong></td><td>Segment joining 2 points on circle; diameter (2r) passes through O (longest chord!).</td></tr>
      <tr><td><strong>Minor / Major Arc</strong></td><td>Continuous piece of circle shorter / longer than a semicircle.</td></tr>
      <tr><td><strong>Segment &amp; Sector</strong></td><td>Segment = chord + arc; Sector = arc + 2 radii.</td></tr>
      <tr><td><strong>Congruent Circles</strong></td><td>Two circles with equal radii (r₁ = r₂).</td></tr>
      <tr><td><strong>Concyclic &amp; Cyclic Quad</strong></td><td>Points lying on one circle; quad with all 4 vertices on one circle.</td></tr>
    </tbody></table></div>` : ''}

    <div class="sec-head"><h2>Theorems &amp; Formal Proofs (With Diagrams)</h2></div>
    ${thms.map((t) => `
      <details class="q-card" open>
        <summary><span>${t.title}</span><span class="badge-pill">${t.model}</span></summary>
        <div style="padding:14px 18px">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;align-items:center">
            ${renderTheoremSVG(t.id)}
            <div>
              <div class="sem-box log" style="margin-top:0"><div class="sem-lbl">Setup</div><strong>Given:</strong> ${t.given} &nbsp;·&nbsp; <strong>To Prove:</strong> ${t.prove}</div>
              <div class="sem-box ans"><div class="sem-lbl">Step-by-Step Proof</div><ol style="margin:4px 0 0;padding-left:18px">${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>
            </div>
          </div>
        </div>
      </details>`).join('')}

    <div class="unit-pager">
      ${prev ? `<button type="button" class="btn-ctrl" data-jump="${prev.id}">← ${prev.code}: ${prev.title}</button>` : `<button type="button" class="btn-ctrl" data-jump="engine">← Master Engine</button>`}
      ${next ? `<button type="button" class="btn-ctrl on" data-jump="${next.id}">${next.code}: ${next.title} →</button>` : `<button type="button" class="btn-ctrl on" data-jump="exam">Just Before Exam →</button>`}
    </div>`;
}

function renderQBank() {
  const rows = QUESTIONS.map((q, i) => ({ q, i })).filter(({ q, i }) => {
    const okU = qUnitFilter === 'all' || qUnit(q) === qUnitFilter;
    const okM = qMasterFilter === 'all' || (qMasterFilter === 'done' ? mastered.has(i) : !mastered.has(i));
    const okS = !searchQ || `${q.q} ${q.tag} ${q.model} ${q.think} ${q.ans} ${q.note}`.toLowerCase().includes(searchQ);
    return okU && okM && okS;
  });

  return `
    <div class="sec-head" style="margin-top:0"><h2>29-Question Bank (2-Column Model)</h2><p>Structured answer left · Logic, trap &amp; source unit link right.</p></div>
    <div class="filter-bar">
      <select class="sel" id="fUnit">
        <option value="all" ${qUnitFilter === 'all' ? 'selected' : ''}>All Units</option>
        ${UNITS.map((u) => `<option value="${u.id}" ${qUnitFilter === u.id ? 'selected' : ''}>${u.code} · ${u.title}</option>`).join('')}
      </select>
      <select class="sel" id="fMast">
        <option value="all" ${qMasterFilter === 'all' ? 'selected' : ''}>All Status</option>
        <option value="todo" ${qMasterFilter === 'todo' ? 'selected' : ''}>Unmastered Only</option>
        <option value="done" ${qMasterFilter === 'done' ? 'selected' : ''}>Mastered Only</option>
      </select>
      <button type="button" class="btn-ctrl" id="expAllBtn">Expand Visible</button>
      <button type="button" class="btn-ctrl" id="colAllBtn">Collapse All</button>
      <span style="font-size:12px;color:var(--muted);margin-left:auto">${rows.length} of ${QUESTIONS.length} shown</span>
    </div>

    ${rows.map(({ q, i }) => `
      <details class="q-card">
        <summary>
          <span>${q.tag}: ${q.q}</span>
          <span style="display:flex;gap:6px;align-items:center;flex-shrink:0">
            <span class="badge-pill">${q.model}</span>
            <button type="button" class="master-btn ${mastered.has(i) ? 'done' : ''}" data-mast="${i}">${mastered.has(i) ? '✓ Mastered' : 'Master'}</button>
          </span>
        </summary>
        <div class="q-cols">
          <div class="q-left">
            <div class="sem-box exp" style="margin-top:0"><div class="sem-lbl">What It’s Really Asking</div>${q.ask}</div>
            <div class="sem-box ans"><div class="sem-lbl">Model Answer / Formal Proof</div>${q.ans}</div>
          </div>
          <div class="q-right">
            <div class="sem-box log" style="margin-top:0"><div class="sem-lbl">Logic &amp; Side Notes</div>${q.think}</div>
            <div class="sem-box trap"><div class="sem-lbl">Exam Trap &amp; Paper Cue</div>${q.note}</div>
            <button type="button" class="btn-ctrl" style="margin-top:8px;width:100%" data-jump="${qUnit(q)}">Open Source Lesson →</button>
          </div>
        </div>
      </details>`).join('')}`;
}

function renderProofLab() {
  const c = PROOF_CASES[proofCase];
  return `
    <div class="sec-head" style="margin-top:0"><h2>Proof &amp; Case Lab (5 Signature Multi-Step Problems)</h2><p>Toggle self-test mode to hide the layers and recall each step on blank paper first.</p></div>
    <div class="filter-bar">
      ${PROOF_CASES.map((pc, i) => `<button type="button" class="btn-ctrl ${i === proofCase ? 'on' : ''}" data-pc="${i}">${pc.tag}</button>`).join('')}
      <button type="button" class="btn-ctrl" style="margin-left:auto" id="toggleStepsBtn">${proofHideSteps ? 'Show All Steps' : 'Hide Steps (Self-Test)'}</button>
    </div>
    <div class="card">
      <div class="card-meta">${c.tag}</div>
      <h3>${c.title}</h3>
      ${proofHideSteps
        ? `<div class="sem-box amber"><div class="sem-lbl">Self-Test Active</div>Work out all 4 proof steps on blank paper, then click <strong>Show All Steps</strong> above.</div>`
        : c.layers.map((l, i) => `<div class="sem-box ${i === 3 ? 'ans' : 'log'}"><div class="sem-lbl">Layer ${i + 1}</div>${l}</div>`).join('')}
      <div class="sem-box exp teach-only" style="margin-top:12px"><div class="sem-lbl">Teach Mode · Examiner Insight</div>${c.note}</div>
    </div>`;
}

function renderFlash() {
  const pool = fcOnlyUn ? fcOrder.filter((i) => !mastered.has(i)) : fcOrder;
  if (!pool.length) return `<div class="card" style="text-align:center;padding:42px"><h3>All cards mastered!</h3><button type="button" class="btn-ctrl on" id="allCardsBtn">Show All 29 Cards</button></div>`;
  if (fcIdx >= pool.length) fcIdx = 0;
  const qi = pool[fcIdx];
  const item = QUESTIONS[qi];
  return `
    <div class="sec-head" style="margin-top:0"><h2>Active Recall Flip Cards</h2><p>Click card or press <code>Space</code> to flip. Use <code>←</code> / <code>→</code> to move and <code>M</code> to mark mastered.</p></div>
    <div class="filter-bar">
      <button type="button" class="btn-ctrl ${fcOnlyUn ? 'on' : ''}" id="fcUnBtn">Unmastered Only</button>
      <button type="button" class="btn-ctrl" id="fcShufBtn">Shuffle</button>
      <span style="font-family:var(--mono);font-size:12px;color:var(--muted);margin-left:auto">${fcIdx + 1} / ${pool.length}</span>
    </div>
    <div class="flash-wrap">
      <div class="flash-card" id="flashCard">
        <div class="flash-face">${fcFlipped ? 'Answer · ' : 'Prompt · '}${item.tag} (${item.model})</div>
        ${fcFlipped ? `<div class="flash-ans">${item.ans}<div class="sem-box trap" style="text-align:left;margin-top:14px">${item.note}</div></div>` : `<div class="flash-text">${item.q}</div>`}
      </div>
      <div class="flash-controls">
        <button type="button" class="btn-ctrl" id="fcPrev">← Previous</button>
        <button type="button" class="master-btn ${mastered.has(qi) ? 'done' : ''}" style="padding:7px 14px;font-size:12px" id="fcMast">${mastered.has(qi) ? '✓ Mastered' : 'Mark Mastered'}</button>
        <button type="button" class="btn-ctrl" id="fcNext">Next →</button>
      </div>
      <div class="flash-hints">Space = Flip · ← → = Navigate · M = Mastered</div>
    </div>`;
}

function renderExam() {
  return `
    <section class="hero">
      <div class="eyebrow">Standalone 1-Page Crash Sheet</div>
      <h1>Just Before Exam — Circles Ch 9</h1>
      <p>Fast formulas, contrast rules, and the top 6 red-pen traps that cost students easy marks.</p>
    </section>
    <div class="grid-2">
      <div class="card"><h3>Unit I · Chords &amp; Angles</h3><p>Equal chords ⇔ equal central angles (SSS/SAS). <em>Check: same or congruent circles!</em></p></div>
      <div class="card"><h3>Unit II · Distance &amp; Pythagoras</h3><p>OM ⊥ AB bisects AB. Always use <code>r² = d² + (L/2)²</code>. Triples: 3-4-5, 6-8-10, 5-12-13.</p></div>
      <div class="card"><h3>Unit III · 2 : 1 Angle Rule</h3><p>Central = 2 × inscribed. Semicircle = <strong>90°</strong>. Same segment = equal angles.</p></div>
      <div class="card"><h3>Unit IV · Cyclic Quads</h3><p>Opposite sum = <strong>180°</strong>. Exterior angle = opposite interior angle. Cyclic parallelogram = rectangle.</p></div>
    </div>
    <div class="sec-head"><h2>Complete Formula &amp; Identity Sheet (All 10)</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Formula / Relation</th><th>Meaning</th><th>When to Use</th></tr></thead><tbody>
      <tr><td><code>r = OA = OB = OC</code></td><td>All radii equal</td><td>First step to build isosceles triangles</td></tr>
      <tr><td><code>d = 2r</code></td><td>Diameter = longest chord</td><td>Semicircle 90° &amp; chord bounds</td></tr>
      <tr><td><code>AM = MB = L/2</code></td><td>OM ⊥ AB bisects chord</td><td>Before Pythagoras!</td></tr>
      <tr><td><code>r² = d² + (L/2)²</code></td><td>Right-triangle lock</td><td>Find r, d, or L</td></tr>
      <tr><td><code>∠POQ = 2∠PAQ</code></td><td>Central = 2 × inscribed</td><td>Watch reflex on minor arc!</td></tr>
      <tr><td><code>∠ in semicircle = 90°</code></td><td>Diameter subtends 90°</td><td>Collinearity (90°+90°=180°)</td></tr>
      <tr><td><code>∠PAQ = ∠PBQ</code></td><td>Same segment equal</td><td>Angle chasing across chords</td></tr>
      <tr><td><code>∠A + ∠C = 180°</code></td><td>Opposite cyclic sum</td><td>Cyclic quads &amp; concyclicity</td></tr>
      <tr><td><code>∠ext = ∠opp int</code></td><td>Extended cyclic side</td><td>Saves 2 algebraic steps</td></tr>
      <tr><td><code>OO′ ⊥ AB, AC = CB</code></td><td>Line of centres bisects common chord</td><td>Two-circle numericals (Ex 9.2 Q1)</td></tr>
    </tbody></table></div>
    <div class="sec-head"><h2>Interleaving &amp; Concept Discrimination</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Pair</th><th>How to Tell Apart</th></tr></thead><tbody>
      <tr><td><strong>Thm 9.8 vs Thm 9.10</strong></td><td>Same side of chord = equal · Opposite sides = sum 180°</td></tr>
      <tr><td><strong>Interior vs Reflex (Thm 9.7)</strong></td><td>Major arc uses interior ∠ · Minor arc uses reflex (360° − θ)</td></tr>
      <tr><td><strong>Same vs Opposite side of O</strong></td><td>Opposite ⇒ d₁ + d₂ · Same ⇒ |d₁ − d₂|</td></tr>
      <tr><td><strong>Thm 9.5/9.6 vs Thm 9.3/9.4</strong></td><td>Comparing 2 chords ⇒ 9.5/9.6 · Splitting 1 chord ⇒ 9.3/9.4</td></tr>
    </tbody></table></div>
    <div class="sec-head"><h2>Top 6 Red-Pen Traps</h2></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Red-Pen Mistake</th><th>Exact Fix</th></tr></thead>
        <tbody>
          <tr><td>Forgetting <strong>reflex</strong> ∠AOB on minor arc</td><td>Always subtract acute angle from 360° before halving!</td></tr>
          <tr><td>Using <code>d² + L² = r²</code></td><td>Halve chord L first: <code>d² + (L/2)² = r²</code></td></tr>
          <tr><td>Same vs opposite side of O</td><td>Opposite ⇒ <code>d₁ + d₂</code> · Same ⇒ <code>|d₁ − d₂|</code></td></tr>
          <tr><td>Adjacent sum = 180° ≠ cyclic</td><td>Only <strong>opposite</strong> angles summing to 180° prove cyclic</td></tr>
          <tr><td>Confusing Thm 9.8 vs Thm 9.10</td><td>Same side = equal · Opposite side = 180°</td></tr>
          <tr><td>Skipping equal-radii check</td><td>Verify r₁ = r₂ before comparing two different circles</td></tr>
        </tbody>
      </table>
    </div>`;
}

function wireDynamic() {
  document.querySelectorAll('[data-jump]').forEach((b) =>
    b.addEventListener('click', () => { view = b.dataset.jump; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); })
  );
  document.querySelectorAll('[data-jump-q]').forEach((b) =>
    b.addEventListener('click', () => { qUnitFilter = b.dataset.jumpQ; view = 'qbank'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); })
  );
  document.querySelectorAll('[data-mast]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      const idx = Number(b.dataset.mast);
      if (mastered.has(idx)) mastered.delete(idx); else mastered.add(idx);
      saveMastered(); renderSidebar(); b.classList.toggle('done', mastered.has(idx)); b.textContent = mastered.has(idx) ? '✓ Mastered' : 'Master';
    })
  );

  // Labs
  const cS = document.getElementById('chordSlider');
  if (cS) cS.addEventListener('input', (e) => { labChordD = Number(e.target.value); document.getElementById('unitLabWrap').innerHTML = renderChordLab(labChordD); wireDynamic(); });
  document.querySelectorAll('[data-cd]').forEach((b) => b.addEventListener('click', () => { labChordD = Number(b.dataset.cd); document.getElementById('unitLabWrap').innerHTML = renderChordLab(labChordD); wireDynamic(); }));
  const spS = document.getElementById('spanSlider'), poS = document.getElementById('posSlider');
  if (spS) spS.addEventListener('input', (e) => { labAngleSpan = Number(e.target.value); document.getElementById('unitLabWrap').innerHTML = renderAngleLab(labAnglePos, labAngleSpan); wireDynamic(); });
  if (poS) poS.addEventListener('input', (e) => { labAnglePos = Number(e.target.value); document.getElementById('unitLabWrap').innerHTML = renderAngleLab(labAnglePos, labAngleSpan); wireDynamic(); });
  document.querySelectorAll('[data-span]').forEach((b) => b.addEventListener('click', () => { labAngleSpan = Number(b.dataset.span); labAnglePos = Number(b.dataset.pos); document.getElementById('unitLabWrap').innerHTML = renderAngleLab(labAnglePos, labAngleSpan); wireDynamic(); }));
  const cyS = document.getElementById('cyclicSlider');
  if (cyS) cyS.addEventListener('input', (e) => { labCyclicA = Number(e.target.value); document.getElementById('unitLabWrap').innerHTML = renderCyclicLab(labCyclicA); wireDynamic(); });

  // Q-bank controls
  const fU = document.getElementById('fUnit'), fM = document.getElementById('fMast');
  if (fU) fU.addEventListener('change', (e) => { qUnitFilter = e.target.value; render(); });
  if (fM) fM.addEventListener('change', (e) => { qMasterFilter = e.target.value; render(); });
  const expB = document.getElementById('expAllBtn'), colB = document.getElementById('colAllBtn');
  if (expB) expB.addEventListener('click', () => document.querySelectorAll('#viewRoot details.q-card').forEach((d) => { d.open = true; }));
  if (colB) colB.addEventListener('click', () => document.querySelectorAll('#viewRoot details.q-card').forEach((d) => { d.open = false; }));

  // Proof Lab
  document.querySelectorAll('[data-pc]').forEach((b) => b.addEventListener('click', () => { proofCase = Number(b.dataset.pc); render(); }));
  const ts = document.getElementById('toggleStepsBtn');
  if (ts) ts.addEventListener('click', () => { proofHideSteps = !proofHideSteps; render(); });

  // Flashcards
  const fc = document.getElementById('flashCard');
  if (fc) fc.addEventListener('click', () => { fcFlipped = !fcFlipped; render(); });
  const fp = document.getElementById('fcPrev'), fn = document.getElementById('fcNext');
  if (fp) fp.addEventListener('click', () => { fcIdx = Math.max(0, fcIdx - 1); fcFlipped = false; render(); });
  if (fn) fn.addEventListener('click', () => { fcIdx++; fcFlipped = false; render(); });
  const fu = document.getElementById('fcUnBtn'), fs = document.getElementById('fcShufBtn'), fm = document.getElementById('fcMast'), allB = document.getElementById('allCardsBtn');
  if (fu) fu.addEventListener('click', () => { fcOnlyUn = !fcOnlyUn; fcIdx = 0; fcFlipped = false; render(); });
  if (allB) allB.addEventListener('click', () => { fcOnlyUn = false; fcIdx = 0; render(); });
  if (fs) fs.addEventListener('click', () => { fcOrder = [...fcOrder].sort(() => Math.random() - 0.5); fcIdx = 0; fcFlipped = false; render(); });
  if (fm) fm.addEventListener('click', () => {
    const pool = fcOnlyUn ? fcOrder.filter((i) => !mastered.has(i)) : fcOrder;
    const qi = pool[fcIdx];
    if (mastered.has(qi)) mastered.delete(qi); else mastered.add(qi);
    saveMastered(); render();
  });
}

function render() {
  renderSidebar();
  const root = document.getElementById('viewRoot');
  if (view === 'engine') root.innerHTML = renderEngine();
  else if (['u1', 'u2', 'u3', 'u4'].includes(view)) root.innerHTML = renderUnit(view);
  else if (view === 'qbank') root.innerHTML = renderQBank();
  else if (view === 'prooflab') root.innerHTML = renderProofLab();
  else if (view === 'flash') root.innerHTML = renderFlash();
  else if (view === 'exam') root.innerHTML = renderExam();
  wireDynamic();
}

// Header controls & Keyboard shortcuts
document.getElementById('globalSearch').addEventListener('input', (e) => { searchQ = e.target.value.trim().toLowerCase(); if (searchQ && view !== 'qbank') { view = 'qbank'; } render(); });
document.getElementById('teachBtn').addEventListener('click', (e) => { const on = document.body.classList.toggle('teach-mode'); e.target.classList.toggle('on', on); });
document.getElementById('themeBtn').addEventListener('click', (e) => {
  const dark = document.documentElement.getAttribute('data-theme') !== 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  e.target.textContent = dark ? '☀' : '☾';
});
document.getElementById('resetBtn').addEventListener('click', () => { if (confirm('Reset all Circles mastery progress?')) { mastered.clear(); saveMastered(); render(); } });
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

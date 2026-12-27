import { renderChordLab, renderAngleLab, renderCyclicLab } from './labs.js';
import { QUESTIONS } from './questions-data.js';

const THEOREMS = [
  { id: '9.1', title: 'Theorem 9.1 · Equal chords subtend equal central angles', model: 'SSS Congruence', given: 'Circle (O), chords AB = CD', prove: '∠AOB = ∠COD', steps: ['In △AOB & △COD: OA = OC, OB = OD (radii), AB = CD (given).', 'By <strong>SSS</strong>, △AOB ≅ △COD.', 'By <strong>CPCT</strong>, ∠AOB = ∠COD.'] },
  { id: '9.2', title: 'Theorem 9.2 (Converse) · Equal central angles ⇒ equal chords', model: 'SAS Congruence', given: 'Circle (O), ∠AOB = ∠COD', prove: 'AB = CD', steps: ['In △AOB & △COD: OA = OC, ∠AOB = ∠COD (given), OB = OD.', 'By <strong>SAS</strong>, △AOB ≅ △COD.', 'By <strong>CPCT</strong>, AB = CD.'] },
  { id: '9.3', title: 'Theorem 9.3 · Perpendicular from centre bisects the chord', model: 'RHS Congruence', given: 'OM ⊥ AB from centre O', prove: 'AM = BM', steps: ['Join OA, OB (radii).', 'In right △OMA & △OMB: ∠M = 90°, OA = OB (hypotenuse), OM common.', 'By <strong>RHS</strong>, △OMA ≅ △OMB ⇒ AM = BM (CPCT).'] },
  { id: '9.4', title: 'Theorem 9.4 (Converse) · Line bisecting chord from centre is ⊥', model: 'SSS + Linear Pair', given: 'AM = BM (M midpoint of AB)', prove: 'OM ⊥ AB', steps: ['Join OA, OB. By <strong>SSS</strong> (OA=OB, AM=BM, OM common), △OMA ≅ △OMB.', 'CPCT gives ∠OMA = ∠OMB.', 'Linear pair sums to 180° ⇒ each is 90° ⇒ OM ⊥ AB.'] },
  { id: '9.5', title: 'Theorem 9.5 · Equal chords are equidistant from centre', model: 'RHS + Thm 9.3', given: 'AB = CD, OL ⊥ AB, OM ⊥ CD', prove: 'OL = OM', steps: ['By Thm 9.3, AL = ½AB and CM = ½CD ⇒ AL = CM.', 'Join OA, OC. In right △OLA & △OMC: OA = OC, AL = CM.', 'By <strong>RHS</strong>, △OLA ≅ △OMC ⇒ OL = OM.'] },
  { id: '9.6', title: 'Theorem 9.6 (Converse) · Equidistant chords are equal', model: 'RHS + Thm 9.3', given: 'OL ⊥ AB, OM ⊥ CD, OL = OM', prove: 'AB = CD', steps: ['Join OA, OC. By <strong>RHS</strong> (OA=OC, OL=OM), △OLA ≅ △OMC.', 'CPCT gives AL = CM.', 'By Thm 9.3, AB = 2AL = 2CM = CD.'] },
  { id: '9.7', title: 'Theorem 9.7 · Central angle = 2 × inscribed angle (same arc)', model: 'Exterior Angle Engine', given: 'Arc PQ subtends ∠POQ at O and ∠PAQ at A', prove: '∠POQ = 2∠PAQ (reflex on major arc)', steps: ['Extend AO to B. In isosceles △OAP (OA=OP), exterior ∠BOP = 2∠OAP.', 'In isosceles △OAQ (OA=OQ), exterior ∠BOQ = 2∠OAQ.', 'Add: ∠POQ = 2∠PAQ. <em>Corollary:</em> diameter (180°) ⇒ angle in semicircle = <strong>90°</strong>!'] },
  { id: '9.8', title: 'Theorem 9.8 · Angles in the same segment are equal', model: 'Transitivity', given: 'A, B on same side of chord PQ', prove: '∠PAQ = ∠PBQ', steps: ['By Thm 9.7, ∠POQ = 2∠PAQ and ∠POQ = 2∠PBQ.', 'Equate: 2∠PAQ = 2∠PBQ ⇒ <strong>∠PAQ = ∠PBQ</strong>.'] },
  { id: '9.9', title: 'Theorem 9.9 (Converse) · Same-side equal angles ⇒ concyclic', model: 'Proof by Contradiction', given: '∠ACB = ∠ADB on same side of AB', prove: 'A, B, C, D lie on one circle', steps: ['Draw circle through A, B, C. Suppose D misses it; AD meets circle at D′.', 'Thm 9.8 gives ∠ACB = ∠AD′B ⇒ ∠ADB = ∠AD′B.', 'Contradicts exterior angle theorem in △BD′D unless D = D′!'] },
  { id: '9.10', title: 'Theorem 9.10 · Opposite angles of cyclic quad sum to 180°', model: '360° Complete Angle', given: 'Cyclic quadrilateral ABCD', prove: '∠A + ∠C = 180°', steps: ['Join OB, OD. Thm 9.7: θ₁ = 2∠A and reflex θ₂ = 2∠C.', 'Since θ₁ + θ₂ = 360°, 2(∠A + ∠C) = 360° ⇒ <strong>∠A + ∠C = 180°</strong>.', 'Then ∠B + ∠D = 360° − 180° = 180°.'] },
  { id: '9.11', title: 'Theorem 9.11 (Converse) · Opposite sum 180° ⇒ cyclic', model: 'Proof by Contradiction', given: 'Quad ABCD with ∠B + ∠D = 180°', prove: 'ABCD is cyclic', steps: ['Draw circle through A, B, C. If D misses it, AD meets circle at D′.', 'Cyclic ABCD′ ⇒ ∠B + ∠AD′C = 180° ⇒ ∠AD′C = ∠ADC.', 'Impossible by exterior angle theorem unless D = D′!'] },
];

const STORE_KEY = 'circles9_thms_v1';
let doneThms = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));

// Lab states
let chordD = 6;
let anglePos = -90, angleSpan = 120;
let cyclicA = 78;

// Question filter states
let qTier = 'all', qSearch = '';

function updateProg() {
  document.getElementById('progPill').textContent = `${doneThms.size} / ${THEOREMS.length} Thms`;
}

// ============ RENDER TAB 1: PREREQUISITES ============
function renderPrereqs() {
  document.getElementById('tab-prereqs').innerHTML = `
    <div class="paper">
      <div class="eyebrow">Start Here · Zero Gaps · Thinking Blueprint</div>
      <h1>One First Principle Unlocks All of Circles</h1>
      <p class="lead">If you try to memorize 11 separate circle theorems, Geometry feels brutal. Instead, watch how <strong>one single fact</strong> — <em>every point on a circle is at distance <strong>r</strong> from centre O</em> — spawns isosceles triangles, locks in congruence, and proves every single theorem in this chapter on blank paper.</p>

      <div class="callout blue">
        <div class="callout-title">🧠 Why Thinking Models + Paper Thinking Beat Memorizing</div>
        <p><strong>First Principles:</strong> Start from <code>OA = OB = r</code> (nothing else!). &nbsp;|&nbsp;
        <strong>Systematic Thinking:</strong> Check Converse, Case Analysis (major vs minor arc, same vs opposite side of O), and Contradiction. &nbsp;|&nbsp;
        <strong>Paper Thinking:</strong> Always draw the figure, mark equal radii with ticks, and sketch auxiliary perpendiculars before writing a single word of proof!</p>
      </div>

      <div class="block">
        <h2>The 4 Prerequisites From Earlier Chapters (Master in 3 Minutes)</h2>
        <div class="grid-2">
          <div class="card white">
            <h3>1. Isosceles Triangle Rule (Class 9 Ch 7)</h3>
            <p>Whenever two sides of a triangle are equal (like two radii <strong>OA = OB = r</strong>), the angles opposite them are automatically equal (<strong>∠OAB = ∠OBA</strong>).</p>
            <svg viewBox="0 0 260 118" class="svg-box">
              <polygon points="130,18 58,96 202,96" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
              <line x1="88" y1="53" x2="99" y2="61" stroke="#dc2626" stroke-width="2.2"/>
              <line x1="172" y1="53" x2="161" y2="61" stroke="#dc2626" stroke-width="2.2"/>
              <text x="130" y="13" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">O</text>
              <text x="48" y="102" font-size="10" font-weight="800">A</text>
              <text x="206" y="102" font-size="10" font-weight="800">B</text>
              <text x="80" y="90" font-size="9.5" font-weight="800" fill="#047857">θ</text>
              <text x="172" y="90" font-size="9.5" font-weight="800" fill="#047857">θ</text>
              <text x="130" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">OA = OB = r ⇒ ∠A = ∠B = θ</text>
            </svg>
          </div>
          <div class="card white">
            <h3>2. Exterior Angle Theorem (Secret Engine of Thm 9.7!)</h3>
            <p>Extending one side of a triangle creates an exterior angle equal to the <strong>sum of the two opposite interior angles</strong>. In an isosceles radius triangle, that <strong>doubles</strong> θ instantly!</p>
            <svg viewBox="0 0 260 118" class="svg-box">
              <line x1="40" y1="92" x2="232" y2="92" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
              <polygon points="104,24 46,92 152,92" fill="#f5f3ff" stroke="#4338ca" stroke-width="2"/>
              <text x="64" y="86" font-size="9.5" font-weight="800" fill="#4338ca">θ</text>
              <text x="100" y="42" font-size="9.5" font-weight="800" fill="#4338ca">θ</text>
              <path d="M 176 92 A 24 24 0 0 0 139 73" fill="none" stroke="#dc2626" stroke-width="2.2"/>
              <text x="190" y="80" font-size="10.5" font-weight="900" fill="#dc2626">2θ!</text>
              <text x="130" y="112" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Exterior = θ + θ = 2θ</text>
            </svg>
          </div>
          <div class="card white">
            <h3>3. Four Congruence Locks (SSS · SAS · AAS · RHS)</h3>
            <p>Proving two triangles congruent lets you declare every matching side &amp; angle equal via <strong>CPCT</strong>:</p>
            <ul style="font-size:12.5px;color:#334155;padding-left:18px;margin:8px 0 0;line-height:1.65">
              <li><strong>SSS:</strong> used in Thm 9.1, Thm 9.4, Ex 9.1 Q1</li>
              <li><strong>SAS:</strong> used in Thm 9.2, Ex 9.1 Q2</li>
              <li><strong>AAS:</strong> used in Example 1</li>
              <li><strong>RHS:</strong> used in Thms 9.3, 9.5, 9.6, Ex 9.2 Q2/Q3, Ex 9.3 Q8</li>
            </ul>
          </div>
          <div class="card white">
            <h3>4. Pythagoras &amp; Fast Triples</h3>
            <p>Right triangles formed by <code>OM ⊥ AB</code> satisfy <span class="formula">r² = d² + (L/2)²</span>. Recognize these 4 triples on sight:</p>
            <div class="grid-2" style="margin-top:10px;gap:7px">
              <div class="stat"><strong>3–4–5</strong><span>Ex 9.2 Q1 &amp; Q5</span></div>
              <div class="stat"><strong>6–8–10</strong><span>Bonus Parallel</span></div>
              <div class="stat"><strong>5–12–13</strong><span>Common chord</span></div>
              <div class="stat"><strong>8–15–17</strong><span>Olympiad / HOTS</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="block" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div class="prose" style="margin:0"><strong>Ready to see those 4 tiny tools generate all 11 theorems?</strong></div>
        <button type="button" class="btn-primary" id="goChBtn">Open Chapter &amp; 3 Live Labs →</button>
      </div>
    </div>`;

  document.getElementById('goChBtn').addEventListener('click', () => switchTab('chapter'));
}

// ============ RENDER TAB 2: CHAPTER & LIVE LABS ============
function wireLabs() {
  const cSlider = document.getElementById('chordSlider');
  if (cSlider) cSlider.addEventListener('input', (e) => { chordD = Number(e.target.value); document.getElementById('chordLabWrap').innerHTML = renderChordLab(chordD); wireLabs(); });
  document.querySelectorAll('[data-cd]').forEach((b) => b.addEventListener('click', () => { chordD = Number(b.dataset.cd); document.getElementById('chordLabWrap').innerHTML = renderChordLab(chordD); wireLabs(); }));

  const sSlider = document.getElementById('spanSlider');
  const pSlider = document.getElementById('posSlider');
  if (sSlider) sSlider.addEventListener('input', (e) => { angleSpan = Number(e.target.value); document.getElementById('angleLabWrap').innerHTML = renderAngleLab(anglePos, angleSpan); wireLabs(); });
  if (pSlider) pSlider.addEventListener('input', (e) => { anglePos = Number(e.target.value); document.getElementById('angleLabWrap').innerHTML = renderAngleLab(anglePos, angleSpan); wireLabs(); });
  document.querySelectorAll('[data-span]').forEach((b) => b.addEventListener('click', () => { angleSpan = Number(b.dataset.span); anglePos = Number(b.dataset.pos); document.getElementById('angleLabWrap').innerHTML = renderAngleLab(anglePos, angleSpan); wireLabs(); }));

  const cySlider = document.getElementById('cyclicSlider');
  if (cySlider) cySlider.addEventListener('input', (e) => { cyclicA = Number(e.target.value); document.getElementById('cyclicLabWrap').innerHTML = renderCyclicLab(cyclicA); wireLabs(); });
}

function renderChapter() {
  const thmHtml = THEOREMS.map((t) => {
    const isDone = doneThms.has(t.id);
    return `
      <details class="thm-card">
        <summary>
          <span>${t.title}</span>
          <span style="display:flex;gap:6px;align-items:center">
            <span class="q-pill ex">${t.model}</span>
            <button type="button" class="thm-check ${isDone ? 'done' : ''}" data-thm="${t.id}">${isDone ? '✓ Mastered' : 'Mark'}</button>
          </span>
        </summary>
        <div class="thm-body">
          <div><strong>Given:</strong> ${t.given} &nbsp;|&nbsp; <strong>To Prove:</strong> ${t.prove}</div>
          <ol>${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
        </div>
      </details>`;
  }).join('');

  document.getElementById('tab-chapter').innerHTML = `
    <div class="paper">
      <div class="eyebrow">Tab 2 · Complete Chapter + 3 Interactive Visual Labs</div>
      <h1>Theorems 9.1–9.11, Live Labs &amp; Core Map</h1>
      <p class="lead">Drag every slider below to <em>feel</em> why the rules must be true before proving them formally. Then check off each theorem as you prove it cleanly on paper.</p>

      <div id="chordLabWrap">${renderChordLab(chordD)}</div>
      <div id="angleLabWrap">${renderAngleLab(anglePos, angleSpan)}</div>
      <div id="cyclicLabWrap">${renderCyclicLab(cyclicA)}</div>

      <div class="block">
        <h2>All 11 NCERT Theorems (With Thinking Model &amp; Formal Proof)</h2>
        <div id="thmList">${thmHtml}</div>
      </div>

      <div class="block">
        <h2>Formula Sheet &amp; Exam Shortcuts</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Formula / Relation</th><th>Meaning</th><th>When to Use</th></tr></thead>
            <tbody>
              <tr><td><code>r = OA = OB = OC</code></td><td>All radii of same circle are equal</td><td>First step to build isosceles triangles</td></tr>
              <tr><td><code>d = 2r</code></td><td>Diameter is longest chord</td><td>Longest chord &amp; semicircle 90°</td></tr>
              <tr><td><code>AM = MB = L/2</code> (OM ⊥ AB)</td><td>Perpendicular from O bisects chord</td><td>Chord numericals &amp; proofs</td></tr>
              <tr><td><code>r² = d² + (L/2)²</code></td><td>Pythagoras on half-chord</td><td>Finding r, d, or L</td></tr>
              <tr><td><code>∠POQ = 2∠PAQ</code></td><td>Central = 2 × inscribed (watch reflex!)</td><td>Converting central ↔ inscribed</td></tr>
              <tr><td><code>∠ in semicircle = 90°</code></td><td>Diameter subtends right angle</td><td>Collinearity (90°+90°=180°) &amp; rectangles</td></tr>
              <tr><td><code>∠PAQ = ∠PBQ</code></td><td>Angles in same segment equal</td><td>Angle chasing across chords</td></tr>
              <tr><td><code>∠A + ∠C = 180°</code></td><td>Opposite cyclic angles supplementary</td><td>Cyclic quads &amp; concyclicity</td></tr>
              <tr><td><code>∠ext = ∠opp interior</code></td><td>Extended side of cyclic quad</td><td>Fast shortcut skipping linear pair</td></tr>
              <tr><td><code>OO′ ⊥ AB &amp; AC = CB</code></td><td>Line of centres bisects common chord</td><td>Two intersecting circles (Ex 9.2 Q1)</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid-2" style="margin-top:12px">
          <div class="card"><h3>4 Exam Shortcuts</h3><p><strong>1.</strong> Draw radii first to unlock isosceles triangles.<br/><strong>2.</strong> Exterior angle of cyclic quad = opposite interior.<br/><strong>3.</strong> Know 3-4-5, 6-8-10, 5-12-13, 8-15-17 triples.<br/><strong>4.</strong> Collinearity + diameters → aim for 90° + 90° = 180°.</p></div>
          <div class="card"><h3>Spaced Repetition Plan</h3><p><strong>Day 1:</strong> Prove Thms 9.3, 9.7, 9.10 closed-book.<br/><strong>Day 3:</strong> Same-segment vs cyclic &amp; reflex checks.<br/><strong>Day 7:</strong> Mixed drill: Ex 9.2 Q5/Q6, Ex 9.3 Q8/Q11.<br/><strong>Day 21:</strong> Blind theorem-dependency map from memory.</p></div>
        </div>
      </div>

      <div class="block">
        <h2>Common Traps &amp; Interleaving Discrimination</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Trap / Mistake</th><th>Why It Happens</th><th>Exact Fix</th></tr></thead>
            <tbody>
              <tr><td>Using acute ∠AOB instead of <strong>reflex</strong> ∠AOB</td><td>Vertex A sits on the <em>minor</em> arc</td><td>Reflex ∠AOB = 360° − acute ∠AOB = 2∠ACB</td></tr>
              <tr><td>Forgetting to halve chord L</td><td>Using d² + L² = r² instead of d² + (L/2)² = r²</td><td>OM ⊥ AB bisects AB → always divide L by 2 first!</td></tr>
              <tr><td>Adding vs subtracting parallel chord distances</td><td>Not checking same side vs opposite sides of O</td><td>Opposite sides ⇒ d₁ + d₂ · Same side ⇒ |d₁ − d₂|</td></tr>
              <tr><td>Calling adjacent sum = 180° “cyclic”</td><td>Confusing parallel co-interior angles</td><td>Only <strong>opposite</strong> angles summing to 180° prove cyclic!</td></tr>
              <tr><td>Confusing Thm 9.8 vs Thm 9.10</td><td>Same side vs opposite sides of chord</td><td>Same side ⇒ equal · Opposite sides ⇒ sum 180°</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="block">
        <h2>Bridge Forward → Class 11 &amp; 12</h2>
        <div class="grid-3">
          <div class="card"><h3>Coordinate Geometry</h3><p>Fixed radius turns into <code>(x−h)²+(y−k)²=r²</code>; chord length = <code>2√(r²−d²)</code>.</p></div>
          <div class="card"><h3>Trigonometry</h3><p>Central angle powers radians <code>θ = l/r</code> and Sine Rule <code>a/sin A = 2R</code>.</p></div>
          <div class="card"><h3>Physics (Circular Motion)</h3><p>Radius ⊥ tangent &amp; isosceles Δr triangle derive <code>a_c = v²/r</code>.</p></div>
        </div>
      </div>
    </div>`;

  wireLabs();
  document.querySelectorAll('[data-thm]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.dataset.thm;
      if (doneThms.has(id)) doneThms.delete(id);
      else doneThms.add(id);
      localStorage.setItem(STORE_KEY, JSON.stringify([...doneThms]));
      btn.classList.toggle('done', doneThms.has(id));
      btn.textContent = doneThms.has(id) ? '✓ Mastered' : 'Mark';
      updateProg();
    });
  });
}

// ============ RENDER TAB 3: QUESTIONS STUDIO ============
function renderQuestions() {
  const host = document.getElementById('tab-questions');
  if (!host.dataset.init) {
    host.innerHTML = `
      <div class="paper">
        <div class="eyebrow">Tab 3 · All 29 Problems (6 Examples + 20 NCERT + 3 IAT Twists)</div>
        <h1>Questions Studio — Intuition, Logic &amp; Formal Proof</h1>
        <p class="lead">Every single problem shows <strong>(1) what it's really asking</strong>, <strong>(2) the exact intuition &amp; thinking model</strong>, <strong>(3) the formal exam-ready answer</strong>, and <strong>(4) the trap &amp; paper cue</strong>.</p>
        <div class="q-model-bar">
          <div class="qm-step" style="background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a"><strong>1. Decode</strong>Hidden target &amp; trigger word</div>
          <div class="qm-step" style="background:#f5f3ff;border-color:#ddd6fe;color:#4c1d95"><strong>2. Intuition &amp; Logic</strong>Why draw that line or pick that rule?</div>
          <div class="qm-step" style="background:#ecfdf5;border-color:#a7f3d0;color:#064e3b"><strong>3. Formal Proof</strong>Clean full-marks answer</div>
          <div class="qm-step" style="background:#fef3c7;border-color:#fde68a;color:#78350f"><strong>4. Trap &amp; Paper Cue</strong>How not to lose marks</div>
        </div>
        <div class="filter-bar no-print">
          <div class="chip-row" id="qTierBtns">
            <button type="button" class="chip active" data-qt="all">All (29)</button>
            <button type="button" class="chip" data-qt="ex">Examples (6)</button>
            <button type="button" class="chip" data-qt="e91">Ex 9.1 (2)</button>
            <button type="button" class="chip" data-qt="e92">Ex 9.2 (6)</button>
            <button type="button" class="chip" data-qt="e93">Ex 9.3 (12)</button>
            <button type="button" class="chip" data-qt="iat">IAT Edge (3)</button>
          </div>
          <input type="search" id="qSearchInp" class="search-inp" placeholder="Search (cyclic, reflex, kite, area)…" />
        </div>
        <div id="qCardsOut"></div>
      </div>`;
    host.dataset.init = '1';
    host.querySelector('#qTierBtns').addEventListener('click', (e) => {
      const b = e.target.closest('[data-qt]');
      if (!b) return;
      host.querySelectorAll('#qTierBtns .chip').forEach((c) => c.classList.remove('active'));
      b.classList.add('active');
      qTier = b.dataset.qt;
      drawQCards();
    });
    host.querySelector('#qSearchInp').addEventListener('input', (e) => {
      qSearch = e.target.value.trim().toLowerCase();
      drawQCards();
    });
  }
  drawQCards();
}

function drawQCards() {
  const list = QUESTIONS.filter((q) => {
    const okT = qTier === 'all' || q.tier === qTier;
    const okS = !qSearch || `${q.q} ${q.tag} ${q.model} ${q.think} ${q.note}`.toLowerCase().includes(qSearch);
    return okT && okS;
  });
  document.getElementById('qCardsOut').innerHTML = list.length
    ? list
        .map(
          (it, i) => `
          <details class="q-card">
            <summary>
              <span>${i + 1}. ${it.q}</span>
              <span style="display:flex;gap:6px;align-items:center;flex-shrink:0">
                <span class="q-pill ${it.tier}">${it.tag}</span>
              </span>
            </summary>
            <div style="padding:8px 16px 0;font-size:11px;font-weight:800;color:#4338ca;text-transform:uppercase;letter-spacing:0.06em">Thinking Model: ${it.model}</div>
            <div class="q-grid">
              <div class="q-box ask"><div class="q-box-lbl">1. What it’s really asking</div>${it.ask}</div>
              <div class="q-box think"><div class="q-box-lbl">2. Intuition &amp; logic</div>${it.think}</div>
              <div class="q-box ans"><div class="q-box-lbl">3. Clean proof / answer</div>${it.ans}</div>
              <div class="q-box note"><div class="q-box-lbl">4. Trap &amp; paper cue</div>${it.note}</div>
            </div>
          </details>`
        )
        .join('')
    : '<div style="padding:28px;text-align:center;color:#64748b">No matching questions.</div>';
}

// ============ TAB SWITCHING ============
function switchTab(id) {
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${id}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.getElementById('tabNav').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tab]');
  if (b) switchTab(b.dataset.tab);
});
document.getElementById('printBtn').addEventListener('click', () => window.print());

renderPrereqs();
renderChapter();
renderQuestions();
updateProg();

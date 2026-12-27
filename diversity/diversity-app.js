// 3-Tab Thinking Showcase for Class 6 Science · Ch 2: Diversity in the Living World

const ANIMAL_GROUPS = {
  movement: { 'Walk / Run': ['Cow', 'Horse', 'Lion'], Fly: ['Pigeon', 'Bat'], Swim: ['Fish', 'Dolphin'], 'Crawl / Hop': ['Snake', 'Frog'] },
  habitat: { 'Terrestrial (Land)': ['Cow', 'Horse', 'Lion', 'Pigeon', 'Bat', 'Snake'], 'Aquatic (Water)': ['Fish', 'Dolphin'], 'Amphibious (Both)': ['Frog'] },
  food: { Herbivore: ['Cow', 'Horse'], Carnivore: ['Lion', 'Snake', 'Frog', 'Dolphin'], 'Omnivore / Mixed': ['Pigeon', 'Bat', 'Fish (varies)'] },
  covering: { 'Fur / Hair': ['Cow', 'Horse', 'Lion', 'Bat'], Feathers: ['Pigeon'], Scales: ['Fish', 'Snake'], 'Smooth / Moist Skin': ['Frog', 'Dolphin'] },
};

const QUESTIONS = [
  // 8 NCERT Exercises
  { tier: 'ex', tag: 'NCERT Q1', model: 'Golden Rule Chain', q: 'Wheat vs Kidney Beans — what roots and leaf venation do each have?', ask: 'Linking seed type directly to hidden root system and leaf veins.', think: '1. Wheat = 1 cotyledon (monocot) ⇒ parallel veins + fibrous roots.<br/>2. Kidney bean = 2 cotyledons (dicot) ⇒ reticulate (net) veins + taproot.', ans: '<strong>Wheat:</strong> fibrous roots &amp; parallel venation. <strong>Kidney beans:</strong> taproot &amp; reticulate venation.', note: '<strong>Paper cue:</strong> Draw the 3-step horizontal arrow: `Seed → Root → Leaf`.' },
  { tier: 'ex', tag: 'NCERT Q2', model: 'Consistent Basis', q: 'Group by habitat: Horse, Dolphin, Frog, Sheep, Crocodile, Squirrel, Whale, Earthworm, Pigeon, Tortoise.', ask: 'Sorting 10 animals using strictly ONE basis (where they live!).', think: 'Check each animal: lives only in water? only on land? OR switches between both?', ans: '<strong>Aquatic:</strong> Dolphin, Whale. <strong>Terrestrial:</strong> Horse, Sheep, Squirrel, Earthworm, Pigeon. <strong>Amphibious (both):</strong> Frog, Crocodile, Tortoise.', note: '<strong>Trap:</strong> Whales &amp; dolphins breathe air, yet are <em>aquatic</em> by habitat.' },
  { tier: 'ex', tag: 'NCERT Q3', model: 'Cross-Check Clue', q: 'What type of root is radish? What venation do its leaves show?', ask: 'Catching a modified swollen storage root using the Golden Rule.', think: '1. Radish = ONE thick tapering main root (not a thin cluster) ⇒ taproot.<br/>2. Cross-check leaves: reticulate (net-like) ⇒ confirms dicot!', ans: '<strong>Taproot</strong> (swollen storage taproot) and <strong>reticulate venation</strong> (dicot).', note: '<strong>Rule:</strong> Weird underground root? Check the leaves above ground!' },
  { tier: 'ex', tag: 'NCERT Q4', model: 'Constraint → Adaptation', q: 'Mountain goat vs plains goat — similarities, differences, and reasons?', ask: 'Explaining how <strong>two different habitats</strong> reshape the exact same animal family.', think: '1. Similar: both herbivores, horns, hooves.<br/>2. Mountain constraint = freezing wind + steep rocks → thick fur + shorter sturdy legs.<br/>3. Plains = warmer + flat ground → thinner fur + longer legs.', ans: 'Both are horned herbivores with hooves, yet the mountain goat has <strong>thick dense fur</strong> (cold) and <strong>shorter sturdy legs</strong> (climbing) — adaptations to its habitat.', note: '<strong>First principle:</strong> Structure solves the habitat’s hardest physical problem.' },
  { tier: 'ex', tag: 'NCERT Q5', model: 'Invent a New Basis', q: 'Group by any feature NOT in the chapter: Cow, Cockroach, Pigeon, Bat, Tortoise, Whale, Fish, Grasshopper, Lizard.', ask: 'Proving you understand classification rules — ANY clear, consistent basis works!', think: 'Pick one crisp yes/no test: <em>“Can it fly?”</em> → separate cleanly with zero overlap.', ans: '<strong>Can fly:</strong> Pigeon, Bat, Cockroach, Grasshopper. <strong>Cannot fly:</strong> Cow, Tortoise, Whale, Fish, Lizard.', note: '<strong>Lesson:</strong> Science cares about a <em>consistent rule</em>, not one fixed label.' },
  { tier: 'ex', tag: 'NCERT Q6', model: 'Cause → Ripple Chain', q: 'Forests are being cut down as population grows. How does this affect surroundings? How to address it?', ask: 'Tracing one action (deforestation) across the entire living + non-living system.', think: 'Trees gone → habitats gone → species vanish + soil erosion + higher CO₂ + broken water cycle.', ans: '<strong>Effects:</strong> habitat &amp; biodiversity loss, soil erosion, CO₂ rise, water-cycle disruption. <strong>Solutions:</strong> afforestation (<em>Van Mahotsav</em>), sanctuaries, reduce/recycle paper.', note: '<strong>Jigsaw rule:</strong> Removing one habitat piece ripples through the whole web.' },
  { tier: 'ex', tag: 'NCERT Q7', model: 'Flowchart Reading', q: 'Analyse a plant classification flowchart — give examples of A and B.', ask: 'Reading a branching decision tree strictly by the label on each fork.', think: 'Follow the yes/no question at the branch (typically soft green stem vs thick woody trunk).', ans: 'Example: A = <strong>Herbs</strong> (tomato, tulsi), B = <strong>Trees</strong> (neem, mango) — exact answer matches the branch label.', note: '<strong>Cue:</strong> Always trace back to the parent decision question!' },
  { tier: 'ex', tag: 'NCERT Q8', model: 'Structural Classification', q: 'Is Gudhal (Hibiscus) a shrub? Is Raj correct?', ask: 'Separating a shrub from a herb or young tree using stem + branching position.', think: 'Check: hard woody stem? Medium height? Branches <em>near the ground</em>? All 3 = YES!', ans: '<strong>Yes, Raj is correct.</strong> Hibiscus has medium height and hard woody stems branching near the base.', note: '<strong>Rule:</strong> Height alone never decides — check <em>stem + branching point</em>.' },

  // 10 Flashcards
  { tier: 'fc', tag: 'Flashcard 1', model: 'Definition', q: 'What is biodiversity?', ask: 'Core chapter definition.', think: '“Bio” = life · “diversity” = variety.', ans: 'The variety of plants, animals, and microorganisms found in a region or on Earth.', note: 'Includes tiny microbes too, not just big animals.' },
  { tier: 'fc', tag: 'Flashcard 2', model: '3-Way Contrast', q: 'Name the three main plant groups by height and stem.', ask: 'Quick stem/branching split.', think: 'Soft green → Herb · Woody low branch → Shrub · Thick trunk high branch → Tree.', ans: 'Herbs, Shrubs, Trees.', note: 'Plus weak-stem duo: Climbers (up) &amp; Creepers (flat).' },
  { tier: 'fc', tag: 'Flashcard 3', model: 'Golden Rule', q: 'A leaf has net-like veins. Root system and seed type?', ask: 'Forward Golden Rule check.', think: 'Net = reticulate = dicot bundle.', ans: '<strong>Taproot</strong> &amp; <strong>Dicot (2 cotyledons)</strong>.', note: 'Examples: chickpea, rajma, hibiscus.' },
  { tier: 'fc', tag: 'Flashcard 4', model: 'Golden Rule', q: 'A leaf has parallel veins. Root system and seed type?', ask: 'Opposite Golden Rule check.', think: 'Parallel = monocot bundle.', ans: '<strong>Fibrous root</strong> &amp; <strong>Monocot (1 cotyledon)</strong>.', note: 'Examples: wheat, maize, grass, banana!' },
  { tier: 'fc', tag: 'Flashcard 5', model: 'Systems Thinking', q: 'What is a habitat?', ask: 'Checking all 5 resources a habitat provides.', think: 'Not just a location — a support system!', ans: 'The natural home providing <strong>food, water, air, shelter, and space</strong>.', note: 'Trap: never say “just a place where an animal lives.”' },
  { tier: 'fc', tag: 'Flashcard 6', model: 'Constraint → Design', q: 'What are adaptations? Give one example.', ask: 'Defining trait-to-environment match.', think: 'Remember: evolved over generations, never chosen!', ans: 'Special features/behaviours aiding survival in a habitat (e.g., cactus spines cut water loss).', note: 'Same organ, new job (leaf → spine).' },
  { tier: 'fc', tag: 'Flashcard 7', model: 'Physics in Bio', q: 'Why is the deodar tree cone-shaped?', ask: 'Connecting snow weight to geometry.', think: 'Flat branches trap heavy snow and snap; sloping cones shed snow cleanly.', ans: 'So snow slides off easily instead of piling up and breaking branches.', note: 'Shape solves a mechanical force problem!' },
  { tier: 'fc', tag: 'Flashcard 8', model: 'Conservation', q: 'Who is called the “Birdman of India”?', ask: 'Connecting pioneer to achievement.', think: 'Systematic bird surveys + Keoladeo National Park.', ans: '<strong>Salim Ali</strong> (1896–1987).', note: 'Pair with <strong>Janaki Ammal</strong> (Save Silent Valley botanist).' },
  { tier: 'fc', tag: 'Flashcard 9', model: 'Community Science', q: 'What are Sacred Groves?', ask: 'Traditional conservation mechanism.', think: 'Community + culture protecting intact native forest.', ans: 'Forest patches protected by local communities where cutting trees and harming animals are forbidden.', note: 'Real proof that cultural stewardship saves biodiversity.' },
  { tier: 'fc', tag: 'Flashcard 10', model: 'Boundary Test', q: 'Is radish a taproot or fibrous root?', ask: 'Swollen storage-root edge case.', think: 'One thick main root + reticulate leaves.', ans: '<strong>Taproot</strong> (dicot).', note: 'Twin trick: carrot &amp; radish are both taproots.' },

  // 5 HOTS / Reasoning
  { tier: 'hots', tag: 'HOTS 1', model: 'Boundary Test', q: 'A plant has broad leaves with straight parallel veins. Monocot or dicot?', ask: 'Testing vein pattern vs leaf outline decoy.', think: 'Ignore “broad” → parallel veins lock it to monocot (like banana!).', ans: '<strong>Monocot</strong> with fibrous roots &amp; 1 cotyledon.', note: 'Trap: Leaf shape never overrides vein pattern.' },
  { tier: 'hots', tag: 'HOTS 2', model: 'Constraint Shift', q: 'Plant a desert cactus inside a rainy pond. What happens and why?', ask: 'Testing what happens when a superpower meets the opposite habitat.', think: 'Built to save water → pond drowns roots &amp; rots fleshy stem.', ans: 'It <strong>rots and dies</strong> — cannot survive waterlogged soil.', note: 'Adaptations are always habitat-specific.' },
  { tier: 'hots', tag: 'HOTS 3', model: 'Convergent Design', q: 'Why are both a fish and a dolphin streamlined even though a dolphin is a mammal?', ask: 'Same physical problem (water drag) → same optimal shape.', think: 'Fluid drag forces tapered body; breathing stays different (gills vs blowhole).', ans: 'Streamlined shape cuts water resistance; fish uses gills while dolphin uses lungs/blowhole.', note: 'Same constraint often produces matching outer geometry.' },
  { tier: 'hots', tag: 'HOTS 4', model: 'Classification Check', q: 'A 30 cm mango sapling is short and green at the tip. Herb, shrub, or tree?', ask: 'Separating age/height from true stem architecture.', think: 'Will form a single thick woody trunk branching high up.', ans: '<strong>Tree</strong> (young sapling).', note: 'Trap: Never use current height alone.' },
  { tier: 'hots', tag: 'HOTS 5', model: 'Organ Adaptation', q: 'Why is saying “a cactus has no leaves” scientifically wrong?', ask: 'Recognizing modified organs.', think: 'Spines ARE modified leaves; green stem took over photosynthesis.', ans: 'Cactus leaves are modified into sharp <strong>spines</strong> to save water while the fleshy green stem makes food.', note: 'Nature modifies existing parts — rarely deletes them.' },
];

let qTier = 'all', qSearch = '';

function renderBlueprint() {
  document.getElementById('tab-blueprint').innerHTML = `
    <div class="paper">
      <div class="eyebrow">Start Here · Why Thinking Models Beat Rote Memorizing</div>
      <h1>One First Principle Unlocks All of Diversity</h1>
      <p class="lead">Instead of memorizing isolated facts about plants, animals, deserts, and ponds, see how <strong>one core idea</strong> — <em>every living thing matches its habitat’s physical constraints</em> — plus <strong>one linked trait rule</strong> organizes the entire chapter cleanly on paper.</p>
      <div class="callout green">
        <div class="callout-title">🧠 4 Thinking Models Running This Chapter</div>
        <p><strong>1. Scientific Method (from Ch 1):</strong> Observe → Question → Guess → Test → Analyse.<br/>
        <strong>2. Consistent Basis:</strong> Sort objects using ONE stated rule at a time (stems, veins, movement, habitat).<br/>
        <strong>3. Linked Pattern (Golden Rule):</strong> Vein pattern predicts hidden roots AND seed cotyledons.<br/>
        <strong>4. Constraint → Adaptation:</strong> Every feature solves a real physical problem (heat, snow, water drag).</p>
      </div>
      <div class="block">
        <h2>Paper Thinking Blueprint (Sketch This Once!)</h2>
        <div class="grid-3">
          <div class="card white"><h3>1. Jigsaw Web</h3><p>Tree → Birds → Bees → Soil. Remove one piece → ripple breaks the whole loop.</p></div>
          <div class="card white"><h3>2. Golden Rule Card</h3><p><strong>Net</strong> → Taproot → 2 halves (Dicot)<br/><strong>Parallel</strong> → Fibrous → 1 seed (Monocot)</p></div>
          <div class="card white"><h3>3. Constraint → Feature</h3><p>Desert heat → spines<br/>Heavy snow → cone<br/>Water drag → streamlined</p></div>
        </div>
      </div>
      <div class="block" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <span><strong>Ready to explore the interactive classifier &amp; complete chapter?</strong></span>
        <button type="button" class="btn-primary" id="goChBtn">Open Chapter &amp; Live Labs →</button>
      </div>
    </div>`;
  document.getElementById('goChBtn').addEventListener('click', () => switchTab('chapter'));
}

function renderChapter() {
  document.getElementById('tab-chapter').innerHTML = `
    <div class="paper">
      <div class="eyebrow">Tab 2 · Complete Chapter + Visuals + Interactive Classifier</div>
      <h1>Sections 2.1–2.3 &amp; Conservation (Full Backbone)</h1>
      <div class="lab-card">
        <div class="lab-head">
          <div><span class="lab-tag">Live Lab · Multi-Basis Classification</span><h3 style="margin:6px 0 0">Same 8 Animals — 4 Valid Scientific Groupings</h3></div>
          <div class="chip-row" id="basisBtns">
            <button type="button" class="chip active" data-b="movement">Movement</button>
            <button type="button" class="chip" data-b="habitat">Habitat</button>
            <button type="button" class="chip" data-b="food">Food Habits</button>
            <button type="button" class="chip" data-b="covering">Body Covering</button>
          </div>
        </div>
        <div id="basisOut" class="group-grid"></div>
      </div>
      <div class="block">
        <h2>The Golden Rule (Monocots vs Dicots)</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Feature</th><th>Dicot (2 cotyledons)</th><th>Monocot (1 cotyledon)</th></tr></thead>
            <tbody>
              <tr><td><strong>Leaf Venation</strong></td><td>Reticulate (net-like)</td><td>Parallel (side by side)</td></tr>
              <tr><td><strong>Root System</strong></td><td>Taproot (1 main + side roots)</td><td>Fibrous (cluster of thin roots)</td></tr>
              <tr><td><strong>Examples</strong></td><td>Chickpea, Rajma, Hibiscus, Mustard, Radish</td><td>Wheat, Maize, Grass, Rice, Onion, Banana</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="block">
        <h2>Habitats &amp; Adaptations + Conservation Pioneers</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Habitat</th><th>Constraint</th><th>Plant Adaptation</th><th>Animal Adaptation</th></tr></thead>
            <tbody>
              <tr><td><strong>Desert</strong></td><td>Heat, scarce rain, sand</td><td>Cactus: spines + water-storing green stem</td><td>Camel: padded hooves, fat hump, minimal sweat</td></tr>
              <tr><td><strong>Mountains</strong></td><td>Snow, wind, steep rock</td><td>Deodar: cone shape sheds snow</td><td>Mountain goat / Yak: thick fur, sturdy hooves</td></tr>
              <tr><td><strong>Aquatic</strong></td><td>Currents, drag, O₂</td><td>Lotus waxy float; Hydrilla thin ribbons</td><td>Fish: streamlined, fins, gills · Dolphin: blowhole</td></tr>
              <tr><td><strong>Amphibious</strong></td><td>Land + water</td><td>—</td><td>Frog: webbed feet, strong hind legs, moist skin</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout amber">
          <div class="callout-title">Sacred Groves &amp; Pioneers</div>
          <p><strong>Sacred Groves:</strong> community-protected forest patches (no cutting/harming). <strong>Janaki Ammal</strong> (Save Silent Valley botanist) · <strong>Salim Ali</strong> (“Birdman of India”, Keoladeo National Park).</p>
        </div>
      </div>
    </div>`;

  const draw = (basis) => {
    document.getElementById('basisOut').innerHTML = Object.entries(ANIMAL_GROUPS[basis])
      .map(([g, items]) => `<div class="gcard"><div class="gcard-title">${g}</div><div style="font-size:12.5px;line-height:1.5">${items.join('<br/>')}</div></div>`)
      .join('');
  };
  draw('movement');
  document.getElementById('basisBtns').addEventListener('click', (e) => {
    const b = e.target.closest('[data-b]');
    if (!b) return;
    document.querySelectorAll('#basisBtns .chip').forEach((c) => c.classList.remove('active'));
    b.classList.add('active');
    draw(b.dataset.b);
  });
}

function renderQuestions() {
  const host = document.getElementById('tab-questions');
  if (!host.dataset.init) {
    host.innerHTML = `
      <div class="paper">
        <div class="eyebrow">Tab 3 · All 23 Questions (8 NCERT + 10 Flashcards + 5 HOTS)</div>
        <h1>Questions Studio — Intuition, Logic &amp; Trap Guard</h1>
        <div class="q-model-bar">
          <div class="qm-step" style="background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a"><strong>1. Decode</strong>Hidden target &amp; trigger word</div>
          <div class="qm-step" style="background:#f5f3ff;border-color:#ddd6fe;color:#4c1d95"><strong>2. Thinking Model</strong>Rule / Chain / Constraint</div>
          <div class="qm-step" style="background:#ecfdf5;border-color:#a7f3d0;color:#064e3b"><strong>3. Clean Answer</strong>Exact full-marks phrasing</div>
          <div class="qm-step" style="background:#fef3c7;border-color:#fde68a;color:#78350f"><strong>4. Trap &amp; Paper Cue</strong>Stop common slip-ups</div>
        </div>
        <div class="filter-bar no-print">
          <div class="chip-row" id="dqBtns">
            <button type="button" class="chip active" data-qt="all">All (23)</button>
            <button type="button" class="chip" data-qt="ex">NCERT Exercises (8)</button>
            <button type="button" class="chip" data-qt="fc">Flashcards (10)</button>
            <button type="button" class="chip" data-qt="hots">HOTS / Traps (5)</button>
          </div>
          <input type="search" id="dqSearch" class="search-inp" placeholder="Search (cactus, banana, radish)…" />
        </div>
        <div id="dqOut"></div>
      </div>`;
    host.dataset.init = '1';
    host.querySelector('#dqBtns').addEventListener('click', (e) => {
      const b = e.target.closest('[data-qt]');
      if (!b) return;
      host.querySelectorAll('#dqBtns .chip').forEach((c) => c.classList.remove('active'));
      b.classList.add('active');
      qTier = b.dataset.qt;
      drawQs();
    });
    host.querySelector('#dqSearch').addEventListener('input', (e) => { qSearch = e.target.value.trim().toLowerCase(); drawQs(); });
  }
  drawQs();
}

function drawQs() {
  const list = QUESTIONS.filter((q) => (qTier === 'all' || q.tier === qTier) && (!qSearch || `${q.q} ${q.tag} ${q.model} ${q.think} ${q.note}`.toLowerCase().includes(qSearch)));
  document.getElementById('dqOut').innerHTML = list.map((it, i) => `
    <details class="q-card">
      <summary><span>${i + 1}. ${it.q}</span><span class="q-pill ${it.tier}">${it.tag}</span></summary>
      <div style="padding:8px 16px 0;font-size:11px;font-weight:800;color:#047857;text-transform:uppercase;letter-spacing:0.06em">Thinking Model: ${it.model}</div>
      <div class="q-grid">
        <div class="q-box ask"><div class="q-box-lbl">1. What it’s really asking</div>${it.ask}</div>
        <div class="q-box think"><div class="q-box-lbl">2. Intuition &amp; logic</div>${it.think}</div>
        <div class="q-box ans"><div class="q-box-lbl">3. Clean answer</div>${it.ans}</div>
        <div class="q-box note"><div class="q-box-lbl">4. Trap &amp; paper cue</div>${it.note}</div>
      </div>
    </details>`).join('');
}

function switchTab(id) {
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${id}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.getElementById('tabNav').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) switchTab(b.dataset.tab); });
document.getElementById('printBtn').addEventListener('click', () => window.print());

renderBlueprint();
renderChapter();
renderQuestions();

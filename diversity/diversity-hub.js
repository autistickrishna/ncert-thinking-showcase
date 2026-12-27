// SCI06 · Ch 2: Diversity in the Living World — Full BMRIT007-style Study Hub

const STORE_KEY = 'sci06_hub_mastered_v1';
const ACT_KEY = 'sci06_hub_acts_v1';
let mastered = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));
let actsDone = JSON.parse(localStorage.getItem(ACT_KEY) || '{}');
let view = 'engine';
let searchQ = '', qUnitFilter = 'all', qMasterFilter = 'all';
let animalBasis = 'movement';
let fcIdx = 0, fcFlipped = false, fcOnlyUn = false;

const ANIMAL_GROUPS = {
  movement: { 'Walk / Run': ['Cow', 'Horse', 'Lion'], Fly: ['Pigeon', 'Bat'], Swim: ['Fish', 'Dolphin'], 'Crawl / Hop': ['Snake', 'Frog'] },
  habitat: { 'Terrestrial (Land)': ['Cow', 'Horse', 'Lion', 'Pigeon', 'Bat', 'Snake'], 'Aquatic (Water)': ['Fish', 'Dolphin'], 'Amphibious (Both)': ['Frog'] },
  food: { Herbivore: ['Cow', 'Horse'], Carnivore: ['Lion', 'Snake', 'Frog', 'Dolphin'], 'Omnivore / Mixed': ['Pigeon', 'Bat', 'Fish (varies)'] },
  covering: { 'Fur / Hair': ['Cow', 'Horse', 'Lion', 'Bat'], Feathers: ['Pigeon'], Scales: ['Fish', 'Snake'], 'Smooth / Moist Skin': ['Frog', 'Dolphin'] },
};

const ACTIVITIES = [
  ['2.1', 'Let us explore and record (Plants)', 'Nature walk. Observe stems, leaves, flowers. Fill Table 2.1 without plucking.'],
  ['2.2', 'Let us appreciate', 'Close eyes 30 s, picture 1 plant & 1 animal, draw on board, count class variety.'],
  ['2.3', 'Let us group', 'Picture cards — group by shared features and compare bases with other groups.'],
  ['2.4', 'Group by height & stem', 'Classify plants into herbs, shrubs, trees (Table 2.3).'],
  ['2.5', 'Observe leaf venation', 'Inspect leaves closely — identify reticulate vs parallel venation.'],
  ['2.6', 'Examine roots', 'Gently pull up small weeds/plants — compare taproot vs fibrous root.'],
  ['2.7', 'Connect venation to roots', 'Fill Table 2.4 — test whether the monocot/dicot rule holds.'],
  ['2.8', 'Explore seeds', 'Soak chickpea & maize overnight, peel seed coat, count cotyledons.'],
  ['2.9', 'Group animals', 'Group animals by movement, habitat, and food habits.'],
  ['2.10', 'Habitats & adaptations', 'Match organisms to environments and explain how adaptations help.'],
];

const TERMS = [
  ['Biodiversity', 'The variety of plants, animals, and microorganisms living in a region'],
  ['Grouping / Classification', 'Sorting things into groups by shared features'],
  ['Herb', 'Short plant with a soft, green stem (Tomato, Tulsi)'],
  ['Shrub', 'Medium plant with hard, woody stems branching near the base (Hibiscus, Rose)'],
  ['Tree', 'Tall plant with a thick, hard trunk and branches high up (Neem, Mango)'],
  ['Climber', 'Plant with weak stem that climbs up supports (Pea, Money plant)'],
  ['Creeper', 'Plant with weak stem that spreads along the ground (Pumpkin, Watermelon)'],
  ['Venation', 'The pattern of veins on a leaf — parallel or reticulate'],
  ['Reticulate venation', 'Net-like web of veins (dicots)'],
  ['Parallel venation', 'Veins running side by side (monocots)'],
  ['Taproot', 'One main thick root with smaller side roots (dicots)'],
  ['Fibrous root', 'Cluster of thin roots from the stem base (monocots)'],
  ['Cotyledon', 'Seed leaf — fleshy part inside a seed that feeds the baby plant'],
  ['Monocot', 'Flowering plant with 1 cotyledon, parallel veins, fibrous roots'],
  ['Dicot', 'Flowering plant with 2 cotyledons, reticulate veins, taproot'],
  ['Habitat', 'The natural home that gives food, water, air, shelter, and space'],
  ['Adaptation', 'A special feature or behaviour that helps survival in a habitat'],
  ['Terrestrial', 'Living on land'],
  ['Aquatic', 'Living in water'],
  ['Sacred Groves', 'Community-protected forest patches — no cutting, no harming'],
];

const UNITS = [
  { id: 'u1', code: 'UNIT I', title: 'Biodiversity & Nature’s Web', sub: 'Sec 2.1 · pp. 9–14' },
  { id: 'u2', code: 'UNIT II', title: 'Plant Groups & Golden Rule', sub: 'Sec 2.2.1 · pp. 14–20' },
  { id: 'u3', code: 'UNIT III', title: 'Grouping Animals Consistently', sub: 'Sec 2.2.2 · pp. 21–22' },
  { id: 'u4', code: 'UNIT IV', title: 'Habitats, Adaptations & Conservation', sub: 'Sec 2.3 · pp. 23–34' },
];

const QUESTIONS = [
  { u: 'u2', tag: 'NCERT Q1', model: 'Golden Rule Chain', q: 'Wheat vs Kidney Beans — what roots and leaf venation do each have?', ask: 'Linking seed type directly to hidden root system and leaf veins.', think: '1. Wheat = 1 cotyledon (monocot) ⇒ parallel veins + fibrous roots.<br/>2. Kidney bean = 2 cotyledons (dicot) ⇒ reticulate (net) veins + taproot.', ans: '<strong>Wheat:</strong> fibrous roots &amp; parallel venation. <strong>Kidney beans:</strong> taproot &amp; reticulate venation.', note: 'Paper cue: draw horizontal arrow Seed → Root → Leaf.' },
  { u: 'u3', tag: 'NCERT Q2', model: 'Consistent Basis', q: 'Group by habitat: Horse, Dolphin, Frog, Sheep, Crocodile, Squirrel, Whale, Earthworm, Pigeon, Tortoise.', ask: 'Sorting 10 animals using strictly ONE basis (habitat).', think: 'Check each animal: water only? land only? OR both?', ans: '<strong>Aquatic:</strong> Dolphin, Whale. <strong>Terrestrial:</strong> Horse, Sheep, Squirrel, Earthworm, Pigeon. <strong>Amphibious:</strong> Frog, Crocodile, Tortoise.', note: 'Trap: whales &amp; dolphins breathe air, yet are aquatic by habitat.' },
  { u: 'u2', tag: 'NCERT Q3', model: 'Cross-Check Clue', q: 'What type of root is radish? What venation do its leaves show?', ask: 'Catching a swollen storage taproot via the Golden Rule.', think: 'Radish = ONE thick tapering root ⇒ taproot; cross-check net-like leaves ⇒ dicot!', ans: '<strong>Taproot</strong> (swollen storage root) and <strong>reticulate venation</strong> (dicot).', note: 'Weird underground root? Check the leaves above ground!' },
  { u: 'u4', tag: 'NCERT Q4', model: 'Constraint → Adaptation', q: 'Mountain goat vs plains goat — similarities, differences, and reasons?', ask: 'How different habitats reshape the same animal family.', think: 'Mountain = cold + steep rocks → thick fur + shorter sturdy legs. Plains = warmer + flat → thinner fur + longer legs.', ans: 'Both are horned herbivores with hooves, yet the mountain goat has <strong>thick dense fur</strong> (cold) and <strong>shorter sturdy legs</strong> (climbing).', note: 'Structure always solves the habitat’s hardest physical constraint.' },
  { u: 'u3', tag: 'NCERT Q5', model: 'Invent a New Basis', q: 'Group by any feature NOT in the chapter: Cow, Cockroach, Pigeon, Bat, Tortoise, Whale, Fish, Grasshopper, Lizard.', ask: 'Proving any clear, consistent yes/no rule works scientifically.', think: 'Pick “Can it fly?” → separate cleanly with zero overlap.', ans: '<strong>Can fly:</strong> Pigeon, Bat, Cockroach, Grasshopper. <strong>Cannot fly:</strong> Cow, Tortoise, Whale, Fish, Lizard.', note: 'Consistency matters more than picking one fixed label.' },
  { u: 'u4', tag: 'NCERT Q6', model: 'Cause → Ripple Chain', q: 'Forests are being cut down as population grows. Effects &amp; solutions?', ask: 'Tracing deforestation across the entire living + non-living system.', think: 'Trees gone → habitats lost → species vanish + soil erosion + higher CO₂ + broken water cycle.', ans: '<strong>Effects:</strong> biodiversity loss, soil erosion, CO₂ rise, water-cycle disruption. <strong>Solutions:</strong> afforestation (<em>Van Mahotsav</em>), sanctuaries, reduce/recycle paper.', note: 'Removing one habitat piece ripples through the whole web.' },
  { u: 'u2', tag: 'NCERT Q7', model: 'Flowchart Reading', q: 'Analyse a plant classification flowchart — give examples of A and B.', ask: 'Reading a branching decision tree strictly by the branch question.', think: 'Follow the yes/no question at each fork (e.g., soft green stem vs woody trunk).', ans: 'Example: A = <strong>Herbs</strong> (tomato, tulsi), B = <strong>Trees</strong> (neem, mango).', note: 'Always trace back to the parent decision question!' },
  { u: 'u2', tag: 'NCERT Q8', model: 'Structural Classification', q: 'Is Gudhal (Hibiscus) a shrub? Is Raj correct?', ask: 'Separating a shrub from a herb or young tree.', think: 'Hard woody stem? Medium height? Branches near base? All 3 = YES.', ans: '<strong>Yes, Raj is correct.</strong> Hibiscus has medium height and hard woody stems branching near the base.', note: 'Height alone never decides — check stem + branching point.' },
  { u: 'u1', tag: 'Flashcard 1', model: 'Definition', q: 'What is biodiversity?', ask: 'Core chapter definition.', think: '“Bio” = life · “diversity” = variety.', ans: 'The variety of plants, animals, and microorganisms found in a region or on Earth.', note: 'Includes microbes too, not just big animals.' },
  { u: 'u2', tag: 'Flashcard 2', model: '3-Way Contrast', q: 'Name the three main plant groups by height and stem.', ask: 'Quick stem/branching split.', think: 'Soft green → Herb · Woody low branch → Shrub · Thick trunk high → Tree.', ans: 'Herbs, Shrubs, Trees.', note: 'Plus weak-stem duo: Climbers (up) &amp; Creepers (flat).' },
  { u: 'u2', tag: 'Flashcard 3', model: 'Golden Rule', q: 'A leaf has net-like veins. Root system and seed type?', ask: 'Forward Golden Rule check.', think: 'Net = reticulate = dicot bundle.', ans: '<strong>Taproot</strong> &amp; <strong>Dicot (2 cotyledons)</strong>.', note: 'Examples: chickpea, rajma, hibiscus.' },
  { u: 'u2', tag: 'Flashcard 4', model: 'Golden Rule', q: 'A leaf has parallel veins. Root system and seed type?', ask: 'Opposite Golden Rule check.', think: 'Parallel = monocot bundle.', ans: '<strong>Fibrous root</strong> &amp; <strong>Monocot (1 cotyledon)</strong>.', note: 'Examples: wheat, maize, grass, banana!' },
  { u: 'u4', tag: 'Flashcard 5', model: 'Systems Thinking', q: 'What is a habitat?', ask: 'All 5 resources a habitat provides.', think: 'Not just a location — a support system!', ans: 'Natural home providing <strong>food, water, air, shelter, and space</strong>.', note: 'Never say “just a place where an animal lives.”' },
  { u: 'u4', tag: 'Flashcard 6', model: 'Constraint → Design', q: 'What are adaptations? Give one example.', ask: 'Trait-to-environment match.', think: 'Evolved over generations, never chosen!', ans: 'Special features aiding survival in a habitat (e.g., cactus spines cut water loss).', note: 'Same organ, new job (leaf → spine).' },
  { u: 'u4', tag: 'Flashcard 7', model: 'Physics in Bio', q: 'Why is the deodar tree cone-shaped?', ask: 'Snow weight vs geometry.', think: 'Sloping cones shed heavy snow so branches don’t snap.', ans: 'So snow slides off easily instead of piling up and breaking branches.', note: 'Shape solves a mechanical force problem!' },
  { u: 'u4', tag: 'Flashcard 8', model: 'Conservation', q: 'Who is called the “Birdman of India”?', ask: 'Pioneer → contribution.', think: 'Bird surveys + Keoladeo National Park.', ans: '<strong>Salim Ali</strong> (1896–1987).', note: 'Pair with <strong>Janaki Ammal</strong> (Save Silent Valley).' },
  { u: 'u4', tag: 'Flashcard 9', model: 'Community Science', q: 'What are Sacred Groves?', ask: 'Traditional conservation.', think: 'Community culture protecting intact forest.', ans: 'Forest patches protected by local communities where cutting trees and harming animals are forbidden.', note: 'Safe havens for native species.' },
  { u: 'u2', tag: 'Flashcard 10', model: 'Boundary Test', q: 'Is radish a taproot or fibrous root?', ask: 'Storage-root edge case.', think: 'One thick main root + reticulate leaves.', ans: '<strong>Taproot</strong> (dicot).', note: 'Carrot &amp; radish are both taproots.' },
  { u: 'u2', tag: 'HOTS 1', model: 'Boundary Test', q: 'A plant has broad leaves with straight parallel veins. Monocot or dicot?', ask: 'Vein pattern vs leaf shape decoy.', think: 'Ignore “broad” → parallel veins lock it to monocot (banana!).', ans: '<strong>Monocot</strong> with fibrous roots &amp; 1 cotyledon.', note: 'Leaf shape never overrides vein pattern.' },
  { u: 'u4', tag: 'HOTS 2', model: 'Constraint Shift', q: 'Plant a desert cactus inside a rainy pond. What happens and why?', ask: 'Superpower meets opposite habitat.', think: 'Built to save water → pond drowns roots &amp; rots stem.', ans: 'It <strong>rots and dies</strong> — cannot survive waterlogged soil.', note: 'Adaptations are always habitat-specific.' },
  { u: 'u4', tag: 'HOTS 3', model: 'Convergent Design', q: 'Why are both a fish and a dolphin streamlined even though a dolphin is a mammal?', ask: 'Same physical drag constraint.', think: 'Dense water rewards tapered shape; breathing stays different (gills vs blowhole).', ans: 'Streamlined shape cuts water drag; fish uses gills while dolphin uses lungs/blowhole.', note: 'Same constraint → matching outer geometry.' },
  { u: 'u2', tag: 'HOTS 4', model: 'Classification Check', q: 'A 30 cm mango sapling is short and green at the tip. Herb, shrub, or tree?', ask: 'Age/height vs true stem architecture.', think: 'Will form a single thick woody trunk branching high up.', ans: '<strong>Tree</strong> (young sapling).', note: 'Never use current height alone.' },
  { u: 'u4', tag: 'HOTS 5', model: 'Organ Adaptation', q: 'Why is saying “a cactus has no leaves” scientifically wrong?', ask: 'Recognizing modified organs.', think: 'Spines ARE modified leaves; green stem took over photosynthesis.', ans: 'Cactus leaves are modified into <strong>spines</strong> to save water while the fleshy green stem makes food.', note: 'Nature modifies existing organs rather than deleting them.' },
];
let fcOrder = QUESTIONS.map((_, i) => i);

function saveMastered() { localStorage.setItem(STORE_KEY, JSON.stringify([...mastered])); }
function unitCounts(uid) {
  const list = QUESTIONS.map((q, i) => ({ q, i })).filter((x) => x.q.u === uid);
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
    mkBtn('qbank', '23-Question Bank', `${mastered.size}/${QUESTIONS.length}`),
    mkBtn('acts', '10 Activities & Terms', '20'),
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
      <div class="eyebrow">NCERT Class 6 · Science (Curiosity) · Chapter 02 · First Principles</div>
      <h1>Diversity in the Living World</h1>
      <p>Every living thing around you is a piece of nature’s jigsaw puzzle — shaped by <strong>habitat constraints</strong> and sorted by <strong>consistent rules</strong>. Master 3 core principles, inspect all visual diagrams, and practice all 23 questions with full reasoning.</p>
    </section>
    <div class="kpi-strip">
      <div class="kpi"><div class="kpi-val">4</div><div class="kpi-lbl">Chapter Units (pp. 9–34)</div></div>
      <div class="kpi"><div class="kpi-val">23</div><div class="kpi-lbl">NCERT, Cards &amp; HOTS Qs</div></div>
      <div class="kpi"><div class="kpi-val">10</div><div class="kpi-lbl">Activities Tracked</div></div>
      <div class="kpi"><div class="kpi-val">${mastered.size}/23</div><div class="kpi-lbl">Mastered (${pct}%)</div></div>
    </div>
    <div class="sec-head"><h2>The 3 First Principles</h2><p>Understand these three rules and every plant, animal &amp; habitat clicks into place.</p></div>
    <div class="grid-3">
      <div class="card"><div class="card-meta">FP-1 · Interdependence</div><h3>Nature Is One Jigsaw Web</h3><p>Trees, birds, bees, and decomposers depend on each other inside shared habitats.</p><div class="without">Without it: deforestation looks harmless instead of a ripple collapse.</div></div>
      <div class="card"><div class="card-meta">FP-2 · Consistent Rule</div><h3>One Clear Basis + Golden Rule</h3><p>Sorting requires one stated basis. In flowering plants, veins ↔ roots ↔ cotyledons stay bundled.</p><div class="without">Without it: leaf shape &amp; height fool beginners (banana, sapling, radish).</div></div>
      <div class="card"><div class="card-meta">FP-3 · Adaptation</div><h3>Constraint → Matching Feature</h3><p>Heat, snow, and water drag push species over generations to evolve matching shapes.</p><div class="without">Without it: cactus spines &amp; deodar cones feel like random trivia.</div></div>
    </div>
    <div class="sec-head"><h2>Explore the 4 Units &amp; Practice</h2></div>
    <div class="grid-3">
      ${UNITS.map((u) => { const c = unitCounts(u.id); return `<button type="button" class="card card-btn" data-jump="${u.id}"><div class="card-meta">${u.code} · ${c.done}/${c.total} Mastered</div><h3>${u.title}</h3><p>${u.sub}</p></button>`; }).join('')}
      <button type="button" class="card card-btn dashed" data-jump="acts"><div class="card-meta" style="color:var(--sem-amber)">TRACKER</div><h3>10 Activities &amp; 20 Terms</h3><p>Interactive NCERT activity checklist + complete chapter glossary.</p></button>
      <button type="button" class="card card-btn dashed" data-jump="flash"><div class="card-meta" style="color:var(--sem-ans)">RECALL · FLIP CARDS</div><h3>23 Active Recall Cards</h3><p>Keyboard flip practice (Space / ← → / M) with Unmastered filter.</p></button>
    </div>
    <div class="sec-head"><h2>External Mastery Roadmap</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Stage</th><th>Best-Fit Resource</th><th>DO vs SKIP</th></tr></thead><tbody>
      <tr><td><strong>Visual &amp; Intuition</strong></td><td>Lakhmir Singh &amp; Manjit Kaur (Class 6) + Khan Academy Bio + Nature Walk</td><td><strong>DO:</strong> diagrams, soak seeds. <strong>SKIP:</strong> Latin species lists.</td></tr>
      <tr><td><strong>Core Fluency</strong></td><td>NCERT <em>Curiosity</em> Ch 2 (pp. 9–34, Act. 2.1–2.10) + Exemplar</td><td><strong>DO:</strong> all 10 activities + Golden Rule. <strong>SKIP:</strong> passive re-reading.</td></tr>
      <tr><td><strong>Deep Challenge</strong></td><td>Exemplar HOTS · NSO Olympiad · DK Nature Encyclopedia</td><td><strong>DO:</strong> what-if puzzles &amp; field log. <strong>SKIP:</strong> college physiology.</td></tr>
    </tbody></table></div>`;
}

function renderUnit(uid) {
  const idx = UNITS.findIndex((u) => u.id === uid);
  const u = UNITS[idx];
  const prev = idx > 0 ? UNITS[idx - 1] : null;
  const next = idx < UNITS.length - 1 ? UNITS[idx + 1] : null;
  let body = '';

  if (uid === 'u1') {
    body = `<div class="card"><p>Guided by <strong>Dr. Raghu</strong> (scientist) and <strong>Maniram Chacha</strong> (local elder), students observe living things using <strong>sight, sound, and smell</strong> without plucking or disturbing anything. <strong>Biodiversity</strong> = the variety of plants, animals, and microorganisms in a region or on Earth.</p></div>
    <div class="svg-card"><svg viewBox="0 0 640 198" class="svg-fit">
      <defs><marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#059669"/></marker></defs>
      <path d="M 150 62 Q 240 24 316 58" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arrG)"/><text x="235" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">shelter + fruits</text>
      <path d="M 446 66 L 516 112" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arrG)"/><text x="506" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">spread seeds</text>
      <path d="M 118 100 L 170 132" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arrG)"/><text x="115" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">nectar</text>
      <path d="M 244 150 Q 320 176 410 156" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#arrG)"/><text x="325" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">pollinates → fruit &amp; seeds!</text>
      <path d="M 468 148 Q 320 120 150 86" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#arrG)"/><text x="316" y="114" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">earthworms enrich soil → tree grows</text>
      <rect x="30" y="48" width="120" height="52" rx="12" fill="#dcfce7" stroke="#059669" stroke-width="2"/><text x="90" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Trees &amp; Plants</text><text x="90" y="87" text-anchor="middle" font-size="9.5" fill="#047857">food · shade · O₂</text>
      <rect x="318" y="40" width="128" height="52" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="382" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Birds &amp; Squirrels</text><text x="382" y="79" text-anchor="middle" font-size="9.5" fill="#1e3a8a">nesting · dispersal</text>
      <rect x="164" y="122" width="110" height="46" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="219" y="142" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Bees / Insects</text><text x="219" y="157" text-anchor="middle" font-size="9" fill="#78350f">pollination</text>
      <rect x="458" y="114" width="150" height="48" rx="12" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/><text x="533" y="135" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5b21b6">Soil &amp; Decomposers</text><text x="533" y="150" text-anchor="middle" font-size="9" fill="#6d28d9">nutrients recycled</text>
    </svg></div>`;
  } else if (uid === 'u2') {
    body = `<div class="svg-card"><svg viewBox="0 0 660 186" class="svg-fit">
      <line x1="16" y1="146" x2="644" y2="146" stroke="#92400e" stroke-width="2.5"/>
      <path d="M 68 146 L 68 108" stroke="#16a34a" stroke-width="3.5"/><ellipse cx="54" cy="112" rx="14" ry="7" fill="#86efac" stroke="#15803d"/><ellipse cx="82" cy="112" rx="14" ry="7" fill="#86efac" stroke="#15803d"/><ellipse cx="68" cy="96" rx="10" ry="12" fill="#4ade80" stroke="#15803d"/>
      <text x="68" y="164" text-anchor="middle" font-size="11" font-weight="800">Herb</text><text x="68" y="178" text-anchor="middle" font-size="8.8" fill="#64748b">soft green stem</text>
      <path d="M 190 146 L 170 106 M 190 146 L 190 94 M 190 146 L 210 108" stroke="#78350f" stroke-width="4"/><circle cx="190" cy="92" r="30" fill="#86efac" opacity="0.75" stroke="#15803d"/>
      <text x="190" y="164" text-anchor="middle" font-size="11" font-weight="800">Shrub</text><text x="190" y="178" text-anchor="middle" font-size="8.8" fill="#64748b">branches NEAR base</text>
      <rect x="314" y="80" width="20" height="66" rx="4" fill="#78350f"/><circle cx="324" cy="52" r="36" fill="#22c55e" opacity="0.85" stroke="#166534"/>
      <text x="324" y="164" text-anchor="middle" font-size="11" font-weight="800">Tree</text><text x="324" y="178" text-anchor="middle" font-size="8.8" fill="#64748b">thick trunk · high</text>
      <rect x="456" y="38" width="8" height="108" fill="#cbd5e1" stroke="#64748b"/><path d="M 454 146 C 440 126, 478 114, 456 92 C 438 74, 476 60, 458 42" fill="none" stroke="#15803d" stroke-width="3.2"/>
      <text x="460" y="164" text-anchor="middle" font-size="11" font-weight="800">Climber</text><text x="460" y="178" text-anchor="middle" font-size="8.8" fill="#64748b">UP on support</text>
      <path d="M 538 144 Q 564 130 590 142 Q 612 134 632 142" fill="none" stroke="#15803d" stroke-width="3"/><ellipse cx="566" cy="136" rx="14" ry="10" fill="#f59e0b" stroke="#92400e"/>
      <text x="586" y="164" text-anchor="middle" font-size="11" font-weight="800">Creeper</text><text x="586" y="178" text-anchor="middle" font-size="8.8" fill="#64748b">FLAT on ground</text>
    </svg></div>
    <div class="grid-2">
      <div class="card"><h3>DICOT (2 Cotyledons)</h3><svg viewBox="0 0 300 120" class="svg-fit"><path d="M 52 16 Q 20 50 52 86 Q 84 50 52 16 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><line x1="52" y1="20" x2="52" y2="96" stroke="#15803d" stroke-width="1.8"/><text x="52" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">Reticulate (net)</text><line x1="150" y1="26" x2="150" y2="88" stroke="#92400e" stroke-width="5"/><path d="M 150 42 L 130 54 M 150 48 L 170 60 M 150 62 L 134 74" stroke="#92400e" stroke-width="2"/><text x="150" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">Taproot</text><ellipse cx="234" cy="54" rx="14" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><ellipse cx="258" cy="54" rx="14" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><text x="246" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">2 Halves</text></svg><p style="margin-top:6px">Chickpea, Rajma, Hibiscus, Mustard, <strong>Radish</strong>.</p></div>
      <div class="card"><h3>MONOCOT (1 Cotyledon)</h3><svg viewBox="0 0 300 120" class="svg-fit"><path d="M 52 14 Q 34 52 52 92 Q 70 52 52 14 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><line x1="46" y1="26" x2="46" y2="82" stroke="#1d4ed8" stroke-width="1.2"/><line x1="52" y1="16" x2="52" y2="92" stroke="#1d4ed8" stroke-width="1.5"/><line x1="58" y1="26" x2="58" y2="82" stroke="#1d4ed8" stroke-width="1.2"/><text x="52" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e40af">Parallel Veins</text><path d="M 150 30 Q 124 56 120 88 M 150 30 Q 136 60 136 88 M 150 30 L 150 90 M 150 30 Q 164 60 164 88 M 150 30 Q 176 56 180 88" fill="none" stroke="#92400e" stroke-width="2.2"/><text x="150" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">Fibrous Cluster</text><ellipse cx="246" cy="54" rx="20" ry="24" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/><text x="246" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">1</text><text x="246" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#854d0e">1 Piece</text></svg><p style="margin-top:6px">Grass, Wheat, Maize, Rice, Onion, <strong>Banana</strong>.</p></div>
    </div>
    <div class="sec-head"><h2>All 5 Plant Groups (Full Comparison)</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Group</th><th>Height</th><th>Stem</th><th>Branching</th><th>Examples</th></tr></thead><tbody>
      <tr><td><strong>Herbs</strong></td><td>Short</td><td>Soft, green, tender</td><td>Few or none</td><td>Tomato, Mint, Tulsi, Coriander, Wheat, Grass</td></tr>
      <tr><td><strong>Shrubs</strong></td><td>Medium</td><td>Hard, woody, thin</td><td>Near the ground</td><td>Rose, Hibiscus (<em>Gudhal</em>), Jasmine, Lemon</td></tr>
      <tr><td><strong>Trees</strong></td><td>Tall</td><td>Thick, hard trunk</td><td>High up</td><td>Neem, Mango, Banyan, Peepal, Deodar</td></tr>
      <tr><td><strong>Climbers</strong></td><td>Variable</td><td>Weak, needs support</td><td>Climbs UP</td><td>Pea, Money plant, Grapevine</td></tr>
      <tr><td><strong>Creepers</strong></td><td>Flat</td><td>Weak, spreads flat</td><td>Along ground</td><td>Pumpkin, Watermelon</td></tr>
    </tbody></table></div>`;
  } else if (uid === 'u3') {
    body = `<div class="lab-card">
      <div class="lab-head"><div><span class="lab-tag">Live Lab · Multi-Basis Classifier</span><h3 style="margin:6px 0 0">Same 8 Animals — 4 Valid Groupings</h3></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${['movement', 'habitat', 'food', 'covering'].map((k) => `<button type="button" class="btn-ctrl ${animalBasis === k ? 'on' : ''}" data-ab="${k}">${k}</button>`).join('')}</div>
      </div>
      <div class="grid-2">${Object.entries(ANIMAL_GROUPS[animalBasis]).map(([g, items]) => `<div class="card"><div class="card-meta">${g}</div><p style="margin-top:4px">${items.join(' · ')}</p></div>`).join('')}</div>
    </div>`;
  } else {
    body = `<div class="svg-card"><svg viewBox="0 0 660 156" class="svg-fit">
      <rect x="10" y="10" width="204" height="136" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/><text x="112" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Desert: Cactus</text><rect x="98" y="42" width="28" height="68" rx="14" fill="#16a34a" stroke="#14532d"/><text x="112" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Spines = leaves</text><text x="112" y="139" text-anchor="middle" font-size="8.6" fill="#92400e">Stem stores water + makes food</text>
      <rect x="228" y="10" width="204" height="136" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/><text x="330" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">Mountain: Deodar</text><rect x="325" y="92" width="10" height="22" fill="#78350f"/><polygon points="330,38 292,94 368,94" fill="#15803d"/><text x="330" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Cone sheds snow</text><text x="330" y="139" text-anchor="middle" font-size="8.6" fill="#1e40af">Sloping branches resist snapping</text>
      <rect x="446" y="10" width="204" height="136" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/><text x="548" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Water: Fish</text><ellipse cx="546" cy="72" rx="42" ry="18" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/><polygon points="586,72 608,54 608,90" fill="#0284c7"/><text x="548" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">Streamlined cuts drag</text><text x="548" y="139" text-anchor="middle" font-size="8.6" fill="#047857">Fins steer · Gills breathe O₂</text>
    </svg></div>
    <div class="table-wrap"><table><thead><tr><th>Habitat</th><th>Constraint</th><th>Plant Adaptation</th><th>Animal Adaptation</th></tr></thead><tbody>
      <tr><td><strong>Desert</strong></td><td>Heat, scarce rain, sand</td><td>Cactus: spines + water-storing green stem</td><td>Camel: padded hooves, fat hump, minimal sweat</td></tr>
      <tr><td><strong>Mountains</strong></td><td>Snow, wind, steep rock</td><td>Deodar: cone shape · Rhododendron: shorter</td><td>Mountain goat / Yak: thick fur, sturdy hooves</td></tr>
      <tr><td><strong>Aquatic</strong></td><td>Currents, drag, O₂</td><td>Lotus waxy float; Hydrilla thin ribbons</td><td>Fish: streamlined, fins, gills · Dolphin: blowhole</td></tr>
      <tr><td><strong>Amphibious</strong></td><td>Land + water</td><td>—</td><td>Frog: webbed feet, strong hind legs, moist skin</td></tr>
    </tbody></table></div>
    <div class="sem-box amber"><div class="sem-lbl">Sacred Groves &amp; Pioneers</div><strong>Sacred Groves:</strong> community-protected forest patches. <strong>Janaki Ammal</strong> (Save Silent Valley botanist) · <strong>Salim Ali</strong> (“Birdman of India”, Keoladeo National Park) · <strong>Project Tiger</strong> &amp; <strong>Cheetah Reintroduction</strong>.</div>`;
  }

  return `
    <section class="hero"><div class="eyebrow">${u.code} · ${u.sub}</div><h1>${u.title}</h1><div style="margin-top:12px"><button type="button" class="btn-ctrl on" data-jump-q="${uid}">Practice ${u.code} Questions →</button></div></section>
    ${body}
    <div class="unit-pager">
      ${prev ? `<button type="button" class="btn-ctrl" data-jump="${prev.id}">← ${prev.code}</button>` : `<button type="button" class="btn-ctrl" data-jump="engine">← Master Engine</button>`}
      ${next ? `<button type="button" class="btn-ctrl on" data-jump="${next.id}">${next.code}: ${next.title} →</button>` : `<button type="button" class="btn-ctrl on" data-jump="exam">Just Before Exam →</button>`}
    </div>`;
}

function renderActs() {
  return `
    <div class="sec-head" style="margin-top:0"><h2>All 10 NCERT Activities Tracker</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Act.</th><th>Title</th><th>What You Do</th><th>Done</th></tr></thead>
      <tbody>${ACTIVITIES.map(([n, t, d]) => `<tr><td><strong>${n}</strong></td><td>${t}</td><td>${d}</td><td><input type="checkbox" data-act="${n}" ${actsDone[n] ? 'checked' : ''}/></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="sec-head"><h2>All 20 Key Terms Glossary</h2></div>
    <div class="table-wrap"><table><thead><tr><th>Term</th><th>Simple Meaning</th></tr></thead>
      <tbody>${TERMS.map(([t, m]) => `<tr><td><strong>${t}</strong></td><td>${m}</td></tr>`).join('')}</tbody>
    </table></div>`;
}

function renderQBank() {
  const rows = QUESTIONS.map((q, i) => ({ q, i })).filter(({ q, i }) => {
    const okU = qUnitFilter === 'all' || q.u === qUnitFilter;
    const okM = qMasterFilter === 'all' || (qMasterFilter === 'done' ? mastered.has(i) : !mastered.has(i));
    const okS = !searchQ || `${q.q} ${q.tag} ${q.model} ${q.think} ${q.ans} ${q.note}`.toLowerCase().includes(searchQ);
    return okU && okM && okS;
  });
  return `
    <div class="sec-head" style="margin-top:0"><h2>23-Question Bank (2-Column Model)</h2></div>
    <div class="filter-bar">
      <select class="sel" id="fUnit"><option value="all">All Units</option>${UNITS.map((u) => `<option value="${u.id}" ${qUnitFilter === u.id ? 'selected' : ''}>${u.code} · ${u.title}</option>`).join('')}</select>
      <select class="sel" id="fMast"><option value="all" ${qMasterFilter === 'all' ? 'selected' : ''}>All Status</option><option value="todo" ${qMasterFilter === 'todo' ? 'selected' : ''}>Unmastered</option><option value="done" ${qMasterFilter === 'done' ? 'selected' : ''}>Mastered</option></select>
      <button type="button" class="btn-ctrl" id="expAllBtn">Expand Visible</button>
      <button type="button" class="btn-ctrl" id="colAllBtn">Collapse All</button>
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
  if (!pool.length) return `<div class="card" style="text-align:center;padding:42px"><h3>All 23 cards mastered!</h3><button type="button" class="btn-ctrl on" id="allCardsBtn">Show All</button></div>`;
  if (fcIdx >= pool.length) fcIdx = 0;
  const qi = pool[fcIdx], item = QUESTIONS[qi];
  return `
    <div class="sec-head" style="margin-top:0"><h2>Active Recall Flip Cards</h2></div>
    <div class="filter-bar"><button type="button" class="btn-ctrl ${fcOnlyUn ? 'on' : ''}" id="fcUnBtn">Unmastered Only</button><button type="button" class="btn-ctrl" id="fcShufBtn">Shuffle</button><span style="font-family:var(--mono);font-size:12px;color:var(--muted);margin-left:auto">${fcIdx + 1} / ${pool.length}</span></div>
    <div class="flash-wrap">
      <div class="flash-card" id="flashCard"><div class="flash-face">${fcFlipped ? 'Answer · ' : 'Prompt · '}${item.tag}</div>${fcFlipped ? `<div class="flash-ans">${item.ans}<div class="sem-box trap" style="text-align:left;margin-top:12px">${item.note}</div></div>` : `<div class="flash-text">${item.q}</div>`}</div>
      <div class="flash-controls"><button type="button" class="btn-ctrl" id="fcPrev">← Previous</button><button type="button" class="master-btn ${mastered.has(qi) ? 'done' : ''}" style="padding:7px 14px;font-size:12px" id="fcMast">${mastered.has(qi) ? '✓ Mastered' : 'Mark Mastered'}</button><button type="button" class="btn-ctrl" id="fcNext">Next →</button></div>
      <div class="flash-hints">Space = Flip · ← → = Navigate · M = Mastered</div>
    </div>`;
}

function renderExam() {
  return `<section class="hero"><div class="eyebrow">Standalone 1-Page Crash Sheet</div><h1>Just Before Exam — Diversity Ch 2</h1><p>Golden Rule, 5 plant shapes, adaptations, and the top 6 traps.</p></section>
  <div class="grid-2"><div class="card"><h3>Golden Rule</h3><p>Net → Taproot → 2 halves (Dicot)<br/>Parallel → Fibrous → 1 seed (Monocot)</p></div><div class="card"><h3>Pioneers &amp; Groves</h3><p>Sacred Groves · Janaki Ammal (Silent Valley) · Salim Ali (Birdman, Keoladeo).</p></div></div>
  <div class="sec-head"><h2>Top 6 Traps</h2></div>
  <div class="table-wrap"><table><thead><tr><th>❌ Trap</th><th>✅ Correct</th></tr></thead><tbody>
    <tr><td>Broad leaf = dicot</td><td>Banana is broad yet <strong>monocot</strong> (parallel veins!)</td></tr>
    <tr><td>Short mango sapling = herb</td><td>Single woody trunk → <strong>tree</strong></td></tr>
    <tr><td>Cactus has no leaves</td><td>Spines ARE modified leaves; green stem makes food</td></tr>
    <tr><td>Creepers = climbers</td><td>Climbers go UP (support); creepers spread FLAT</td></tr>
    <tr><td>Adaptations are choices</td><td>Evolve over generations by survival</td></tr>
    <tr><td>Habitat = just location</td><td>Food, water, air, shelter, <strong>and</strong> space</td></tr>
  </tbody></table></div>`;
}

function render() {
  renderSidebar();
  const root = document.getElementById('viewRoot');
  if (view === 'engine') root.innerHTML = renderEngine();
  else if (['u1', 'u2', 'u3', 'u4'].includes(view)) root.innerHTML = renderUnit(view);
  else if (view === 'qbank') root.innerHTML = renderQBank();
  else if (view === 'acts') root.innerHTML = renderActs();
  else if (view === 'flash') root.innerHTML = renderFlash();
  else if (view === 'exam') root.innerHTML = renderExam();

  document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => { view = b.dataset.jump; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  document.querySelectorAll('[data-jump-q]').forEach((b) => b.addEventListener('click', () => { qUnitFilter = b.dataset.jumpQ; view = 'qbank'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  document.querySelectorAll('[data-ab]').forEach((b) => b.addEventListener('click', () => { animalBasis = b.dataset.ab; render(); }));
  document.querySelectorAll('[data-act]').forEach((cb) => cb.addEventListener('change', (e) => { actsDone[e.target.dataset.act] = e.target.checked; localStorage.setItem(ACT_KEY, JSON.stringify(actsDone)); }));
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
document.getElementById('resetBtn').addEventListener('click', () => { if (confirm('Reset all Diversity progress?')) { mastered.clear(); saveMastered(); render(); } });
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

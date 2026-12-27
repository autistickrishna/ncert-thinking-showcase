// FULL EXTENSIVE 3-Tab Showcase for Class 6 Science · Ch 2: Diversity in the Living World
// 100% of original note + inline SVGs + interactive classifier + 23 Intuition/Logic Q&As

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

const QUESTIONS = [
  { tier: 'ex', tag: 'NCERT Q1', model: 'Golden Rule Chain', q: 'Wheat vs Kidney Beans — what roots and leaf venation do each have?', ask: 'Linking seed type directly to hidden root system and leaf veins.', think: '1. Wheat = 1 cotyledon (monocot) ⇒ parallel veins + fibrous roots.<br/>2. Kidney bean = 2 cotyledons (dicot) ⇒ reticulate (net) veins + taproot.', ans: '<strong>Wheat:</strong> fibrous roots &amp; parallel venation. <strong>Kidney beans:</strong> taproot &amp; reticulate venation.', note: '<strong>Paper cue:</strong> Draw the 3-step arrow: Seed → Root → Leaf.' },
  { tier: 'ex', tag: 'NCERT Q2', model: 'Consistent Basis', q: 'Group by habitat: Horse, Dolphin, Frog, Sheep, Crocodile, Squirrel, Whale, Earthworm, Pigeon, Tortoise.', ask: 'Sorting 10 animals using strictly ONE basis (where they live!).', think: 'Check each animal: lives only in water? only on land? OR switches between both?', ans: '<strong>Aquatic:</strong> Dolphin, Whale. <strong>Terrestrial:</strong> Horse, Sheep, Squirrel, Earthworm, Pigeon. <strong>Amphibious (both):</strong> Frog, Crocodile, Tortoise.', note: '<strong>Trap:</strong> Whales &amp; dolphins breathe air, yet are <em>aquatic</em> by habitat.' },
  { tier: 'ex', tag: 'NCERT Q3', model: 'Cross-Check Clue', q: 'What type of root is radish? What venation do its leaves show?', ask: 'Catching a modified swollen storage root using the Golden Rule.', think: '1. Radish = ONE thick tapering main root (not a thin cluster) ⇒ taproot.<br/>2. Cross-check leaves: reticulate (net-like) ⇒ confirms dicot!', ans: '<strong>Taproot</strong> (swollen storage taproot) and <strong>reticulate venation</strong> (dicot).', note: '<strong>Rule:</strong> Weird underground root? Check the leaves above ground!' },
  { tier: 'ex', tag: 'NCERT Q4', model: 'Constraint → Adaptation', q: 'Mountain goat vs plains goat — similarities, differences, and reasons?', ask: 'Explaining how <strong>two different habitats</strong> reshape the exact same animal family.', think: '1. Similar: both herbivores, horns, hooves.<br/>2. Mountain constraint = freezing wind + steep rocks → thick fur + shorter sturdy legs.<br/>3. Plains = warmer + flat ground → thinner fur + longer legs.', ans: 'Both are horned herbivores with hooves, yet the mountain goat has <strong>thick dense fur</strong> (cold) and <strong>shorter sturdy legs</strong> (climbing) — adaptations to its habitat.', note: '<strong>First principle:</strong> Structure solves the habitat’s hardest physical problem.' },
  { tier: 'ex', tag: 'NCERT Q5', model: 'Invent a New Basis', q: 'Group by any feature NOT in the chapter: Cow, Cockroach, Pigeon, Bat, Tortoise, Whale, Fish, Grasshopper, Lizard.', ask: 'Proving you understand classification rules — ANY clear, consistent basis works!', think: 'Pick one crisp yes/no test: <em>“Can it fly?”</em> → separate cleanly with zero overlap.', ans: '<strong>Can fly:</strong> Pigeon, Bat, Cockroach, Grasshopper. <strong>Cannot fly:</strong> Cow, Tortoise, Whale, Fish, Lizard.', note: '<strong>Lesson:</strong> Science cares about a <em>consistent rule</em>, not one fixed label.' },
  { tier: 'ex', tag: 'NCERT Q6', model: 'Cause → Ripple Chain', q: 'Forests are being cut down as population grows. How does this affect surroundings? How to address it?', ask: 'Tracing one action (deforestation) across the entire living + non-living system.', think: 'Trees gone → habitats gone → species vanish + soil erosion + higher CO₂ + broken water cycle.', ans: '<strong>Effects:</strong> habitat &amp; biodiversity loss, soil erosion, CO₂ rise, water-cycle disruption. <strong>Solutions:</strong> afforestation (<em>Van Mahotsav</em>), sanctuaries, reduce/recycle paper.', note: '<strong>Jigsaw rule:</strong> Removing one habitat piece ripples through the whole web.' },
  { tier: 'ex', tag: 'NCERT Q7', model: 'Flowchart Reading', q: 'Analyse a plant classification flowchart — give examples of A and B.', ask: 'Reading a branching decision tree strictly by the label on each fork.', think: 'Follow the yes/no question at the branch (typically soft green stem vs thick woody trunk).', ans: 'Example: A = <strong>Herbs</strong> (tomato, tulsi), B = <strong>Trees</strong> (neem, mango) — exact answer matches the branch label.', note: '<strong>Cue:</strong> Always trace back to the parent decision question!' },
  { tier: 'ex', tag: 'NCERT Q8', model: 'Structural Classification', q: 'Is Gudhal (Hibiscus) a shrub? Is Raj correct?', ask: 'Separating a shrub from a herb or young tree using stem + branching position.', think: 'Check: hard woody stem? Medium height? Branches <em>near the ground</em>? All 3 = YES!', ans: '<strong>Yes, Raj is correct.</strong> Hibiscus has medium height and hard woody stems branching near the base.', note: '<strong>Rule:</strong> Height alone never decides — check <em>stem + branching point</em>.' },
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
        <h2>External Mastery Roadmap</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Stage</th><th>Best-Fit Resource</th><th>DO vs SKIP</th></tr></thead>
            <tbody>
              <tr><td><strong>Visual &amp; Intuition</strong></td><td>Lakhmir Singh &amp; Manjit Kaur (Class 6) + Khan Academy Middle School Bio + Nature Walk</td><td><strong>DO:</strong> diagrams of venation, roots, soak seeds. <strong>SKIP:</strong> long Latin species lists.</td></tr>
              <tr><td><strong>Core Fluency</strong></td><td>NCERT <em>Curiosity</em> Ch 2 (pp. 9–34, Activities 2.1–2.10) + NCERT Exemplar</td><td><strong>DO:</strong> all 10 activities + Golden Rule + Exemplar MCQs. <strong>SKIP:</strong> passive re-reading.</td></tr>
              <tr><td><strong>Deep Challenge</strong></td><td>Exemplar HOTS · NSO Olympiad · DK Nature Encyclopedia</td><td><strong>DO:</strong> “what-if” adaptation puzzles &amp; 10-plant field log. <strong>SKIP:</strong> college physiology.</td></tr>
            </tbody>
          </table>
        </div>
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
        <span><strong>Ready for the full extensive chapter with all SVG diagrams &amp; labs?</strong></span>
        <button type="button" class="btn-primary" id="goChBtn">Open Complete Chapter &amp; Labs →</button>
      </div>
    </div>`;
  document.getElementById('goChBtn').addEventListener('click', () => switchTab('chapter'));
}

function renderChapter() {
  const actState = JSON.parse(localStorage.getItem('div6_acts_v2') || '{}');
  document.getElementById('tab-chapter').innerHTML = `
    <div class="paper">
      <div class="eyebrow">Tab 2 · Complete Extensive Chapter (100% Original + Inline Visuals)</div>
      <h1>Ch 2: Diversity in the Living World (pp. 9–34)</h1>

      <div class="block" style="margin-top:12px;padding-top:14px">
        <h2>1️⃣ Section 2.1 — Diversity &amp; The Invisible Web</h2>
        <p style="font-family:var(--serif);font-size:15.2px;line-height:1.7;color:#273244">Guided by <strong>Dr. Raghu</strong> (scientist) and <strong>Maniram Chacha</strong> (local elder), students observe plants and animals using <strong>sight, sound, and smell</strong> without plucking or disturbing anything. <strong>Biodiversity</strong> = the variety of plants, animals, and microorganisms in a region or on Earth. Every organism plays a job in nature's jigsaw web:</p>
        <svg viewBox="0 0 640 198" class="svg-box" style="padding:8px">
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
        </svg>
      </div>

      <div class="block">
        <h2>2️⃣ Section 2.2.1A — 5 Plant Groups (Compare Where Branching Starts!)</h2>
        <svg viewBox="0 0 660 186" class="svg-box" style="padding:8px">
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
        </svg>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Plant Group</th><th>Height</th><th>Stem</th><th>Branching</th><th>Examples</th></tr></thead>
            <tbody>
              <tr><td><strong>Herbs</strong></td><td>Short</td><td>Soft, green, tender</td><td>Few or none</td><td>Tomato, Mint, Tulsi, Coriander, Wheat, Grass</td></tr>
              <tr><td><strong>Shrubs</strong></td><td>Medium</td><td>Hard, woody, thin</td><td>Near the ground</td><td>Rose, Hibiscus (<em>Gudhal</em>), Jasmine, Lemon</td></tr>
              <tr><td><strong>Trees</strong></td><td>Tall</td><td>Thick, hard trunk</td><td>High up</td><td>Neem, Mango, Banyan, Peepal, Deodar</td></tr>
              <tr><td><strong>Climbers</strong></td><td>Variable</td><td>Weak, needs support</td><td>Climbs upward</td><td>Pea, Money plant, Grapevine</td></tr>
              <tr><td><strong>Creepers</strong></td><td>Flat</td><td>Weak, spreads flat</td><td>Along ground</td><td>Pumpkin, Watermelon</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="block">
        <h2>🌱 Section 2.2.1B — The Golden Rule Visual Decoder (Dicot vs Monocot)</h2>
        <div class="grid-2">
          <div class="card white" style="border-color:#86efac">
            <h3 style="color:#166534">DICOT (2 Cotyledons)</h3>
            <svg viewBox="0 0 300 120" class="svg-box">
              <path d="M 52 16 Q 20 50 52 86 Q 84 50 52 16 Z" fill="#dcfce7" stroke="#15803d" stroke-width="2"/><line x1="52" y1="20" x2="52" y2="96" stroke="#15803d" stroke-width="1.8"/><path d="M 52 42 L 36 34 M 52 56 L 32 46 M 52 70 L 38 62 M 52 42 L 68 34 M 52 56 L 72 46 M 52 70 L 66 62" stroke="#15803d" stroke-width="1.2"/><text x="52" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">Reticulate (net)</text>
              <line x1="150" y1="26" x2="150" y2="88" stroke="#92400e" stroke-width="5"/><path d="M 150 42 L 130 54 M 150 48 L 170 60 M 150 62 L 134 74 M 150 66 L 166 78" stroke="#92400e" stroke-width="2"/><text x="150" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">1 Main Taproot</text>
              <ellipse cx="234" cy="54" rx="14" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><ellipse cx="258" cy="54" rx="14" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><text x="246" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#92400e">2 Halves (Chana)</text>
            </svg>
            <p style="margin-top:8px">Chickpea, Kidney bean, Hibiscus, Mustard, <strong>Radish</strong> (swollen taproot).</p>
          </div>
          <div class="card white" style="border-color:#93c5fd">
            <h3 style="color:#1e40af">MONOCOT (1 Cotyledon)</h3>
            <svg viewBox="0 0 300 120" class="svg-box">
              <path d="M 52 14 Q 34 52 52 92 Q 70 52 52 14 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><line x1="46" y1="26" x2="46" y2="82" stroke="#1d4ed8" stroke-width="1.2"/><line x1="52" y1="16" x2="52" y2="92" stroke="#1d4ed8" stroke-width="1.5"/><line x1="58" y1="26" x2="58" y2="82" stroke="#1d4ed8" stroke-width="1.2"/><text x="52" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e40af">Parallel Veins</text>
              <path d="M 150 30 Q 124 56 120 88 M 150 30 Q 136 60 136 88 M 150 30 L 150 90 M 150 30 Q 164 60 164 88 M 150 30 Q 176 56 180 88" fill="none" stroke="#92400e" stroke-width="2.2"/><text x="150" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#78350f">Fibrous Cluster</text>
              <ellipse cx="246" cy="54" rx="20" ry="24" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/><text x="246" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">1</text><text x="246" y="112" text-anchor="middle" font-size="9.2" font-weight="800" fill="#854d0e">1 Piece (Maize)</text>
            </svg>
            <p style="margin-top:8px">Grass, Wheat, Maize, Rice, Lemongrass, Onion, <strong>Banana</strong> (broad leaf, parallel veins!).</p>
          </div>
        </div>
      </div>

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
        <h2>3️⃣ Section 2.3 — Habitats, Adaptations &amp; Nature Engineering</h2>
        <svg viewBox="0 0 660 156" class="svg-box" style="padding:8px">
          <rect x="10" y="10" width="204" height="136" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
          <text x="112" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Desert: Cactus</text>
          <rect x="98" y="42" width="28" height="68" rx="14" fill="#16a34a" stroke="#14532d"/><path d="M 98 66 L 78 66 Q 72 66 72 58 L 72 48" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/><path d="M 126 76 L 144 76 Q 150 76 150 68 L 150 56" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/>
          <text x="112" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Spines = leaves (save water)</text><text x="112" y="139" text-anchor="middle" font-size="8.6" fill="#92400e">Stem stores water + makes food</text>
          <rect x="228" y="10" width="204" height="136" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
          <text x="330" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">Mountain: Deodar</text>
          <rect x="325" y="92" width="10" height="22" fill="#78350f"/><polygon points="330,38 292,94 368,94" fill="#15803d"/>
          <text x="330" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Cone shape sheds snow</text><text x="330" y="139" text-anchor="middle" font-size="8.6" fill="#1e40af">Sloping branches never snap</text>
          <rect x="446" y="10" width="204" height="136" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.6"/>
          <text x="548" y="29" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Water: Fish</text>
          <ellipse cx="546" cy="72" rx="42" ry="18" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/><polygon points="586,72 608,54 608,90" fill="#0284c7"/><circle cx="518" cy="68" r="3" fill="#0f172a"/>
          <text x="548" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">Streamlined cuts water drag</text><text x="548" y="139" text-anchor="middle" font-size="8.6" fill="#047857">Fins steer · Gills take O₂</text>
        </svg>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Habitat</th><th>Constraint</th><th>Plant Adaptation</th><th>Animal Adaptation</th></tr></thead>
            <tbody>
              <tr><td><strong>Desert</strong></td><td>Heat, scarce rain, sand</td><td>Cactus: spines + water-storing green stem</td><td>Camel: padded hooves, fat hump, minimal sweat</td></tr>
              <tr><td><strong>Mountains</strong></td><td>Snow, wind, steep rock</td><td>Deodar: cone shape · Rhododendron: shorter</td><td>Mountain goat / Yak: thick fur, sturdy hooves</td></tr>
              <tr><td><strong>Aquatic</strong></td><td>Currents, drag, O₂</td><td>Lotus waxy float; Hydrilla thin ribbons</td><td>Fish: streamlined, fins, gills · Dolphin: blowhole</td></tr>
              <tr><td><strong>Amphibious</strong></td><td>Land + water</td><td>—</td><td>Frog: webbed feet, strong hind legs, moist skin</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout amber">
          <div class="callout-title">Sacred Groves &amp; Conservation Pioneers</div>
          <p><strong>Sacred Groves:</strong> community-protected forest patches (no cutting/harming). <strong>Janaki Ammal</strong> (1897–1984, Save Silent Valley botanist) · <strong>Salim Ali</strong> (1896–1987, “Birdman of India”, Keoladeo National Park) · <strong>Project Tiger</strong> &amp; <strong>Cheetah Reintroduction</strong>.</p>
        </div>
      </div>

      <div class="block">
        <h2>🧪 All 10 Activities Tracker</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Act.</th><th>Title</th><th>What You Do</th><th>Done</th></tr></thead>
            <tbody id="actBody">${ACTIVITIES.map(([n, t, d]) => `<tr><td><strong>${n}</strong></td><td>${t}</td><td>${d}</td><td><input type="checkbox" data-act="${n}" ${actState[n] ? 'checked' : ''}/></td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>

      <div class="block">
        <h2>❌ Common Mistakes &amp; 📖 All 20 Key Terms</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>❌ Common Mistake</th><th>✅ Correct Rule</th></tr></thead>
            <tbody>
              <tr><td>“All monocots are grasses”</td><td>Includes wheat, maize, rice, <strong>banana, onion</strong></td></tr>
              <tr><td>“Parallel venation = long thin leaf”</td><td>Only the <strong>vein pattern</strong> matters (banana is broad!)</td></tr>
              <tr><td>“Creepers = Climbers”</td><td>Climbers go UP (support); creepers spread FLAT</td></tr>
              <tr><td>“Cactus has no leaves”</td><td>Spines ARE modified leaves; green stem makes food</td></tr>
              <tr><td>“Adaptations are choices”</td><td>Evolve over generations via better survival</td></tr>
              <tr><td>“Habitat = just the place”</td><td>Provides food, water, air, shelter, <strong>and</strong> space</td></tr>
            </tbody>
          </table>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Term</th><th>Simple Meaning</th></tr></thead>
            <tbody>${TERMS.map(([t, m]) => `<tr><td><strong>${t}</strong></td><td>${m}</td></tr>`).join('')}</tbody>
          </table>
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
  document.getElementById('actBody').addEventListener('change', (e) => {
    if (e.target.dataset.act) {
      actState[e.target.dataset.act] = e.target.checked;
      localStorage.setItem('div6_acts_v2', JSON.stringify(actState));
    }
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

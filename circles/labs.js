// 3 Live Interactive Circle SVG Labs (Chords, Central/Inscribed Angles, Cyclic Quad)

export function renderChordLab(d = 6) {
  const R = 10;
  const cx = 140, cy = 140, pxR = 106;
  const halfL = Math.sqrt(Math.max(0, R * R - d * d));
  const L = 2 * halfL;
  const dy = (d / R) * pxR;
  const dx = (halfL / R) * pxR;
  const y = cy + dy;
  const x1 = cx - dx, x2 = cx + dx;

  // Quarter-ellipse curve points for L(d)
  const pts = Array.from({ length: 41 }, (_, i) => {
    const dv = (i / 40) * 10;
    const lv = 2 * Math.sqrt(Math.max(0, 100 - dv * dv));
    const px = 36 + (dv / 10) * 188;
    const py = 128 - (lv / 20) * 104;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');
  const dotX = 36 + (d / 10) * 188;
  const dotY = 128 - (L / 20) * 104;

  return `
    <div class="lab-card" id="chordLab">
      <div class="lab-head">
        <div>
          <span class="lab-tag">Live Lab 1 · Thms 9.3–9.6</span>
          <div class="lab-title" style="margin-top:4px">Chord Length vs Distance from Centre (r = 10 cm)</div>
        </div>
        <div class="chip-row">
          <button type="button" class="chip" data-cd="0">Diameter (d=0)</button>
          <button type="button" class="chip" data-cd="6">6-8-10 Triple</button>
          <button type="button" class="chip" data-cd="8">8-6-10 Triple</button>
        </div>
      </div>
      <div class="lab-grid">
        <svg viewBox="0 0 280 280" class="svg-box">
          <circle cx="${cx}" cy="${cy}" r="${pxR}" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>
          <!-- Right triangle O-M-B -->
          <polygon points="${cx},${cy} ${cx},${y} ${x2},${y}" fill="#dbeafe" opacity="0.6"/>
          <!-- Radius OB & OA -->
          <line x1="${cx}" y1="${cy}" x2="${x1}" y2="${y}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
          <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y}" stroke="#dc2626" stroke-width="2.2"/>
          <!-- Perpendicular OM -->
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${y}" stroke="#059669" stroke-width="2.4"/>
          ${d > 0.5 ? `<rect x="${cx}" y="${y - 10}" width="10" height="10" fill="none" stroke="#059669" stroke-width="1.5"/>` : ''}
          <!-- Chord AB -->
          <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round"/>
          <!-- Points -->
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#1d4ed8"/><text x="${cx}" y="${cy - 10}" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">O</text>
          <circle cx="${x1}" cy="${y}" r="4" fill="#0f172a"/><text x="${x1 - 10}" y="${y + 4}" font-size="10" font-weight="800">A</text>
          <circle cx="${x2}" cy="${y}" r="4" fill="#0f172a"/><text x="${x2 + 6}" y="${y + 4}" font-size="10" font-weight="800">B</text>
          <circle cx="${cx}" cy="${y}" r="3.5" fill="#059669"/><text x="${cx}" y="${y + 16}" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">M</text>
          <text x="${(cx + x2) / 2 + 12}" y="${(cy + y) / 2 - 4}" font-size="10" font-weight="800" fill="#dc2626">r = 10</text>
        </svg>
        <div class="lab-controls">
          <label>Perpendicular distance d = <strong style="color:#059669">${d.toFixed(1)} cm</strong>
            <input type="range" min="0" max="10" step="0.1" value="${d}" id="chordSlider"/>
          </label>
          <div class="stat-row">
            <div class="stat"><strong>${d.toFixed(1)}</strong><span>d (OM)</span></div>
            <div class="stat"><strong>${halfL.toFixed(2)}</strong><span>half (MB)</span></div>
            <div class="stat"><strong>${L.toFixed(2)}</strong><span>chord L</span></div>
          </div>
          <svg viewBox="0 0 245 148" class="svg-box">
            <line x1="36" y1="18" x2="36" y2="128" stroke="#94a3b8" stroke-width="1.2"/>
            <line x1="36" y1="128" x2="228" y2="128" stroke="#94a3b8" stroke-width="1.2"/>
            <polyline points="${pts}" fill="none" stroke="#4338ca" stroke-width="2.5"/>
            <circle cx="${dotX}" cy="${dotY}" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>
            <text x="132" y="143" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Distance d (0 → 10 cm)</text>
            <text x="14" y="28" font-size="8.5" font-weight="700" fill="#4338ca">20</text>
            <text x="16" y="128" font-size="8.5" font-weight="700" fill="#64748b">0</text>
            <text x="134" y="16" text-anchor="middle" font-size="8.5" font-weight="800" fill="#4338ca">L(d) = 2√(100 − d²) quarter-ellipse</text>
          </svg>
        </div>
      </div>
    </div>`;
}

export function renderAngleLab(posDeg = -90, arcSpanDeg = 120) {
  const cx = 140, cy = 140, r = 104;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const pDeg = 90 - arcSpanDeg / 2;
  const qDeg = 90 + arcSpanDeg / 2;
  const P = { x: cx + r * Math.cos(toRad(pDeg)), y: cy + r * Math.sin(toRad(pDeg)) };
  const Q = { x: cx + r * Math.cos(toRad(qDeg)), y: cy + r * Math.sin(toRad(qDeg)) };
  const A = { x: cx + r * Math.cos(toRad(posDeg)), y: cy + r * Math.sin(toRad(posDeg)) };

  // Determine whether A sits on minor arc (bottom, between pDeg and qDeg) or major arc
  const normA = ((posDeg % 360) + 360) % 360;
  const onMinor = normA > pDeg && normA < qDeg;
  const centralUsed = onMinor ? 360 - arcSpanDeg : arcSpanDeg;
  const inscribed = centralUsed / 2;

  return `
    <div class="lab-card" id="angleLab">
      <div class="lab-head">
        <div>
          <span class="lab-tag">Live Lab 2 · Thms 9.7–9.8</span>
          <div class="lab-title" style="margin-top:4px">Central Angle = 2 × Inscribed Angle (Major vs Minor Arc!)</div>
        </div>
        <div class="chip-row">
          <button type="button" class="chip" data-span="180" data-pos="-90">Semicircle (90°!)</button>
          <button type="button" class="chip" data-span="110" data-pos="-75">Major Arc</button>
          <button type="button" class="chip" data-span="120" data-pos="90">Minor Arc (Reflex!)</button>
        </div>
      </div>
      <div class="lab-grid">
        <svg viewBox="0 0 280 280" class="svg-box">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>
          <!-- Inscribed angle PAQ -->
          <polygon points="${P.x},${P.y} ${A.x},${A.y} ${Q.x},${Q.y}" fill="#dbeafe" fill-opacity="0.35" stroke="#4338ca" stroke-width="2.2"/>
          <!-- Central angle POQ -->
          <line x1="${cx}" y1="${cy}" x2="${P.x}" y2="${P.y}" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="${cx}" y1="${cy}" x2="${Q.x}" y2="${Q.y}" stroke="#dc2626" stroke-width="2.4"/>
          <!-- Chord PQ -->
          <line x1="${P.x}" y1="${P.y}" x2="${Q.x}" y2="${Q.y}" stroke="#0f172a" stroke-width="2" stroke-dasharray="4,3"/>
          <!-- Points -->
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#dc2626"/><text x="${cx}" y="${cy - 10}" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">O</text>
          <circle cx="${P.x}" cy="${P.y}" r="4.5" fill="#0f172a"/><text x="${P.x + 8}" y="${P.y + 12}" font-size="10.5" font-weight="800">P</text>
          <circle cx="${Q.x}" cy="${Q.y}" r="4.5" fill="#0f172a"/><text x="${Q.x - 16}" y="${Q.y + 12}" font-size="10.5" font-weight="800">Q</text>
          <circle cx="${A.x}" cy="${A.y}" r="6" fill="#4338ca" stroke="#fff" stroke-width="1.5"/><text x="${A.x}" y="${A.y + (A.y < cy ? -10 : 18)}" text-anchor="middle" font-size="11" font-weight="900" fill="#4338ca">A</text>
        </svg>
        <div class="lab-controls">
          <label>Central Arc Span: <strong style="color:#dc2626">${arcSpanDeg}°</strong>
            <input type="range" min="50" max="180" step="2" value="${arcSpanDeg}" id="spanSlider"/>
          </label>
          <label>Move vertex A around circle: <strong style="color:#4338ca">${onMinor ? 'MINOR arc (reflex!)' : 'MAJOR arc'}</strong>
            <input type="range" min="-180" max="180" step="2" value="${posDeg}" id="posSlider"/>
          </label>
          <div class="stat-row">
            <div class="stat"><strong style="color:#dc2626">${centralUsed}°</strong><span>${onMinor ? 'reflex ∠POQ' : '∠POQ'}</span></div>
            <div class="stat"><strong style="color:#4338ca">${inscribed.toFixed(0)}°</strong><span>∠PAQ</span></div>
            <div class="stat"><strong style="color:#047857">2 : 1</strong><span>locked ratio</span></div>
          </div>
          <div class="callout ${onMinor ? 'amber' : 'green'}" style="margin:2px 0 0;font-size:12px;padding:9px 11px">
            ${onMinor
              ? `<strong>Reflex Alert!</strong> A sits on the minor arc, so it faces the <strong>reflex central angle (${centralUsed}°)</strong> → ∠PAQ = ${inscribed}° (obtuse!).`
              : arcSpanDeg === 180
              ? `<strong>Semicircle Corollary!</strong> Diameter PQ subtends 180° at O → ∠PAQ is ALWAYS <strong>90°</strong>!`
              : `Drag A anywhere on this major arc — ∠PAQ stays locked at <strong>${inscribed}°</strong> (Theorem 9.8: same segment!).`}
          </div>
        </div>
      </div>
    </div>`;
}

export function renderCyclicLab(angleA = 78) {
  const angleC = 180 - angleA;
  const cx = 140, cy = 140, r = 104;
  // Clean visual vertices reacting smoothly to angleA
  const toRad = (deg) => (deg * Math.PI) / 180;
  const spanBD = 2 * angleC; // central angle for arc BCD = 2 * A -> keep neat visual!
  const bDeg = 90 - Math.min(130, Math.max(40, angleA));
  const dDeg = 90 + Math.min(130, Math.max(40, angleA));
  const A = { x: cx + r * Math.cos(toRad(-105)), y: cy + r * Math.sin(toRad(-105)) };
  const B = { x: cx + r * Math.cos(toRad(bDeg)), y: cy + r * Math.sin(toRad(bDeg)) };
  const C = { x: cx + r * Math.cos(toRad(75)), y: cy + r * Math.sin(toRad(75)) };
  const D = { x: cx + r * Math.cos(toRad(dDeg)), y: cy + r * Math.sin(toRad(dDeg)) };

  return `
    <div class="lab-card" id="cyclicLab">
      <div class="lab-head">
        <div>
          <span class="lab-tag">Live Lab 3 · Thms 9.10–9.11</span>
          <div class="lab-title" style="margin-top:4px">Cyclic Quadrilateral: Opposite Angles Always Sum to 180°</div>
        </div>
      </div>
      <div class="lab-grid">
        <svg viewBox="0 0 280 280" class="svg-box">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#1d4ed8" stroke-width="2.2"/>
          <polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}" fill="#eef2ff" fill-opacity="0.7" stroke="#4338ca" stroke-width="2.4"/>
          <circle cx="${A.x}" cy="${A.y}" r="5" fill="#1d4ed8"/><text x="${A.x - 10}" y="${A.y - 8}" font-size="11" font-weight="800" fill="#1d4ed8">A (${angleA}°)</text>
          <circle cx="${B.x}" cy="${B.y}" r="4.5" fill="#0f172a"/><text x="${B.x + 8}" y="${B.y + 4}" font-size="10.5" font-weight="800">B</text>
          <circle cx="${C.x}" cy="${C.y}" r="5" fill="#dc2626"/><text x="${C.x + 8}" y="${C.y + 14}" font-size="11" font-weight="800" fill="#dc2626">C (${angleC}°)</text>
          <circle cx="${D.x}" cy="${D.y}" r="4.5" fill="#0f172a"/><text x="${D.x - 16}" y="${D.y + 4}" font-size="10.5" font-weight="800">D</text>
          <text x="140" y="268" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">∠A + ∠C = ${angleA}° + ${angleC}° = 180°</text>
        </svg>
        <div class="lab-controls">
          <label>Adjust ∠A: <strong style="color:#1d4ed8">${angleA}°</strong>
            <input type="range" min="35" max="145" step="1" value="${angleA}" id="cyclicSlider"/>
          </label>
          <div class="stat-row">
            <div class="stat"><strong>${angleA}°</strong><span>∠A</span></div>
            <div class="stat"><strong style="color:#dc2626">${angleC}°</strong><span>∠C = 180°−A</span></div>
            <div class="stat"><strong style="color:#047857">180°</strong><span>sum locked</span></div>
          </div>
          <div class="callout indigo" style="margin:2px 0 0;font-size:12px;padding:9px 11px">
            <strong>Exterior-Angle Shortcut:</strong> Extend side DC past C → the exterior angle outside C equals <strong>${angleA}°</strong> (exact match to interior opposite ∠A!).<br/>
            <span style="opacity:0.8">Try ∠A = 90° → parallelogram inside a circle becomes a <strong>rectangle</strong>!</span>
          </div>
        </div>
      </div>
    </div>`;
}

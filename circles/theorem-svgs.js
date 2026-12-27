// Crisp, textbook-grade inline SVG diagrams for ALL 11 NCERT Theorems (9.1–9.11)

export function renderTheoremSVG(id) {
  const wrap = (svg, cap) => `
    <div style="margin:8px 0 6px;background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:10px;text-align:center">
      <svg viewBox="0 0 260 156" style="width:100%;max-width:300px;height:auto;display:block;margin:0 auto">${svg}</svg>
      <div style="font-size:10.5px;color:var(--muted);margin-top:4px;font-weight:600">${cap}</div>
    </div>`;

  switch (id) {
    case '9.1':
    case '9.2':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2"/>
         <polygon points="130,78 78,44 102,23" fill="#dbeafe" fill-opacity="0.65" stroke="#1e40af" stroke-width="1.6"/>
         <polygon points="130,78 182,44 158,23" fill="#dcfce7" fill-opacity="0.65" stroke="#047857" stroke-width="1.6"/>
         <line x1="78" y1="44" x2="102" y2="23" stroke="#dc2626" stroke-width="3"/>
         <line x1="182" y1="44" x2="158" y2="23" stroke="#dc2626" stroke-width="3"/>
         <circle cx="130" cy="78" r="3.5" fill="#0f172a"/><text x="130" y="93" text-anchor="middle" font-size="10" font-weight="800">O</text>
         <text x="66" y="47" font-size="9.5" font-weight="800">A</text><text x="98" y="18" font-size="9.5" font-weight="800">B</text>
         <text x="155" y="18" font-size="9.5" font-weight="800">C</text><text x="187" y="47" font-size="9.5" font-weight="800">D</text>
         <text x="108" y="64" font-size="9" font-weight="800" fill="#1e40af">θ</text><text x="147" y="64" font-size="9" font-weight="800" fill="#047857">θ</text>`,
        id === '9.1' ? 'AB = CD (red) ⇒ ∠AOB = ∠COD (SSS)' : '∠AOB = ∠COD ⇒ AB = CD (SAS)'
      );
    case '9.3':
    case '9.4':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2"/>
         <polygon points="130,78 78,112 182,112" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>
         <line x1="78" y1="112" x2="182" y2="112" stroke="#0f172a" stroke-width="3"/>
         <line x1="130" y1="78" x2="130" y2="112" stroke="#059669" stroke-width="2.4"/>
         <rect x="130" y="102" width="10" height="10" fill="none" stroke="#059669" stroke-width="1.5"/>
         <line x1="101" y1="107" x2="101" y2="117" stroke="#dc2626" stroke-width="2"/>
         <line x1="159" y1="107" x2="159" y2="117" stroke="#dc2626" stroke-width="2"/>
         <circle cx="130" cy="78" r="3.5" fill="#0f172a"/><text x="130" y="70" text-anchor="middle" font-size="10" font-weight="800">O</text>
         <text x="66" y="116" font-size="9.5" font-weight="800">A</text><text x="187" y="116" font-size="9.5" font-weight="800">B</text>
         <text x="130" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">M</text>`,
        id === '9.3' ? 'OM ⊥ AB ⇒ AM = BM (RHS)' : 'AM = BM ⇒ OM ⊥ AB (SSS + Linear Pair)'
      );
    case '9.5':
    case '9.6':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2"/>
         <line x1="80" y1="112" x2="180" y2="112" stroke="#0f172a" stroke-width="3"/>
         <line x1="80" y1="44" x2="180" y2="44" stroke="#0f172a" stroke-width="3"/>
         <line x1="130" y1="78" x2="130" y2="112" stroke="#059669" stroke-width="2.2"/>
         <line x1="130" y1="78" x2="130" y2="44" stroke="#059669" stroke-width="2.2"/>
         <line x1="130" y1="78" x2="80" y2="112" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
         <line x1="130" y1="78" x2="80" y2="44" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
         <rect x="130" y="103" width="9" height="9" fill="none" stroke="#059669" stroke-width="1.4"/>
         <rect x="130" y="44" width="9" height="9" fill="none" stroke="#059669" stroke-width="1.4"/>
         <circle cx="130" cy="78" r="3.5" fill="#0f172a"/><text x="118" y="81" font-size="9.5" font-weight="800">O</text>
         <text x="68" y="116" font-size="9" font-weight="800">A</text><text x="184" y="116" font-size="9" font-weight="800">B</text>
         <text x="68" y="48" font-size="9" font-weight="800">C</text><text x="184" y="48" font-size="9" font-weight="800">D</text>
         <text x="136" y="100" font-size="8.5" font-weight="800" fill="#047857">L</text><text x="136" y="61" font-size="8.5" font-weight="800" fill="#047857">M</text>`,
        id === '9.5' ? 'AB = CD ⇒ OL = OM (equidistant!)' : 'OL = OM ⇒ AB = CD'
      );
    case '9.7':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2"/>
         <polygon points="80,114 130,16 180,114" fill="#eef2ff" fill-opacity="0.55" stroke="#6d28d9" stroke-width="2"/>
         <line x1="130" y1="78" x2="80" y2="114" stroke="#dc2626" stroke-width="2.2"/>
         <line x1="130" y1="78" x2="180" y2="114" stroke="#dc2626" stroke-width="2.2"/>
         <line x1="130" y1="16" x2="130" y2="132" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,3"/>
         <circle cx="130" cy="78" r="3.5" fill="#dc2626"/><text x="138" y="76" font-size="9.5" font-weight="800" fill="#dc2626">O</text>
         <text x="130" y="12" text-anchor="middle" font-size="9.5" font-weight="800" fill="#6d28d9">A (θ)</text>
         <text x="130" y="102" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626">2θ</text>
         <text x="68" y="122" font-size="9.5" font-weight="800">P</text><text x="184" y="122" font-size="9.5" font-weight="800">Q</text>`,
        'Central ∠POQ = 2 × inscribed ∠PAQ (same arc PQ)'
      );
    case '9.8':
    case '9.9':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2" ${id === '9.9' ? 'stroke-dasharray="5,3"' : ''}/>
         <polygon points="82,116 102,22 178,116" fill="#eff6ff" fill-opacity="0.45" stroke="#1d4ed8" stroke-width="1.8"/>
         <polygon points="82,116 158,22 178,116" fill="#ecfdf5" fill-opacity="0.45" stroke="#047857" stroke-width="1.8"/>
         <line x1="82" y1="116" x2="178" y2="116" stroke="#0f172a" stroke-width="3"/>
         <text x="98" y="16" font-size="9.5" font-weight="800" fill="#1d4ed8">C (θ)</text>
         <text x="150" y="16" font-size="9.5" font-weight="800" fill="#047857">D (θ)</text>
         <text x="69" y="122" font-size="9.5" font-weight="800">A</text><text x="182" y="122" font-size="9.5" font-weight="800">B</text>`,
        id === '9.8' ? 'Same chord AB, same side ⇒ ∠ACB = ∠ADB' : 'Equal same-side angles ⇒ A, B, C, D concyclic!'
      );
    case '9.10':
    case '9.11':
      return wrap(
        `<circle cx="130" cy="78" r="62" fill="#fff" stroke="#1e40af" stroke-width="2" ${id === '9.11' ? 'stroke-dasharray="5,3"' : ''}/>
         <polygon points="94,26 178,42 162,126 74,102" fill="#eef2ff" fill-opacity="0.65" stroke="#4338ca" stroke-width="2.2"/>
         <circle cx="94" cy="26" r="4" fill="#1e40af"/><text x="80" y="23" font-size="9.5" font-weight="800" fill="#1e40af">A (α)</text>
         <circle cx="178" cy="42" r="3.5" fill="#0f172a"/><text x="184" y="45" font-size="9.5" font-weight="800">B</text>
         <circle cx="162" cy="126" r="4" fill="#dc2626"/><text x="167" y="138" font-size="9.5" font-weight="800" fill="#dc2626">C (180°−α)</text>
         <circle cx="74" cy="102" r="3.5" fill="#0f172a"/><text x="60" y="106" font-size="9.5" font-weight="800">D</text>`,
        id === '9.10' ? 'Opposite cyclic angles always sum to 180°' : 'Opposite sum = 180° ⇒ ABCD is cyclic!'
      );
    default:
      return '';
  }
}

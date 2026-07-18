export function CoolingLoop() {
  return (
    <div
      role="img"
      aria-label="Schematic of the two water boundaries around a data center: a direct onsite cooling loop between the data center and its cooling towers, consuming 17.4 billion gallons a year, and an indirect loop where a power plant generating the facility's electricity consumes 211.3 billion gallons a year for its own cooling. Together they sum to a 228.8 billion gallon total operational footprint."
      className="w-full"
    >
      <svg viewBox="0 0 760 320" className="w-full h-auto" aria-hidden="true">
        <defs>
          <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#22d3ee" />
          </marker>
          <marker id="arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#fb923c" />
          </marker>
        </defs>

        {/* Direct onsite loop */}
        <g>
          <rect x="40" y="110" width="150" height="90" rx="10" fill="#0b1220" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="115" y="145" textAnchor="middle" fill="#e2e8f0" fontSize="14" fontWeight="700">Data Center</text>
          <text x="115" y="165" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">17.4B gal/yr</text>
          <text x="115" y="180" textAnchor="middle" fill="#64748b" fontSize="9" letterSpacing="0.5">DIRECT ONSITE</text>

          <rect x="240" y="60" width="140" height="80" rx="10" fill="#0b1220" stroke="#22d3ee" strokeWidth="1.5" />
          <text x="310" y="95" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Cooling Towers</text>
          <text x="310" y="113" textAnchor="middle" fill="#64748b" fontSize="9">evaporation loss</text>

          <path d="M190,140 H240" stroke="#22d3ee" strokeWidth="2" className="flow-line" markerEnd="url(#arrow-cyan)" fill="none" />
          <path d="M310,140 V110" stroke="#22d3ee" strokeWidth="2" className="flow-line" markerEnd="url(#arrow-cyan)" fill="none" />
          <path d="M190,175 H310 V140" stroke="#22d3ee" strokeOpacity="0.4" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
        </g>

        {/* Indirect / power generation loop */}
        <g>
          <rect x="440" y="60" width="150" height="80" rx="10" fill="#0b1220" stroke="#fb923c" strokeWidth="1.5" />
          <text x="515" y="95" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Power Plant</text>
          <text x="515" y="113" textAnchor="middle" fill="#64748b" fontSize="9">generates the grid electricity</text>

          <rect x="620" y="110" width="120" height="90" rx="10" fill="#0b1220" stroke="#fb923c" strokeWidth="1.5" />
          <text x="680" y="145" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">Cooling Water</text>
          <text x="680" y="163" textAnchor="middle" fill="#fdba74" fontSize="11" fontFamily="monospace">211.3B gal/yr</text>
          <text x="680" y="180" textAnchor="middle" fill="#64748b" fontSize="9" letterSpacing="0.5">INDIRECT</text>

          <path d="M590,100 H620 V140" stroke="#fb923c" strokeWidth="2" className="flow-line" markerEnd="url(#arrow-orange)" fill="none" />
          <path d="M440,100 H380" stroke="#fb923c" strokeWidth="2" className="flow-line" markerEnd="url(#arrow-orange)" fill="none" />
          <text x="410" y="90" textAnchor="middle" fill="#94a3b8" fontSize="9">electricity →</text>
        </g>

        {/* Total footprint readout */}
        <g>
          <rect x="240" y="230" width="300" height="66" rx="10" fill="#0b1220" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="390" y="256" textAnchor="middle" fill="#94a3b8" fontSize="10" letterSpacing="1">DIRECT + INDIRECT = TOTAL FOOTPRINT</text>
          <text x="390" y="280" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="800" fontFamily="monospace">228.8B gal/yr</text>
        </g>
      </svg>
    </div>
  );
}

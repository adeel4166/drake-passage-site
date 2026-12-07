const bag = (x: number, y: number, key: string) => (
  <g key={key}>
    <rect x={x} y={y} width="62" height="30" rx="9" fill="#fff" stroke="var(--line)" strokeWidth="2" />
    <rect x={x + 20} y={y + 9} width="22" height="12" rx="2" fill="var(--teal)" />
  </g>
);

const marker = (n: number, x: number, y: number) => (
  <g key={n}>
    <circle cx={x} cy={y} r="25" fill="var(--teal-bright)" stroke="#fff" strokeWidth="4" />
    <text x={x} y={y + 10} textAnchor="middle" fontSize="30" fontWeight="700" fill="var(--ink)">{n}</text>
  </g>
);

/** Drawing of a container being loaded. Marker numbers match LOADING_CHECKS. */
export function LoadingIllustration() {
  const stack = [0, 1, 2, 3, 4].flatMap((row) => [0, 1, 2, 3].map((col) => bag(466 + col * 66, 270 - row * 34, `s${row}${col}`)));
  const pallet = [0, 1, 2].flatMap((row) => [0, 1].map((col) => bag(206 + col * 66, 270 - row * 34, `p${row}${col}`)));
  return (
    <svg viewBox="0 0 800 400" role="img" aria-label="Illustration of a forklift loading bags into a shipping container, with five numbered checks" className="h-auto w-full rounded-tile bg-leaf">
      <rect y="336" width="800" height="64" fill="var(--line)" />
      {/* container, side cut away */}
      <rect x="392" y="72" width="372" height="248" fill="var(--teal)" />
      <rect x="404" y="90" width="342" height="214" fill="var(--header)" />
      <rect x="404" y="304" width="342" height="8" fill="#b98a4e" />
      {[410, 740].map((x) => <rect key={x} x={x} y="320" width="18" height="16" fill="var(--navy)" />)}
      {stack}
      {/* open door */}
      <path d="M392 72 L352 50 V298 L392 320 Z" fill="var(--teal-hover)" />
      <path d="M372 61 V309" stroke="var(--salt)" strokeWidth="5" />
      {/* pallet of bags on the forks */}
      <rect x="200" y="304" width="140" height="10" fill="#b98a4e" />
      {pallet}
      <rect x="176" y="316" width="160" height="6" fill="var(--ink)" />
      {/* forklift */}
      <rect x="172" y="130" width="10" height="194" fill="var(--ink)" />
      <path d="M70 226 V150 H150 L164 250" fill="none" stroke="var(--navy)" strokeWidth="9" strokeLinejoin="round" />
      <path d="M40 240 H120 L132 262 H170 V318 H40 Z" fill="var(--teal-bright)" />
      <circle cx="98" cy="184" r="14" fill="#8a5a3b" />
      <path d="M82 180 a16 16 0 0 1 32 0 Z" fill="#fff" stroke="var(--navy)" strokeWidth="2" />
      <path d="M82 240 V210 Q98 194 114 210 V240 Z" fill="var(--teal)" />
      <path d="M108 216 L138 226" stroke="var(--teal)" strokeWidth="9" strokeLinecap="round" />
      {[70, 146].map((x) => <g key={x}><circle cx={x} cy="316" r="21" fill="var(--ink)" /><circle cx={x} cy="316" r="8" fill="var(--line)" /></g>)}
      {marker(1, 236, 178)}
      {marker(3, 304, 178)}
      {marker(2, 598, 216)}
      {marker(4, 598, 112)}
      {marker(5, 372, 178)}
    </svg>
  );
}

/* Deep velvet red garden rose with cupped layered petals & specular rim */
function RedGardenRose({ cx, cy, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* Outer lush cupped guard petals */}
      <path d="M0 -22 C13 -24 22 -14 19 -2 C12 2 4 0 0 -6 Z" fill="#490a18" />
      <path d="M0 -22 C-13 -24 -22 -14 -19 -2 C-12 2 -4 0 0 -6 Z" fill="#560d1d" />
      <path d="M19 -2 C26 7 20 20 6 20 C1 13 3 4 10 -2 Z" fill="#3f0814" />
      <path d="M-19 -2 C-26 7 -20 20 -6 20 C-1 13 -3 4 -10 -2 Z" fill="#4f0c1a" />
      <path d="M-12 18 C-2 26 10 25 16 14 C8 8 -4 8 -12 18 Z" fill="#420915" />

      {/* Mid velvet crimson petals with light catches */}
      <ellipse cx="-10" cy="-7" rx="10.5" ry="7.8" transform="rotate(-24 -10 -7)" fill="#7d162c" />
      <ellipse cx="10" cy="-7" rx="10.5" ry="7.8" transform="rotate(24 10 -7)" fill="#8c1a33" />
      <ellipse cx="-11" cy="6" rx="9.8" ry="7.6" transform="rotate(-55 -11 6)" fill="#6f1226" />
      <ellipse cx="11" cy="6" rx="9.8" ry="7.6" transform="rotate(55 11 6)" fill="#851830" />
      <ellipse cx="0" cy="12" rx="10" ry="7" fill="#771429" />

      {/* Inner bright velvet rose whorl */}
      <ellipse cx="0" cy="-6" rx="8" ry="6.2" fill="#a82640" />
      <ellipse cx="-6.5" cy="1" rx="7.2" ry="6" transform="rotate(-25 -6.5 1)" fill="#9c213b" />
      <ellipse cx="6.5" cy="1" rx="7.2" ry="6" transform="rotate(25 6.5 1)" fill="#b32d48" />
      <ellipse cx="0" cy="6" rx="7.5" ry="5.5" fill="#9a2039" />

      {/* Delicate curled highlight rims & spiral core */}
      <path
        d="M-8 -5 C-4 -11 6 -11 9 -4"
        stroke="#e07b8d"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M-9 2 C-10 8 -2 12 6 8"
        stroke="#d5677b"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.48"
      />
      <circle cx="0" cy="0" r="5.5" fill="#631022" />
      <path
        d="M-3.5 0 C-3.2 -3.8 2.8 -4.4 4 -0.6 C4.8 2.4 1.2 4.6 -1.8 3.2 C-3 2.5 -2.8 0.4 -1 -0.2 C0.4 -0.6 1.5 0.4 1.1 1.5"
        stroke="#dc6b80"
        strokeWidth="1.25"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="0.2" cy="0.6" r="1.4" fill="#e8c882" opacity="0.88" />
    </g>
  );
}

/* Soft blush pink layered peony / ranunculus bloom */
function BlushBloom({ cx, cy, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="-9" cy="-6" rx="9" ry="7.2" transform="rotate(-22 -9 -6)" fill="#c97485" />
      <ellipse cx="9" cy="-6" rx="9" ry="7.2" transform="rotate(22 9 -6)" fill="#cf7d8d" />
      <ellipse cx="-10" cy="5" rx="8.8" ry="6.8" transform="rotate(-55 -10 5)" fill="#be6678" />
      <ellipse cx="10" cy="5" rx="8.8" ry="6.8" transform="rotate(55 10 5)" fill="#c97485" />
      <ellipse cx="0" cy="10" rx="8.5" ry="6.5" fill="#b96073" />
      <ellipse cx="0" cy="-8" rx="8.5" ry="6.2" fill="#de94a2" />

      {/* Soft ruffled mid & inner petals */}
      <ellipse cx="-5.5" cy="-1.5" rx="6.8" ry="5.6" fill="#eab3bd" />
      <ellipse cx="5.5" cy="-1.5" rx="6.8" ry="5.6" fill="#f0c1c9" />
      <ellipse cx="0" cy="4.5" rx="6.8" ry="5.2" fill="#e6a6b2" />
      <circle cx="0" cy="-0.5" r="5" fill="#f9dce1" />
      <path
        d="M-3.2 -0.5 C-3 -3.5 3 -3.8 3.5 -0.2 C3.8 2.2 0.2 3.8 -2 2"
        stroke="#c97485"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        opacity="0.72"
      />
      <circle cx="0" cy="0" r="1.8" fill="#e3bd72" />
    </g>
  );
}

/* Delicate Indian ivory jasmine (mogra) star blossom */
function IvoryJasmine({ cx, cy, scale = 1, rotate = 0 }) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {petals.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0 C-3.6 -4.2 -3.4 -10.8 0 -13.2 C3.4 -10.8 3.6 -4.2 0 0 Z"
          fill={angle % 120 === 0 ? "#fffdf7" : "#f2e5cf"}
          stroke="#dcc7a6"
          strokeWidth="0.45"
        />
      ))}
      <circle cx="0" cy="0" r="2.6" fill="#d9b263" />
      <circle cx="0" cy="0" r="1.2" fill="#f7e7ba" />
    </g>
  );
}

/* Natural curved dark olive / eucalyptus leaf with subtle midrib */
function FoliageLeaf({ x, y, rotate = 0, scale = 1, tone = "dark" }) {
  const fill =
    tone === "sage" ? "#4e6447" : tone === "deep" ? "#263623" : "#384b32";
  const vein = tone === "sage" ? "#7d9372" : "#5e7552";

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 0 C-10 -12 -11 -29 0 -41 C11 -29 10 -12 0 0 Z"
        fill={fill}
        opacity="0.96"
      />
      <path d="M0 -3 V-37" stroke={vein} strokeWidth="0.95" opacity="0.72" />
      <path d="M0 -13 L-4.5 -19 M0 -16 L4.5 -22 M0 -24 L-4 -29 M0 -27 L3.5 -31" stroke={vein} strokeWidth="0.55" opacity="0.45" />
    </g>
  );
}

/* Painted antique-gold wedding foliage leaf accent */
function GoldLeaf({ x, y, rotate = 0, scale = 1, gradId }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path
        d="M0 0 C-8.5 -11 -9 -26 0 -36 C9 -26 8.5 -11 0 0 Z"
        fill={`url(#${gradId})`}
        stroke="#8d6522"
        strokeWidth="0.55"
        opacity="0.95"
      />
      <path d="M0 -2 V-32" stroke="#fff0c6" strokeWidth="0.85" opacity="0.65" />
    </g>
  );
}

export function FloralCluster({ side = "left", className = "" }) {
  const goldGradId = `floralGold-${side}`;

  return (
    <svg
      className={`floral-cluster floral-cluster--${side} ${className}`}
      viewBox="0 0 280 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#946a22" />
          <stop offset="38%" stopColor="#e8cc86" />
          <stop offset="68%" stopColor="#f9e9c2" />
          <stop offset="100%" stopColor="#a77a2d" />
        </linearGradient>
      </defs>

      {/* Deep Back Botanical Leaves for Lush Volume */}
      <FoliageLeaf x="62" y="102" rotate="-74" scale="1.28" tone="deep" />
      <FoliageLeaf x="50" y="128" rotate="-122" scale="1.18" tone="deep" />
      <FoliageLeaf x="92" y="74" rotate="-42" scale="1.22" tone="dark" />
      <FoliageLeaf x="132" y="54" rotate="-8" scale="1.14" tone="sage" />
      <FoliageLeaf x="166" y="48" rotate="38" scale="1.1" tone="dark" />
      <FoliageLeaf x="196" y="52" rotate="74" scale="0.98" tone="sage" />
      <FoliageLeaf x="56" y="156" rotate="-154" scale="1.05" tone="dark" />
      <FoliageLeaf x="78" y="132" rotate="-172" scale="0.95" tone="sage" />
      <FoliageLeaf x="122" y="96" rotate="138" scale="0.9" tone="deep" />
      <FoliageLeaf x="158" y="84" rotate="108" scale="0.92" tone="dark" />

      {/* Antique-Gold Painted Foliage & Trailing Tendrils */}
      <GoldLeaf x="184" y="40" rotate="56" scale="0.92" gradId={goldGradId} />
      <GoldLeaf x="210" y="44" rotate="88" scale="0.82" gradId={goldGradId} />
      <GoldLeaf x="46" y="142" rotate="-142" scale="0.94" gradId={goldGradId} />
      <GoldLeaf x="42" y="104" rotate="-88" scale="0.78" gradId={goldGradId} />
      <GoldLeaf x="148" y="68" rotate="15" scale="0.68" gradId={goldGradId} />

      <path
        d="M196 42 Q230 28 258 46"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M48 148 Q26 178 36 212"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Delicate Hanging Jasmine & Gold Bead Strand */}
      <circle cx="228" cy="36" r="3.6" fill={`url(#${goldGradId})`} />
      <circle cx="242" cy="38" r="2.8" fill="#f7e7ba" />
      <circle cx="256" cy="45" r="2.2" fill={`url(#${goldGradId})`} />
      <circle cx="38" cy="176" r="3.2" fill={`url(#${goldGradId})`} />
      <circle cx="33" cy="194" r="2.8" fill="#f7e7ba" />
      <circle cx="36" cy="211" r="2.4" fill={`url(#${goldGradId})`} />

      {/* Graceful Ivory Jasmine (Mogra) Accents Trailing & Tucked */}
      <IvoryJasmine cx={208} cy={52} scale={0.92} rotate={18} />
      <IvoryJasmine cx={176} cy={68} scale={0.78} rotate={42} />
      <IvoryJasmine cx={46} cy={170} scale={0.85} rotate={-12} />
      <IvoryJasmine cx={38} cy={189} scale={0.68} rotate={24} />
      <IvoryJasmine cx={84} cy={46} scale={0.8} rotate={-18} />
      <IvoryJasmine cx={126} cy={38} scale={0.72} rotate={30} />
      <IvoryJasmine cx={102} cy={112} scale={0.72} rotate={8} />
      <IvoryJasmine cx={154} cy={58} scale={0.68} rotate={-25} />

      {/* Soft Blush Pink Layered Blooms */}
      <BlushBloom cx={148} cy={54} scale={0.96} rotate={12} />
      <BlushBloom cx={70} cy={66} scale={0.86} rotate={-16} />
      <BlushBloom cx={116} cy={92} scale={0.8} rotate={24} />
      <BlushBloom cx={54} cy={136} scale={0.76} rotate={-28} />

      {/* Deep Velvet Red Garden Roses (Focal Hierarchy) */}
      <RedGardenRose cx={102} cy={68} scale={1.18} rotate={-10} />
      <RedGardenRose cx={64} cy={104} scale={1.06} rotate={18} />
      <RedGardenRose cx={182} cy={44} scale={0.72} rotate={-22} />
      <RedGardenRose cx={136} cy={78} scale={0.66} rotate={32} />

      {/* Foreground Crisp Jasmine Highlights & Tiny Gold Buds */}
      <IvoryJasmine cx={84} cy={92} scale={0.86} rotate={12} />
      <IvoryJasmine cx={128} cy={58} scale={0.82} rotate={-8} />
      <IvoryJasmine cx={56} cy={80} scale={0.66} rotate={35} />
      <circle cx="114" cy="48" r="2.6" fill="#f7e7ba" opacity="0.92" />
      <circle cx="164" cy="44" r="2.4" fill="#d9b263" opacity="0.9" />
      <circle cx="88" cy="126" r="2.4" fill="#e8c882" opacity="0.88" />
    </svg>
  );
}

export function FloralArchCrown() {
  return (
    <div className="floral-arch-crown" aria-hidden="true">
      <FloralCluster side="left" />
      <FloralCluster side="right" />
    </div>
  );
}

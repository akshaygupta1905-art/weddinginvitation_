import styles from "./EventsCarousel.module.css";
function Lotus({ x, y, s = 1, r = 0 }) {
  const petal = "M0 2C-8 -5 -9 -18 0 -28C9 -18 8 -5 0 2Z";
  const layer = (angles, fill, k) => angles.map((a) => <g key={`${a}-${k}`} transform={`rotate(${a}) scale(${k})`}>
        <path d={petal} fill={fill} stroke="url(#se-gold)" strokeWidth="1.1" />
        <path d="M0 -3Q-1 -13 0 -22" fill="none" stroke="#d98591" strokeWidth=".5" />
      </g>);
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <circle cy="-10" r="30" fill="url(#se-glow)" />
      {layer([-84, 84, -58, 58], "url(#se-petal)", 0.95)}
      {layer([-33, 33, 0], "url(#se-petal)", 1.05)}
      <ellipse cy="-9" rx="6" ry="3.6" fill="#c9b45c" stroke="#8d7a2e" strokeWidth=".5" />
      {layer([-68, 68, -30, 30], "url(#se-petal-soft)", 0.68)}
      <path d="M-16 2Q-6 11 0 4Q6 11 16 2Q6 5 0 3Q-6 5 -16 2Z" fill="#96a066" />
    </g>;
}
const Bud = ({ x, y, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C-9 -4 -8 -13 0 -19C8 -13 9 -4 0 0Z" fill="url(#se-petal)" stroke="#c2616f" strokeWidth=".7" />
    <path d="M0 2C-7 0 -8 -6 -7 -10C-3 -6 -1 -4 0 0C1 -4 3 -6 7 -10C8 -6 7 0 0 2Z" fill="#96a066" />
  </g>;
const Leaf = ({ x, y, r, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C4 -10 16 -10 22 0C16 10 4 10 0 0Z" fill="#b3b07a" stroke="#83854f" strokeWidth=".6" />
    <path d="M1 0H19M7 0L11 -4M7 0L11 4M13 0L16 -3M13 0L16 3" fill="none" stroke="#7c7f4a" strokeWidth=".45" />
  </g>;
const Blossom = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-3.2" rx="2.3" ry="3.2" fill="#e89b9c" transform={`rotate(${a})`} />)}
    <circle r="1.6" fill="#d9a441" />
  </g>;
function HalfBorder() {
  return <g>
      {
    /* narrow flower strip along the side */
  }
      <path d="M22 62V590M36 62V590" stroke="#d3ad68" strokeWidth=".8" />
      {Array.from({ length: 34 }, (_, i) => <Blossom key={i} x={29} y={72 + i * 15.6} s={0.85} />)}
      {
    /* top arch and side vines */
  }
      <g fill="none" stroke="#c39a58" strokeWidth="1.2" strokeLinecap="round">
        <path d="M200 50C190 36 172 38 168 48C166 56 178 58 179 50M192 42C160 30 140 60 112 60S80 52 72 80" />
        <path d="M150 48C140 34 124 36 122 46C121 52 130 54 132 48M100 60C96 46 80 44 74 52" />
        <path d="M70 92C40 130 68 150 46 188S54 240 42 268C38 280 48 288 53 280" />
        <path d="M46 120C38 112 40 100 50 100M56 170C68 166 74 176 68 182M48 225C62 228 62 244 54 246" />
        <path d="M42 400C50 440 38 470 54 505S60 565 110 585S170 578 200 592" />
        <path d="M54 505C68 500 76 512 68 520M84 572C90 558 106 558 108 568M140 584C146 570 162 570 164 580" />
      </g>
      <Leaf x={106} y={62} r={25} s={1.1} />
      <Leaf x={140} y={52} r={140} s={0.6} />
      <Leaf x={52} y={140} r={130} s={1.15} />
      <Leaf x={54} y={152} r={20} s={1.3} />
      <Leaf x={55} y={120} r={-25} s={0.8} />
      <Leaf x={46} y={232} r={150} s={0.6} />
      <Leaf x={50} y={452} r={-30} s={0.9} />
      <Leaf x={58} y={556} r={-150} s={1.4} />
      <Leaf x={64} y={570} r={100} s={1.5} />
      <Leaf x={96} y={582} r={-35} s={1.2} />
      <Lotus x={68} y={98} s={1.25} r={-18} />
      <Bud x={56} y={212} r={15} s={1.1} />
      <Bud x={52} y={492} r={-12} />
      <Lotus x={72} y={574} s={1.2} r={20} />
      <Bud x={124} y={588} r={50} s={0.9} />
      {[[88, 45], [128, 60], [158, 36], [180, 40], [52, 262], [46, 280], [46, 420], [150, 594]].map(([x, y]) => <Blossom key={`${x}-${y}`} x={x} y={y} s={1.1} />)}
    </g>;
}
function Border() {
  return <svg className={styles.art} viewBox="0 0 400 650" preserveAspectRatio="none" aria-hidden="true">
      <rect x="14" y="14" width="372" height="622" fill="none" stroke="#c9a15b" strokeWidth="2" />
      <HalfBorder />
      <g transform="translate(400 0) scale(-1 1)">
        <HalfBorder />
      </g>
      <path d="M200 36C192 46 192 54 200 60C208 54 208 46 200 36ZM200 60V72M188 56Q200 70 212 56" fill="#e6c783" stroke="#b88a45" />
      <Lotus x={200} y={598} s={1.15} />
    </svg>;
}
function Petals() {
  return <>
      <linearGradient id="se-petal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#de6f86" />
        <stop offset=".45" stopColor="#f2aeb4" />
        <stop offset="1" stopColor="#fce2da" />
      </linearGradient>
      <linearGradient id="se-petal-soft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e98d9d" />
        <stop offset="1" stopColor="#fff0ea" />
      </linearGradient>
    </>;
}
const SPARKS = [[17, 12], [83, 12], [20, 16.5], [80, 16.5], [50, 89], [17, 86], [83, 86], [24, 90], [76, 90], [50, 8]];
function Sparkles() {
  return <div className={styles.sparks} aria-hidden="true">
      {SPARKS.map(([x, y], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.43 % 2.6}s` }} />)}
    </div>;
}
function Roll() {
  return <svg viewBox="0 0 400 52" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">
      <rect x="24" y="5" width="352" height="42" rx="7" fill="url(#se-paper)" stroke="#b88a45" />
      {[0, 1].map((side) => <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : void 0}>
          <circle cx="9" cy="26" r="8" fill="url(#se-gold)" />
          <rect x="14" y="14" width="8" height="24" rx="3" fill="url(#se-gold)" />
          <rect x="21" y="2" width="15" height="48" rx="6" fill="url(#se-gold)" stroke="#8c6228" />
          <rect x="25" y="5" width="3" height="42" rx="1.5" fill="#fbe7b0" opacity=".8" />
        </g>)}
    </svg>;
}
function Defs() {
  return <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <Petals />
      <linearGradient id="se-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2a8fd0" />
        <stop offset="1" stopColor="#1a2f7a" />
      </linearGradient>
      <linearGradient id="se-cow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fffdf6" />
        <stop offset="1" stopColor="#ecd6b2" />
      </linearGradient>
      <linearGradient id="se-green" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2f6b24" />
        <stop offset="1" stopColor="#7fae3a" />
      </linearGradient>
      <radialGradient id="se-glow">
        <stop offset="0" stopColor="#ffd978" stopOpacity=".75" />
        <stop offset="1" stopColor="#ffd978" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="se-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7dfa0" />
        <stop offset=".5" stopColor="#c8953f" />
        <stop offset="1" stopColor="#7d5520" />
      </linearGradient>
      <linearGradient id="se-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e6c58c" />
        <stop offset=".35" stopColor="#fff6dd" />
        <stop offset="1" stopColor="#d9b374" />
      </linearGradient>
    </svg>;
}
function Peacock() {
  const tail = [[2, 8], [8, 12], [14, 16], [6, 18], [13, 23], [20, 24], [12, 30], [19, 33], [26, 33], [18, 39], [25, 40]];
  return <g>
      <path d="M-4 0C8 -4 20 8 26 20C32 32 32 42 24 46C16 48 12 42 14 36C4 34 -4 18 -4 0Z" fill="#5f7f45" />
      {tail.map(([x, y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <ellipse rx="3" ry="3.6" fill="#c8a94a" />
          <ellipse rx="1.9" ry="2.3" fill="#2c8a78" />
          <circle r=".9" fill="#1d3566" />
        </g>)}
      <path d="M-5 -22C-9 -14 -14 -8 -13 0C-12 10 -2 13 5 8C8 3 2 -4 -3 -5C-6 -9 -2 -16 -1 -22Z" fill="#1f4f93" />
      <path d="M-6 -2C0 -5 9 2 9 10C3 12 -5 8 -6 -2Z" fill="#b7894f" />
      <path d="M-2 4C3 6 7 9 8 12L1 11Z" fill="#a8452f" />
      <circle cx="-3.5" cy="-24" r="3.8" fill="#1f4f93" />
      <circle cx="-4.6" cy="-25" r=".8" fill="#fff" />
      <path d="M-7 -25L-12 -22L-7 -22Z" fill="#8a6a3a" />
      <path d="M-3 -28L-5 -35M-2 -28L0 -36M-1 -27L5 -33" stroke="#1f4f93" strokeWidth=".7" />
      <circle cx="-5" cy="-35" r="1.2" fill="#2c8a78" />
      <circle cx="0" cy="-36" r="1.2" fill="#2c8a78" />
      <circle cx="5" cy="-33" r="1.2" fill="#2c8a78" />
      <path d="M-6 11L-7 22L-10 24M-1 11L0 22L-3 24" fill="none" stroke="#9a7b52" strokeWidth="1.2" />
    </g>;
}
function BananaLeaf() {
  return <g>
      {[[-6, -16, 0.85], [6, 15, 0.75], [0, 0, 1.1]].map(([x, r, k]) => <g key={r} transform={`translate(${x} 26) rotate(${r}) scale(${k})`}>
          <path d="M0 0C-12 -14 -10 -40 1 -56C9 -42 12 -16 0 0Z" fill="#4f7d2f" stroke="#35591f" strokeWidth=".8" />
          <path d="M0 0Q-1 -28 1 -54" fill="none" stroke="#c3d77d" strokeWidth="1.1" />
          {[-12, -20, -28, -36, -44].map((y) => <path key={y} d={`M0 ${y}L-7 ${y - 6}M0 ${y}L7 ${y - 6}`} stroke="#86ab4d" strokeWidth=".6" />)}
        </g>)}
    </g>;
}
function Motif({ kind, src }) {
  if (src) return <img className={styles.motifImg} src={src} alt="" />;
  return <svg className={styles.motif} viewBox="-40 -40 80 70" aria-hidden="true">
      {kind === "lotus" && <Lotus x={0} y={14} s={1.25} />}
      {kind === "peacock" && <g transform="translate(-6 -3) scale(.82)"><Peacock /></g>}
      {kind === "banana" && <BananaLeaf />}
    </svg>;
}
export { Border, Sparkles, Roll, Defs, Motif };

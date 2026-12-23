function CurtainPanelSvg({ side }) {
  const uid = `curtain-${side}`;

  return (
    <svg
      className={`curtain-panel__svg curtain-panel__svg--${side}`}
      viewBox="0 0 280 900"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Rich Velvet Base Gradient */}
        <linearGradient id={`${uid}-velvet`} x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#140207" />
          <stop offset="16%" stopColor="#3c0915" />
          <stop offset="32%" stopColor="#6c162b" />
          <stop offset="44%" stopColor="#26050d" />
          <stop offset="60%" stopColor="#7c1d34" />
          <stop offset="72%" stopColor="#430b18" />
          <stop offset="86%" stopColor="#89213a" />
          <stop offset="100%" stopColor="#2d0610" />
        </linearGradient>

        {/* Secondary Under-Drape Shadow Gradient */}
        <linearGradient id={`${uid}-under`} x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#120206" />
          <stop offset="40%" stopColor="#350813" />
          <stop offset="75%" stopColor="#521020" />
          <stop offset="100%" stopColor="#1b0309" />
        </linearGradient>

        {/* Warm Vertical Chandelier Sheen Overlay */}
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f0104" stopOpacity="0.68" />
          <stop offset="22%" stopColor="#9c2a44" stopOpacity="0.16" />
          <stop offset="48%" stopColor="#d99a6c" stopOpacity="0.08" />
          <stop offset="72%" stopColor="#5a0f21" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0b0104" stopOpacity="0.72" />
        </linearGradient>

        {/* Velvet Specular Highlight Ridge */}
        <linearGradient id={`${uid}-highlight`} x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d16c7f" stopOpacity="0" />
          <stop offset="20%" stopColor="#df8b96" stopOpacity="0.28" />
          <stop offset="48%" stopColor="#f5cfa6" stopOpacity="0.22" />
          <stop offset="76%" stopColor="#c25268" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#8c263b" stopOpacity="0" />
        </linearGradient>

        {/* Antique Gold Zari Border Gradient */}
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b621f" />
          <stop offset="18%" stopColor="#e8cd8b" />
          <stop offset="38%" stopColor="#f7e7ba" />
          <stop offset="56%" stopColor="#bc8e3e" />
          <stop offset="78%" stopColor="#ebd194" />
          <stop offset="100%" stopColor="#7f5719" />
        </linearGradient>

        {/* Clip Path for Main Swept Velvet Curtain Silhouette */}
        <clipPath id={`${uid}-clip`}>
          <path d="M0 0 H268 C258 145 232 325 186 472 C226 600 250 745 256 900 H0 Z" />
        </clipPath>
      </defs>

      {/* Darker Inner Secondary Under-Drape for Theatrical Depth */}
      <path
        d="M0 0 H280 C272 175 244 345 198 482 C238 615 266 752 274 900 H0 Z"
        fill={`url(#${uid}-under)`}
        opacity="0.92"
      />
      <path
        d="M0 0 H280 C272 175 244 345 198 482 C238 615 266 752 274 900"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="2.5"
        opacity="0.55"
      />

      {/* Main Rich Velvet Swept Drape */}
      <g clipPath={`url(#${uid}-clip)`}>
        <rect x="0" y="0" width="280" height="900" fill={`url(#${uid}-velvet)`} />

        {/* Layered Curved Deep Fold Shadows */}
        <path
          d="M42 0 C38 180 34 350 26 476 C42 630 48 765 52 900"
          stroke="#130206"
          strokeWidth="22"
          opacity="0.62"
        />
        <path
          d="M96 0 C88 180 76 345 62 474 C88 632 104 765 112 900"
          stroke="#170207"
          strokeWidth="24"
          opacity="0.66"
        />
        <path
          d="M154 0 C142 175 124 345 102 472 C136 625 160 760 172 900"
          stroke="#120206"
          strokeWidth="22"
          opacity="0.64"
        />
        <path
          d="M212 0 C196 175 170 340 144 472 C182 618 214 755 228 900"
          stroke="#150207"
          strokeWidth="18"
          opacity="0.58"
        />

        {/* Velvet Crease Highlight Ridges Catching Palace Light */}
        <path
          d="M20 0 C18 180 16 350 12 476 C22 630 26 765 28 900"
          stroke={`url(#${uid}-highlight)`}
          strokeWidth="13"
        />
        <path
          d="M68 0 C64 180 56 345 45 475 C64 630 76 765 82 900"
          stroke={`url(#${uid}-highlight)`}
          strokeWidth="15"
        />
        <path
          d="M126 0 C116 180 100 345 83 473 C112 628 134 762 142 900"
          stroke={`url(#${uid}-highlight)`}
          strokeWidth="16"
        />
        <path
          d="M184 0 C170 178 148 340 124 472 C160 622 188 758 202 900"
          stroke={`url(#${uid}-highlight)`}
          strokeWidth="14"
        />
        <path
          d="M242 0 C226 165 202 332 164 472 C204 610 232 752 242 900"
          stroke={`url(#${uid}-highlight)`}
          strokeWidth="10"
        />

        {/* Horizontal Gathering Tension Lines near the Tieback Waist */}
        <path d="M0 448 Q94 478 190 462" stroke="#120206" strokeWidth="6" opacity="0.48" />
        <path d="M0 466 Q94 490 188 472" stroke="#df8b96" strokeWidth="2.5" opacity="0.22" />
        <path d="M0 484 Q96 498 188 480" stroke="#120206" strokeWidth="5" opacity="0.44" />

        {/* Subtle Woven Brocade Sheen Overlay */}
        <rect x="0" y="0" width="280" height="900" fill={`url(#${uid}-sheen)`} />
      </g>

      {/* Antique-Gold Embroidered Zari Border Band */}
      <path
        d="M268 0 C258 145 232 325 186 472 C226 600 250 745 256 900"
        stroke="#2f0710"
        strokeWidth="18"
        opacity="0.72"
      />
      {/* Main Solid Metallic Piping Edge */}
      <path
        d="M268 0 C258 145 232 325 186 472 C226 600 250 745 256 900"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="5.5"
      />
      {/* Inner Embroidered Zari Diamond Stitching */}
      <path
        d="M254 0 C244 145 218 325 172 472 C212 600 236 745 242 900"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="2.2"
        strokeDasharray="6 6"
        opacity="0.92"
      />
      {/* Fine Inner Beaded Hairline */}
      <path
        d="M245 0 C235 145 209 325 163 472 C203 600 227 745 233 900"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="1.2"
        strokeDasharray="2 7"
        opacity="0.78"
      />
      {/* Outer Delicate Gold Scallop / Kiran Trim */}
      <path
        d="M273 0 C263 145 237 325 191 472 C231 600 255 745 261 900"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="2"
        strokeDasharray="2 10"
        strokeLinecap="round"
        opacity="0.82"
      />
    </svg>
  );
}

function CurtainTieback({ side }) {
  const uid = `tieback-${side}`;

  return (
    <svg
      className={`curtain-tieback curtain-tieback--${side}`}
      viewBox="0 0 210 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="20" x2="180" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7a5318" />
          <stop offset="28%" stopColor="#d9b465" />
          <stop offset="52%" stopColor="#f8e8be" />
          <stop offset="76%" stopColor="#b98a39" />
          <stop offset="100%" stopColor="#6e4a14" />
        </linearGradient>
        <linearGradient id={`${uid}-tassel`} x1="128" y1="78" x2="176" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3dfa6" />
          <stop offset="32%" stopColor="#cfa34f" />
          <stop offset="68%" stopColor="#9c7026" />
          <stop offset="100%" stopColor="#f0d592" />
        </linearGradient>
      </defs>

      {/* Soft Cast Shadow on Velvet */}
      <path
        d="M-6 26 C46 58 106 68 158 46"
        stroke="rgba(12, 2, 5, 0.58)"
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Double-Twisted Braided Antique-Gold Rope */}
      <path
        d="M-8 18 C46 50 108 62 158 40"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M-8 18 C46 50 108 62 158 40"
        stroke="#5f3d0e"
        strokeWidth="2.1"
        strokeDasharray="6 7"
        opacity="0.65"
      />
      <path
        d="M-6 28 C48 60 108 70 156 48"
        stroke={`url(#${uid}-gold)`}
        strokeWidth="6.5"
        strokeLinecap="round"
        opacity="0.92"
      />
      <path
        d="M-6 28 C48 60 108 70 156 48"
        stroke="#fff0c6"
        strokeWidth="1.2"
        strokeDasharray="5 8"
        opacity="0.58"
      />

      {/* Ornate Tassel Assembly */}
      <g className="curtain-tassel-sway">
        {/* Cinch Medallion & Pearl Collar */}
        <circle cx="152" cy="46" r="10.5" fill={`url(#${uid}-gold)`} stroke="#5d3b0d" strokeWidth="0.9" />
        <circle cx="152" cy="46" r="6" fill="#5e1123" stroke="#f5e2ad" strokeWidth="1" />
        <circle cx="152" cy="46" r="2.6" fill="#f8e8be" />

        {/* Braided Drop Neck */}
        <rect x="148.5" y="56" width="7" height="10" rx="2" fill={`url(#${uid}-gold)`} />

        {/* Fluted Antique-Gold Bell Cap (Latkan Cup) */}
        <circle cx="152" cy="70" r="7" fill={`url(#${uid}-gold)`} stroke="#5f3d0e" strokeWidth="0.8" />
        <path
          d="M141 85 C141 77 146 74 152 74 C158 74 163 77 163 85 L167 90 H137 Z"
          fill={`url(#${uid}-gold)`}
          stroke="#6a4612"
          strokeWidth="0.8"
        />
        <line x1="145" y1="78" x2="143" y2="88" stroke="#6f4912" strokeWidth="0.9" opacity="0.5" />
        <line x1="152" y1="76" x2="152" y2="89" stroke="#6f4912" strokeWidth="0.9" opacity="0.5" />
        <line x1="159" y1="78" x2="161" y2="88" stroke="#6f4912" strokeWidth="0.9" opacity="0.5" />

        {/* Tiny Beaded Collar along Bell Rim */}
        <circle cx="139" cy="91" r="2" fill="#f8e8be" />
        <circle cx="145.5" cy="91.5" r="2" fill="#e6c882" />
        <circle cx="152" cy="92" r="2.2" fill="#f8e8be" />
        <circle cx="158.5" cy="91.5" r="2" fill="#e6c882" />
        <circle cx="165" cy="91" r="2" fill="#f8e8be" />

        {/* Full Layered Silky Gold Tassel Skirt */}
        <path
          d="M138 93 H166 L176 164 C160 174 144 174 128 164 Z"
          fill={`url(#${uid}-tassel)`}
        />
        {/* Individual Silk Strands for Tactile Realism */}
        <path d="M141 94 L133 165" stroke="#6d4710" strokeWidth="1" opacity="0.45" />
        <path d="M145 94 L140 168" stroke="#fff2cb" strokeWidth="0.9" opacity="0.45" />
        <path d="M149 94 L147 170" stroke="#6d4710" strokeWidth="0.9" opacity="0.42" />
        <path d="M152 94 L152 171" stroke="#fff2cb" strokeWidth="1" opacity="0.48" />
        <path d="M155 94 L157 170" stroke="#6d4710" strokeWidth="0.9" opacity="0.42" />
        <path d="M159 94 L164 168" stroke="#fff2cb" strokeWidth="0.9" opacity="0.45" />
        <path d="M163 94 L171 165" stroke="#6d4710" strokeWidth="1" opacity="0.45" />

        {/* Subtle Bottom Gold Tip Beads */}
        <circle cx="136" cy="167" r="2.1" fill="#e9cb83" />
        <circle cx="144" cy="170.5" r="2.1" fill="#f7e7ba" />
        <circle cx="152" cy="171.5" r="2.3" fill="#fff0c4" />
        <circle cx="160" cy="170.5" r="2.1" fill="#f7e7ba" />
        <circle cx="168" cy="167" r="2.1" fill="#e9cb83" />
      </g>
    </svg>
  );
}

const BELL_DROPS = [8, 17, 26, 36, 46, 54, 64, 74, 83, 92];

function PalaceCurtains({ isOpening }) {
  return (
    <div
      className={`palace-curtains ${isOpening ? "palace-curtains--opening" : ""}`}
      aria-hidden="true"
    >
      {/* Left Luxury Velvet Drape */}
      <div className="curtain-panel curtain-panel--left">
        <CurtainPanelSvg side="left" />
        <CurtainTieback side="left" />
      </div>

      {/* Right Luxury Velvet Drape */}
      <div className="curtain-panel curtain-panel--right">
        <CurtainPanelSvg side="right" />
        <CurtainTieback side="right" />
      </div>

      {/* Upper Royal Layered Velvet Valance */}
      <div className="curtain-valance">
        <svg
          className="curtain-valance__svg"
          viewBox="0 0 1440 132"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="valanceBack" x1="0" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#140207" />
              <stop offset="65%" stopColor="#3c0915" />
              <stop offset="100%" stopColor="#21040b" />
            </linearGradient>
            <linearGradient id="valanceVelvet" x1="0" y1="0" x2="0" y2="125" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1c0309" />
              <stop offset="44%" stopColor="#651428" />
              <stop offset="76%" stopColor="#801d35" />
              <stop offset="100%" stopColor="#310611" />
            </linearGradient>
            <linearGradient id="valanceSwagGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#20030a" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#d98795" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#20030a" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="valanceTrimGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8f6622" />
              <stop offset="22%" stopColor="#ebd091" />
              <stop offset="50%" stopColor="#f9e9c2" />
              <stop offset="78%" stopColor="#cfa452" />
              <stop offset="100%" stopColor="#845b1b" />
            </linearGradient>
          </defs>

          {/* Deeper Back Pelmet Layer */}
          <path
            d="M0 0 H1440 V54 Q1260 124 1080 56 Q900 118 720 52 Q540 118 360 56 Q180 124 0 54 Z"
            fill="url(#valanceBack)"
          />

          {/* Main Gathered Velvet Swags */}
          <path
            d="M0 0 H1440 V44 Q1260 114 1080 46 Q900 108 720 42 Q540 108 360 46 Q180 114 0 44 Z"
            fill="url(#valanceVelvet)"
          />

          {/* Curved Pleat Depth Lines inside Each Swag */}
          <g stroke="#1a0309" strokeWidth="2.4" opacity="0.45">
            <path d="M18 20 Q180 96 342 22" fill="none" />
            <path d="M378 22 Q540 92 702 20" fill="none" />
            <path d="M738 20 Q900 92 1062 22" fill="none" />
            <path d="M1098 22 Q1260 96 1422 20" fill="none" />
          </g>
          <g stroke="url(#valanceSwagGlow)" strokeWidth="6" fill="none">
            <path d="M40 12 Q180 78 320 14" />
            <path d="M400 14 Q540 74 680 12" />
            <path d="M760 12 Q900 74 1040 14" />
            <path d="M1120 14 Q1260 78 1400 12" />
          </g>

          {/* Antique-Gold Embroidered Scallop Border & Brocade Band */}
          <path
            d="M0 44 Q180 114 360 46 Q540 108 720 42 Q900 108 1080 46 Q1260 114 1440 44"
            stroke="url(#valanceTrimGold)"
            strokeWidth="4.6"
          />
          <path
            d="M0 34 Q180 102 360 36 Q540 96 720 32 Q900 96 1080 36 Q1260 102 1440 34"
            stroke="url(#valanceTrimGold)"
            strokeWidth="1.6"
            strokeDasharray="5 7"
            opacity="0.88"
          />
          <path
            d="M0 51 Q180 121 360 53 Q540 115 720 49 Q900 115 1080 53 Q1260 121 1440 51"
            stroke="url(#valanceTrimGold)"
            strokeWidth="2.4"
            strokeDasharray="2 9"
            strokeLinecap="round"
            opacity="0.78"
          />

          {/* Tiny Gold Rosette Knots at Swag Joins */}
          {[360, 720, 1080].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={cx === 720 ? 42 : 46} r="7" fill="url(#valanceTrimGold)" />
              <circle cx={cx} cy={cx === 720 ? 42 : 46} r="3.2" fill="#4f0d1d" />
            </g>
          ))}
        </svg>

        {/* Delicate Hanging Golden Toran Drops */}
        <div className="toran-drops">
          {BELL_DROPS.map((left, idx) => (
            <span
              key={left}
              className="toran-drop"
              style={{
                left: `${left}%`,
                height: `${idx % 2 === 0 ? 48 : 30}px`,
                animationDelay: `${idx * 0.3}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PalaceCurtains;

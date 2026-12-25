import { MandalaHalo } from "./RoyalOrnaments";

function GaneshaEmblem() {
  return (
    <div className="ganesha-crest" role="img" aria-label="Lord Ganesha emblem">
      <div className="ganesha-crest__aura" aria-hidden="true" />
      <MandalaHalo className="ganesha-crest__mandala" />

      <div className="ganesha-crest__medallion" aria-hidden="true">
        <svg
          className="ganesha-crest__svg"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ganeshaGold" x1="18" y1="10" x2="102" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f8e8bc" />
              <stop offset="35%" stopColor="#e2c074" />
              <stop offset="70%" stopColor="#c49543" />
              <stop offset="100%" stopColor="#f0d797" />
            </linearGradient>
            <filter id="ganeshaSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#ganeshaSoftGlow)" stroke="url(#ganeshaGold)" strokeLinecap="round" strokeLinejoin="round">
            {/* Tiered Royal Crown (Mukut) */}
            <path d="M60 11 L62.5 18 L57.5 18 Z" fill="url(#ganeshaGold)" strokeWidth="0.6" />
            <circle cx="60" cy="10" r="1.8" fill="url(#ganeshaGold)" stroke="none" />
            <path
              d="M49 30 C49 23 53.5 18 60 18 C66.5 18 71 23 71 30"
              strokeWidth="2.1"
              fill="rgba(232, 209, 155, 0.14)"
            />
            <path d="M44 36 C45 31 51 28 60 28 C69 28 75 31 76 36" strokeWidth="2.2" />
            <path d="M46 39 C51 35.5 69 35.5 74 39" strokeWidth="1.5" />
            {/* Crown center jewel */}
            <path d="M60 21.5 L62.5 25.5 L60 29 L57.5 25.5 Z" fill="url(#ganeshaGold)" stroke="none" />
            <circle cx="52" cy="32.5" r="1.3" fill="url(#ganeshaGold)" stroke="none" />
            <circle cx="68" cy="32.5" r="1.3" fill="url(#ganeshaGold)" stroke="none" />

            {/* Left Royal Ear */}
            <path
              d="M42 44 C30 39 18 46 21 60 C23 70 33 73 41 67"
              strokeWidth="2.5"
              fill="rgba(226, 192, 116, 0.08)"
            />
            <path d="M39 49 C30 46 24 51 26 59 C27 65 33 67 38 63" strokeWidth="1.2" opacity="0.75" />

            {/* Right Royal Ear */}
            <path
              d="M78 44 C90 39 102 46 99 60 C97 70 87 73 79 67"
              strokeWidth="2.5"
              fill="rgba(226, 192, 116, 0.08)"
            />
            <path d="M81 49 C90 46 96 51 94 59 C93 65 87 67 82 63" strokeWidth="1.2" opacity="0.75" />

            {/* Forehead & Head Contour */}
            <path d="M42 46 C42 39.5 50 36 60 36 C70 36 78 39.5 78 46" strokeWidth="2.1" />

            {/* Sacred Tilak / Tripundra */}
            <path d="M54 42.5 C57 44 63 44 66 42.5" strokeWidth="1.35" />
            <path d="M55.5 46 C58 47.2 62 47.2 64.5 46" strokeWidth="1.2" />
            <circle cx="60" cy="49.8" r="1.9" fill="url(#ganeshaGold)" stroke="none" />

            {/* Serene Eyes */}
            <path d="M47 52 C50 50.2 53 50.8 55 52.5" strokeWidth="1.5" />
            <path d="M65 52.5 C67 50.8 70 50.2 73 52" strokeWidth="1.5" />
            <circle cx="51" cy="54.2" r="1.3" fill="url(#ganeshaGold)" stroke="none" />
            <circle cx="69" cy="54.2" r="1.3" fill="url(#ganeshaGold)" stroke="none" />

            {/* Auspicious Curved Trunk (Sweeping left gracefully) */}
            <path
              d="M52 57
                 C48 63 45 73 48 82
                 C51 90 61 93 69 89
                 C75 86 77 79 73 74
                 C70 70.5 64 72 64 76.5
                 C64 79.5 67 80.5 68.5 79"
              strokeWidth="3.1"
            />
            <path
              d="M68 57
                 C72 63 72 70 67 74"
              strokeWidth="1.8"
              opacity="0.85"
            />

            {/* Delicate Trunk Decorative Bands */}
            <path d="M50 66 C54 67.2 59 67 63 65.5" strokeWidth="1.1" opacity="0.72" />
            <path d="M49 72 C53 73.2 57.5 73 61 71.5" strokeWidth="1.05" opacity="0.65" />

            {/* Tusks (One full, one subtly shorter — Ekadanta) */}
            <path d="M47 64 C42.5 65.5 40 67.8 39 70" strokeWidth="1.8" />
            <path d="M73 64 C77 65 79 66.8 80 68" strokeWidth="1.8" />

            {/* Graceful Lotus Base Flourish */}
            <path
              d="M60 95 C56 101 56 105 60 109 C64 105 64 101 60 95 Z"
              fill="url(#ganeshaGold)"
              fillOpacity="0.28"
              strokeWidth="1.1"
            />
            <path
              d="M54 97 C46 98 40 101 35 104 C42 106 49 105 55 101"
              fill="url(#ganeshaGold)"
              fillOpacity="0.18"
              strokeWidth="1.1"
            />
            <path
              d="M66 97 C74 98 80 101 85 104 C78 106 71 105 65 101"
              fill="url(#ganeshaGold)"
              fillOpacity="0.18"
              strokeWidth="1.1"
            />
            <circle cx="29" cy="100" r="1.4" fill="url(#ganeshaGold)" stroke="none" opacity="0.8" />
            <circle cx="91" cy="100" r="1.4" fill="url(#ganeshaGold)" stroke="none" opacity="0.8" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default GaneshaEmblem;

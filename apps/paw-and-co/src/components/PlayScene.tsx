/**
 * Original decorative finale: a cartoon dog and a tuxedo cat chase a ball of yarn across the stage.
 * Pure inline SVG + CSS keyframes (see `.ps-*` in index.css). The whole pack flips at each edge, so the
 * chase reverses: ball → cat → dog going right, ball → dog → cat coming back. Static under reduced motion.
 */
function Dog() {
  return (
    <svg viewBox="0 0 320 250" className="ps-dog" aria-hidden="true" focusable="false">
      {/* tail */}
      <g className="ps-dog-tail">
        <path d="M78 118 C52 104 44 78 58 58" fill="none" stroke="#C9772F" strokeWidth="16" strokeLinecap="round" />
        <circle cx="58" cy="58" r="9" fill="#FFF3E0" />
      </g>
      {/* back legs */}
      <g className="ps-leg ps-leg--a"><rect x="88" y="150" width="24" height="64" rx="12" fill="#C9772F" /><ellipse cx="102" cy="214" rx="17" ry="9" fill="#FFF3E0" /></g>
      <g className="ps-leg ps-leg--b"><rect x="118" y="152" width="24" height="62" rx="12" fill="#E39A4F" /><ellipse cx="132" cy="214" rx="17" ry="9" fill="#FFF8EC" /></g>
      {/* body */}
      <ellipse cx="150" cy="138" rx="86" ry="52" fill="#E9A15B" />
      <ellipse cx="160" cy="160" rx="58" ry="26" fill="#FFF3E0" />
      <ellipse cx="118" cy="118" rx="22" ry="14" fill="#C9772F" opacity="0.55" />
      {/* front legs */}
      <g className="ps-leg ps-leg--b"><rect x="190" y="150" width="24" height="64" rx="12" fill="#C9772F" /><ellipse cx="204" cy="214" rx="17" ry="9" fill="#FFF3E0" /></g>
      <g className="ps-leg ps-leg--a"><rect x="214" y="152" width="24" height="62" rx="12" fill="#E39A4F" /><ellipse cx="228" cy="214" rx="17" ry="9" fill="#FFF8EC" /></g>
      {/* collar */}
      <path d="M200 112 C214 136 238 142 256 132" fill="none" stroke="#FF6B4A" strokeWidth="12" strokeLinecap="round" />
      <circle cx="232" cy="146" r="9" fill="#F8C948" stroke="#B98A12" strokeWidth="2" />
      {/* head */}
      <g className="ps-dog-head">
        <circle cx="240" cy="92" r="48" fill="#E9A15B" />
        <ellipse cx="276" cy="110" rx="32" ry="22" fill="#FFF3E0" />
        <ellipse cx="300" cy="100" rx="11" ry="9" fill="#2A211C" />
        <ellipse cx="297" cy="97" rx="3.5" ry="2.5" fill="#fff" opacity="0.7" />
        <path d="M270 122 C280 132 294 130 300 120" fill="none" stroke="#2A211C" strokeWidth="4" strokeLinecap="round" />
        <g className="ps-tongue">
          <path d="M280 124 C278 146 298 150 298 128 Z" fill="#FF7E8E" />
          <path d="M289 128 L289 142" stroke="#E25D72" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <g className="ps-blink">
          <ellipse cx="252" cy="80" rx="9" ry="10" fill="#2A211C" />
          <circle cx="255" cy="76" r="3.4" fill="#fff" />
        </g>
        <ellipse cx="236" cy="104" rx="9" ry="6" fill="#FF9E8C" opacity="0.6" />
        <g className="ps-dog-ear">
          <path d="M214 56 C184 56 176 100 194 124 C206 110 214 86 222 66 Z" fill="#9A5420" />
        </g>
      </g>
    </svg>
  )
}

function Cat() {
  return (
    <svg viewBox="0 0 260 210" className="ps-cat" aria-hidden="true" focusable="false">
      {/* tail */}
      <g className="ps-cat-tail">
        <path d="M58 112 C24 100 18 58 40 36 C52 24 66 30 62 42" fill="none" stroke="#26302B" strokeWidth="14" strokeLinecap="round" />
      </g>
      {/* back legs */}
      <g className="ps-leg ps-leg--a"><rect x="66" y="128" width="18" height="60" rx="9" fill="#26302B" /><ellipse cx="76" cy="188" rx="13" ry="7" fill="#FFFFFF" /></g>
      <g className="ps-leg ps-leg--b"><rect x="88" y="130" width="18" height="58" rx="9" fill="#35423B" /><ellipse cx="98" cy="188" rx="13" ry="7" fill="#F4F1EA" /></g>
      {/* body */}
      <ellipse cx="118" cy="120" rx="68" ry="36" fill="#26302B" />
      <ellipse cx="150" cy="134" rx="30" ry="18" fill="#FFFFFF" />
      {/* front legs */}
      <g className="ps-leg ps-leg--b"><rect x="146" y="128" width="18" height="60" rx="9" fill="#26302B" /><ellipse cx="156" cy="188" rx="13" ry="7" fill="#FFFFFF" /></g>
      <g className="ps-leg ps-leg--a"><rect x="166" y="130" width="18" height="58" rx="9" fill="#35423B" /><ellipse cx="176" cy="188" rx="13" ry="7" fill="#F4F1EA" /></g>
      {/* head */}
      <g className="ps-cat-head">
        <path d="M168 58 L172 18 L198 46 Z" fill="#26302B" />
        <path d="M222 46 L246 20 L246 62 Z" fill="#26302B" />
        <path d="M176 50 L178 30 L192 46 Z" fill="#FF9EAE" />
        <path d="M230 48 L242 32 L242 56 Z" fill="#FF9EAE" />
        <circle cx="210" cy="80" r="40" fill="#26302B" />
        <path d="M210 82 C196 82 186 96 190 112 C200 120 222 120 232 110 C236 96 224 82 210 82 Z" fill="#FFFFFF" />
        <g className="ps-blink">
          <ellipse cx="196" cy="72" rx="10" ry="12" fill="#F8C948" />
          <ellipse cx="226" cy="72" rx="10" ry="12" fill="#F8C948" />
          <ellipse cx="198" cy="73" rx="4" ry="9" fill="#17211C" />
          <ellipse cx="228" cy="73" rx="4" ry="9" fill="#17211C" />
          <circle cx="200" cy="68" r="2.4" fill="#fff" />
          <circle cx="230" cy="68" r="2.4" fill="#fff" />
        </g>
        <path d="M207 92 L215 92 L211 97 Z" fill="#FF7E8E" />
        <path d="M211 97 C209 103 203 104 200 101 M211 97 C213 103 219 104 222 101" fill="none" stroke="#17211C" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M190 96 L160 90 M190 101 L160 104 M232 96 L258 90 M232 101 L258 104" stroke="#CFC8BA" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Yarn() {
  return (
    <svg viewBox="0 0 110 110" className="ps-yarn" aria-hidden="true" focusable="false">
      <g className="ps-yarn-roll">
        <circle cx="55" cy="55" r="40" fill="#FF6B4A" />
        <path d="M20 40 C45 50 70 30 92 46 M17 60 C45 72 72 50 95 64 M30 86 C50 70 72 78 86 84 M40 18 C56 40 50 70 62 94" fill="none" stroke="#D94E32" strokeWidth="4" strokeLinecap="round" />
        <path d="M28 30 C40 26 50 30 56 22" fill="none" stroke="#FFB4A2" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function PlayScene() {
  return (
    <div className="play-scene" aria-hidden="true">
      <div className="ps-sun" />
      <div className="ps-cloud ps-cloud--a" />
      <div className="ps-cloud ps-cloud--b" />
      <p className="ps-word">zoomies</p>
      <div className="ps-hill ps-hill--back" />
      <div className="ps-hill ps-hill--front" />

      <div className="ps-track">
        <div className="ps-pack">
          <div className="ps-slot ps-slot--dog">
            <div className="ps-bob ps-bob--dog"><Dog /></div>
            <span className="ps-dust ps-dust--a" />
          </div>
          <div className="ps-slot ps-slot--cat">
            <div className="ps-hop">
              <div className="ps-bob ps-bob--cat"><Cat /></div>
            </div>
            <span className="ps-dust ps-dust--b" />
          </div>
          <div className="ps-slot ps-slot--yarn">
            <div className="ps-bounce"><Yarn /></div>
          </div>
        </div>
      </div>

      <div className="ps-ground" />
      <span className="ps-heart ps-heart--a">♥</span>
      <span className="ps-heart ps-heart--b">♥</span>
      <span className="ps-heart ps-heart--c">♥</span>
    </div>
  )
}

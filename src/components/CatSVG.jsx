function CatSVG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
      {/* Cat Body */}
      <ellipse cx="100" cy="130" rx="50" ry="60" fill="#FF9B50" stroke="#333" strokeWidth="2"/>

      {/* Cat Head */}
      <circle cx="100" cy="70" r="40" fill="#FF9B50" stroke="#333" strokeWidth="2"/>

      {/* Left Ear */}
      <path d="M 70 50 L 60 20 L 85 45 Z" fill="#FF9B50" stroke="#333" strokeWidth="2"/>
      <path d="M 70 45 L 65 28 L 80 42 Z" fill="#FFB380"/>

      {/* Right Ear */}
      <path d="M 130 50 L 140 20 L 115 45 Z" fill="#FF9B50" stroke="#333" strokeWidth="2"/>
      <path d="M 130 45 L 135 28 L 120 42 Z" fill="#FFB380"/>

      {/* Left Eye */}
      <ellipse cx="85" cy="65" rx="8" ry="12" fill="#333"/>
      <ellipse cx="87" cy="63" rx="3" ry="4" fill="white"/>

      {/* Right Eye */}
      <ellipse cx="115" cy="65" rx="8" ry="12" fill="#333"/>
      <ellipse cx="117" cy="63" rx="3" ry="4" fill="white"/>

      {/* Nose */}
      <path d="M 100 78 L 95 82 L 100 85 L 105 82 Z" fill="#FF6B9D"/>

      {/* Mouth */}
      <path d="M 100 85 Q 90 90 85 88" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M 100 85 Q 110 90 115 88" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Whiskers Left */}
      <line x1="60" y1="70" x2="30" y2="65" stroke="#333" strokeWidth="1.5"/>
      <line x1="60" y1="75" x2="30" y2="75" stroke="#333" strokeWidth="1.5"/>
      <line x1="60" y1="80" x2="30" y2="85" stroke="#333" strokeWidth="1.5"/>

      {/* Whiskers Right */}
      <line x1="140" y1="70" x2="170" y2="65" stroke="#333" strokeWidth="1.5"/>
      <line x1="140" y1="75" x2="170" y2="75" stroke="#333" strokeWidth="1.5"/>
      <line x1="140" y1="80" x2="170" y2="85" stroke="#333" strokeWidth="1.5"/>

      {/* Left Arm */}
      <ellipse cx="70" cy="140" rx="15" ry="35" fill="#FF9B50" stroke="#333" strokeWidth="2" transform="rotate(-20 70 140)"/>

      {/* Right Arm */}
      <ellipse cx="130" cy="140" rx="15" ry="35" fill="#FF9B50" stroke="#333" strokeWidth="2" transform="rotate(20 130 140)"/>

      {/* Left Leg */}
      <ellipse cx="85" cy="180" rx="12" ry="30" fill="#FF9B50" stroke="#333" strokeWidth="2"/>
      <ellipse cx="85" cy="205" rx="15" ry="10" fill="#FF9B50" stroke="#333" strokeWidth="2"/>

      {/* Right Leg */}
      <ellipse cx="115" cy="180" rx="12" ry="30" fill="#FF9B50" stroke="#333" strokeWidth="2"/>
      <ellipse cx="115" cy="205" rx="15" ry="10" fill="#FF9B50" stroke="#333" strokeWidth="2"/>

      {/* Tail */}
      <path d="M 140 150 Q 165 140 175 120 Q 180 100 170 85" stroke="#FF9B50" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M 140 150 Q 165 140 175 120 Q 180 100 170 85" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Belly */}
      <ellipse cx="100" cy="140" rx="30" ry="35" fill="#FFD4B3" opacity="0.6"/>
    </svg>
  )
}

export default CatSVG

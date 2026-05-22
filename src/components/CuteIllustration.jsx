import React from 'react';

export default function CuteIllustration({ state }) {
  // Styles for the illustrations
  const svgStyle = {
    width: '100%',
    height: '100%',
    filter: 'drop-shadow(0 10px 20px rgba(74, 21, 37, 0.085))',
  };

  switch (state) {
    case 'cry':
      return (
        <div className="illustration-container" style={{ width: '100%', height: '100%' }}>
          <svg viewBox="0 0 200 200" style={svgStyle} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff0f3" />
                <stop offset="100%" stopColor="#ffd8e1" />
              </linearGradient>
              <linearGradient id="tearGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00b4d8" />
                <stop offset="100%" stopColor="#90e0ef" stopOpacity="0.4" />
              </linearGradient>
              <style>{`
                @keyframes sadShake {
                  0%, 100% { transform: translateY(0) rotate(0deg); }
                  25% { transform: translateY(-3px) rotate(-1deg); }
                  75% { transform: translateY(1px) rotate(1deg); }
                }
                @keyframes tearFlowLeft {
                  0% { transform: translateY(0) scaleY(0.4); opacity: 0; }
                  20% { opacity: 1; }
                  80% { opacity: 1; }
                  100% { transform: translateY(45px) scaleY(1); opacity: 0; }
                }
                @keyframes tearFlowRight {
                  0% { transform: translateY(0) scaleY(0.4); opacity: 0; }
                  15% { opacity: 1; }
                  75% { opacity: 1; }
                  100% { transform: translateY(48px) scaleY(1); opacity: 0; }
                }
                .cry-body {
                  animation: sadShake 0.6s ease-in-out infinite;
                  transform-origin: bottom center;
                }
                .tear-left {
                  animation: tearFlowLeft 1.4s infinite linear;
                  transform-origin: 65px 115px;
                }
                .tear-right {
                  animation: tearFlowRight 1.6s infinite linear;
                  transform-origin: 135px 115px;
                }
              `}</style>
            </defs>

            {/* Background elements */}
            <circle cx="100" cy="110" r="75" fill="#ffe5ec" opacity="0.4" />

            {/* Chibi Sad Character Body */}
            <g className="cry-body">
              {/* Ears */}
              <circle cx="50" cy="65" r="22" fill="url(#cryGrad)" stroke="#4a1525" strokeWidth="3" />
              <circle cx="50" cy="65" r="13" fill="#ffb3c6" />
              <circle cx="150" cy="65" r="22" fill="url(#cryGrad)" stroke="#4a1525" strokeWidth="3" />
              <circle cx="150" cy="65" r="13" fill="#ffb3c6" />

              {/* Body */}
              <ellipse cx="100" cy="115" rx="58" ry="52" fill="url(#cryGrad)" stroke="#4a1525" strokeWidth="3.5" />

              {/* Sad Eyebrows */}
              <path d="M 68 88 Q 78 80 84 88" fill="none" stroke="#4a1525" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 132 88 Q 122 80 116 88" fill="none" stroke="#4a1525" strokeWidth="3.5" strokeLinecap="round" />

              {/* Sad Droopy Eyes */}
              <path d="M 62 105 Q 75 92 88 105" fill="none" stroke="#4a1525" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 112 105 Q 125 92 138 105" fill="none" stroke="#4a1525" strokeWidth="4.5" strokeLinecap="round" />

              {/* Blushing sad cheeks */}
              <ellipse cx="60" cy="116" rx="9" ry="5" fill="#ff85a1" opacity="0.6" />
              <ellipse cx="140" cy="116" rx="9" ry="5" fill="#ff85a1" opacity="0.6" />

              {/* Crying open mouth */}
              <path d="M 94 118 Q 100 128 106 118 Z" fill="#e63946" stroke="#4a1525" strokeWidth="3" strokeLinecap="round" />

              {/* Tiny hands holding a sad broken heart */}
              <g transform="translate(0, 5)">
                {/* Broken Heart */}
                <path d="M 100 128 Q 92 118 84 128 L 100 148 L 116 128 Q 108 118 100 128 Z" fill="#ff477e" opacity="0.8" />
                <path d="M 100 122 L 98 128 L 102 134 L 99 140 L 100 148" fill="none" stroke="#ffe5ec" strokeWidth="2.5" />
                {/* Hands */}
                <circle cx="80" cy="132" r="8" fill="#fff" stroke="#4a1525" strokeWidth="3" />
                <circle cx="120" cy="132" r="8" fill="#fff" stroke="#4a1525" strokeWidth="3" />
              </g>
            </g>

            {/* ANIMATED TEARS FLOWING (Overlay, so not subject to shakiness) */}
            <path className="tear-left" d="M 65 108 Q 63 125 61 145 C 61 150 69 150 67 145 Z" fill="url(#tearGrad)" />
            <path className="tear-right" d="M 135 108 Q 137 125 139 145 C 139 150 131 150 133 145 Z" fill="url(#tearGrad)" />
          </svg>
        </div>
      );

    case 'celebrate':
      return (
        <div className="illustration-container" style={{ width: '100%', height: '100%' }}>
          <svg viewBox="0 0 200 200" style={svgStyle} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bodyPink" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="100%" stopColor="#ffd3df" />
              </linearGradient>
              <linearGradient id="bodyLavender" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#eae4f9" />
              </linearGradient>
              <style>{`
                @keyframes bounceLeft {
                  0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
                  50% { transform: translateY(-8px) scale(1.02) rotate(-3deg); }
                }
                @keyframes bounceRight {
                  0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
                  50% { transform: translateY(-8px) scale(1.02) rotate(3deg); }
                }
                @keyframes beatHeart {
                  0%, 100% { transform: scale(1) translate(-50%, -50%); }
                  50% { transform: scale(1.22) translate(-41%, -41%); }
                }
                @keyframes spinStar {
                  0% { transform: rotate(0deg) scale(0.8); opacity: 0.6; }
                  50% { transform: rotate(180deg) scale(1.2); opacity: 1; }
                  100% { transform: rotate(360deg) scale(0.8); opacity: 0.6; }
                }
                .character-left {
                  animation: bounceLeft 0.8s ease-in-out infinite;
                  transform-origin: 75px 140px;
                }
                .character-right {
                  animation: bounceRight 0.8s ease-in-out infinite;
                  animation-delay: 0.1s;
                  transform-origin: 125px 140px;
                }
                .center-heart {
                  animation: beatHeart 0.8s ease-in-out infinite;
                  transform-origin: center center;
                }
                .bg-star {
                  animation: spinStar 3s linear infinite;
                  transform-origin: center center;
                }
              `}</style>
            </defs>

            {/* Glowing yellow background star */}
            <path className="bg-star" d="M 100 20 L 105 38 L 123 38 L 108 48 L 114 66 L 100 55 L 86 66 L 92 48 L 77 38 L 95 38 Z" fill="#ffe066" opacity="0.75" transform="translate(0, -10)" />
            <path className="bg-star" d="M 30 130 L 32 138 L 40 138 L 33 142 L 35 150 L 30 145 L 25 150 L 27 142 L 20 138 L 28 138 Z" fill="#ffb3c6" opacity="0.6" />
            <path className="bg-star" d="M 170 110 L 172 118 L 180 118 L 173 122 L 175 130 L 170 125 L 165 130 L 167 122 L 160 118 L 168 118 Z" fill="#eae4f9" opacity="0.8" />

            {/* Giant Pulsing Heart Above */}
            <path className="center-heart" d="M 100 48 C 100 48 88 32 75 32 C 62 32 52 42 52 55 C 52 75 80 94 100 106 C 120 94 148 75 148 55 C 148 42 138 32 125 32 C 112 32 100 48 100 48 Z" fill="#ff477e" />

            {/* Hugging Character Left (Pink Bear) */}
            <g className="character-left">
              {/* Ears */}
              <circle cx="58" cy="95" r="12" fill="url(#bodyPink)" stroke="#4a1525" strokeWidth="2.5" />
              <circle cx="58" cy="95" r="7" fill="#ff85a1" />
              <circle cx="102" cy="95" r="12" fill="url(#bodyPink)" stroke="#4a1525" strokeWidth="2.5" />
              <circle cx="102" cy="95" r="7" fill="#ff85a1" />
              
              {/* Body */}
              <ellipse cx="80" cy="125" rx="35" ry="32" fill="url(#bodyPink)" stroke="#4a1525" strokeWidth="3" />
              
              {/* Happy closed squinty eyes */}
              <path d="M 66 117 Q 70 113 74 117" fill="none" stroke="#4a1525" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 86 117 Q 90 113 94 117" fill="none" stroke="#4a1525" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Nose and tiny smile */}
              <ellipse cx="80" cy="117" rx="2" ry="1.5" fill="#4a1525" />
              <path d="M 77 120 Q 80 123 83 120" fill="none" stroke="#4a1525" strokeWidth="2" strokeLinecap="round" />
              
              {/* Blushing cheeks */}
              <ellipse cx="62" cy="122" rx="5" ry="3" fill="#ff477e" opacity="0.6" />
              <ellipse cx="98" cy="122" rx="5" ry="3" fill="#ff477e" opacity="0.6" />
              
              {/* Outer arm */}
              <path d="M 54 130 Q 62 135 70 131" stroke="#4a1525" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M 54 130 Q 62 135 70 131" stroke="#ffd3df" strokeWidth="4" strokeLinecap="round" fill="none" />
              
              {/* Hugging arm (reaches right, overlapping cat body) */}
              <path d="M 88 124 C 98 124 104 122 108 125" stroke="#4a1525" strokeWidth="9" strokeLinecap="round" fill="none" />
              <path d="M 88 124 C 98 124 104 122 108 125" stroke="#ffd3df" strokeWidth="5" strokeLinecap="round" fill="none" />
            </g>

            {/* Hugging Character Right (White/Lavender Cat) */}
            <g className="character-right">
              {/* Cat Ears */}
              {/* Left ear */}
              <path d="M 90 105 L 95 82 L 110 100 Z" fill="url(#bodyLavender)" stroke="#4a1525" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M 94 102 L 97 86 L 106 99 Z" fill="#f3e8ff" />
              {/* Right ear */}
              <path d="M 130 100 L 145 82 L 150 105 Z" fill="url(#bodyLavender)" stroke="#4a1525" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M 134 99 L 143 86 L 146 102 Z" fill="#f3e8ff" />
              
              {/* Body */}
              <ellipse cx="120" cy="125" rx="35" ry="32" fill="url(#bodyLavender)" stroke="#4a1525" strokeWidth="3" />
              
              {/* Happy closed squinty eyes */}
              <path d="M 106 117 Q 110 113 114 117" fill="none" stroke="#4a1525" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 126 117 Q 130 113 134 117" fill="none" stroke="#4a1525" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Cat nose and mouth */}
              <path d="M 118.5 117 L 121.5 117 L 120 118.5 Z" fill="#4a1525" />
              <path d="M 116 120 Q 118 122 120 120 Q 122 122 124 120" fill="none" stroke="#4a1525" strokeWidth="2" strokeLinecap="round" />
              
              {/* Cat whiskers */}
              {/* Left side */}
              <path d="M 98 120 L 92 119" stroke="#4a1525" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 98 123 L 92 124" stroke="#4a1525" strokeWidth="1.5" strokeLinecap="round" />
              {/* Right side */}
              <path d="M 142 120 L 148 119" stroke="#4a1525" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 142 123 L 148 124" stroke="#4a1525" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Blushing cheeks */}
              <ellipse cx="102" cy="122" rx="5" ry="3" fill="#ff477e" opacity="0.6" />
              <ellipse cx="138" cy="122" rx="5" ry="3" fill="#ff477e" opacity="0.6" />
              
              {/* Outer arm */}
              <path d="M 146 130 Q 138 135 130 131" stroke="#4a1525" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M 146 130 Q 138 135 130 131" stroke="#eae4f9" strokeWidth="4" strokeLinecap="round" fill="none" />
              
              {/* Hugging arm (reaches left, overlapping bear body) */}
              <path d="M 112 130 C 102 130 96 128 92 131" stroke="#4a1525" strokeWidth="9" strokeLinecap="round" fill="none" />
              <path d="M 112 130 C 102 130 96 128 92 131" stroke="#eae4f9" strokeWidth="5" strokeLinecap="round" fill="none" />
            </g>

            {/* Sparkles / Joy decorations */}
            <g transform="translate(10, -5)">
              <path d="M 30 75 Q 35 75 35 70 Q 35 75 40 75 Q 35 75 35 80 Q 35 75 30 75 Z" fill="#ffe066" />
              <path d="M 160 65 Q 165 65 165 60 Q 165 65 170 65 Q 165 65 165 70 Q 165 65 160 65 Z" fill="#ffe066" />
            </g>
          </svg>
        </div>
      );

    case 'ask':
    default:
      return (
        <div className="illustration-container" style={{ width: '100%', height: '100%' }}>
          <svg viewBox="0 0 200 200" style={svgStyle} xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#fff0f3" />
              </linearGradient>
              <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff477e" />
                <stop offset="100%" stopColor="#ff85a1" />
              </linearGradient>
              <style>{`
                @keyframes bounceGentle {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(-6px); }
                }
                @keyframes eyesBlink {
                  0%, 95%, 100% { transform: scaleY(1); }
                  97% { transform: scaleY(0.1); }
                }
                @keyframes flowerSway {
                  0%, 100% { transform: rotate(0deg); }
                  50% { transform: rotate(15deg); }
                }
                .body-group {
                  animation: bounceGentle 2.4s ease-in-out infinite;
                  transform-origin: bottom center;
                }
                .eye-left, .eye-right {
                  animation: eyesBlink 4s infinite linear;
                  transform-origin: center center;
                }
                .eye-left {
                  transform-origin: 75px 105px;
                }
                .eye-right {
                  transform-origin: 125px 105px;
                }
                .flower-stem {
                  animation: flowerSway 1.8s ease-in-out infinite;
                  transform-origin: bottom center;
                }
              `}</style>
            </defs>

            {/* Glowing romantic radial shadow */}
            <circle cx="100" cy="110" r="75" fill="#ffe5ec" opacity="0.6" />

            {/* Blushing Chibi Bear */}
            <g className="body-group">
              {/* Left Bear Ear */}
              <circle cx="50" cy="65" r="22" fill="url(#bodyGrad)" stroke="#4a1525" strokeWidth="3" />
              <circle cx="50" cy="65" r="12" fill="#ffb3c6" />
              
              {/* Right Bear Ear */}
              <circle cx="150" cy="65" r="22" fill="url(#bodyGrad)" stroke="#4a1525" strokeWidth="3" />
              <circle cx="150" cy="65" r="12" fill="#ffb3c6" />

              {/* Main Body */}
              <ellipse cx="100" cy="115" rx="58" ry="52" fill="url(#bodyGrad)" stroke="#4a1525" strokeWidth="3.5" />

              {/* Adorable shiny pleading eyes */}
              <g className="eye-left">
                <circle cx="75" cy="105" r="10" fill="#4a1525" />
                {/* Highlights */}
                <circle cx="72" cy="101" r="3.5" fill="#ffffff" />
                <circle cx="78" cy="108" r="1.5" fill="#ffffff" />
              </g>

              <g className="eye-right">
                <circle cx="125" cy="105" r="10" fill="#4a1525" />
                {/* Highlights */}
                <circle cx="122" cy="101" r="3.5" fill="#ffffff" />
                <circle cx="128" cy="108" r="1.5" fill="#ffffff" />
              </g>

              {/* Blushing cheeks */}
              <ellipse cx="62" cy="118" rx="8" ry="4.5" fill="#ff85a1" opacity="0.7" />
              <ellipse cx="138" cy="118" rx="8" ry="4.5" fill="#ff85a1" opacity="0.7" />

              {/* Sweet small smile */}
              <path d="M 96 116 Q 100 120 104 116 Q 108 120 112 116" fill="none" stroke="#4a1525" strokeWidth="3" strokeLinecap="round" />

              {/* Arms holding a custom heart flower */}
              {/* Left hand */}
              <circle cx="65" cy="138" r="8" fill="#ffffff" stroke="#4a1525" strokeWidth="3" />

              {/* Heart Flower in right arm */}
              <g transform="translate(118, 120)" className="flower-stem">
                {/* Stem */}
                <path d="M 0 0 L 0 24" stroke="#4bc39e" strokeWidth="3.5" strokeLinecap="round" />
                {/* Leaf */}
                <path d="M 0 12 Q -8 8 0 4 Z" fill="#4bc39e" />
                {/* Heart Flower blossom */}
                <path d="M 0 -8 C 0 -8 -6 -16 -12 -16 C -18 -16 -22 -11 -22 -5 C -22 4 -10 12 0 18 C 10 12 22 4 22 -5 C 22 -11 18 -16 12 -16 C 6 -16 0 -8 0 -8 Z" fill="url(#heartGrad)" stroke="#4a1525" strokeWidth="2.5" transform="scale(0.55) translate(-10, -22)" />
              </g>

              {/* Right hand */}
              <circle cx="120" cy="138" r="8" fill="#ffffff" stroke="#4a1525" strokeWidth="3" />
            </g>
          </svg>
        </div>
      );
  }
}

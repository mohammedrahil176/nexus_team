import React, { useState, useEffect } from 'react';

interface TeamLogoProps {
  className?: string;
  size?: number | string;
  showGlow?: boolean;
  src?: string;
  alt?: string;
  variant?: 'mark' | 'badge' | 'banner';
}

export const TeamLogo: React.FC<TeamLogoProps> = ({ 
  className = "w-10 h-10", 
  size, 
  showGlow = true,
  src,
  alt = "RXA Team Logo",
  variant = 'badge'
}) => {
  const [customLogo, setCustomLogo] = useState<string | null>(src || null);

  useEffect(() => {
    if (src) {
      setCustomLogo(src);
      return;
    }

    let isMounted = true;
    fetch('/api/settings/brand_logo')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (isMounted && data && data.logoUrl) {
          setCustomLogo(data.logoUrl);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, [src]);

  return (
    <div 
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      aria-label={alt}
    >
      {showGlow && (
        <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-md scale-95 pointer-events-none" />
      )}

      {customLogo ? (
        <img
          src={customLogo}
          alt={alt}
          className="w-full h-full object-contain rounded-xl relative z-10 drop-shadow-md select-none border border-dark-border"
          onError={() => setCustomLogo(null)}
        />
      ) : variant === 'banner' ? (
        /* Widescreen Banner Variant */
        <svg
          viewBox="0 0 760 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 drop-shadow-md select-none"
        >
          <defs>
            <linearGradient id="rxa-chrome-b" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="18%" stopColor="#F1F5F9" />
              <stop offset="50%" stopColor="#CBD5E1" />
              <stop offset="82%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            <linearGradient id="rxa-electric-blue-b" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#004AD7" />
              <stop offset="25%" stopColor="#0062FF" />
              <stop offset="65%" stopColor="#0088FF" />
              <stop offset="100%" stopColor="#00B2FF" />
            </linearGradient>

            <filter id="rxa-blue-glow-b" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#0077FF" floodOpacity="0.8" />
              <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#38BDF8" floodOpacity="0.9" />
            </filter>

            <filter id="rxa-depth-b" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.9" />
            </filter>
          </defs>

          <g filter="url(#rxa-depth-b)" transform="translate(45, 0)">
            {/* LETTER R */}
            <g id="letter-R-b">
              <path
                d="
                  M 75 66
                  L 208 66
                  C 255 66 282 86 282 106
                  C 282 126 254 146 208 146
                  L 272 234
                  L 216 234
                  L 158 168
                  L 102 234
                  L 46 234
                  L 104 146
                  L 194 146
                  C 218 146 234 136 234 124
                  C 234 112 218 102 194 102
                  L 38 102
                  L 75 66
                  Z
                "
                fill="url(#rxa-chrome-b)"
              />
              <path d="M 75 66 L 208 66 L 204 70 L 78 70 Z" fill="#FFFFFF" opacity="0.95" />
            </g>

            {/* LETTER X */}
            <g id="letter-X-b">
              <polygon points="290,66 338,66 476,234 428,234" fill="url(#rxa-chrome-b)" />
              <line x1="290" y1="66" x2="338" y2="66" stroke="#FFFFFF" strokeWidth="1.5" />
              <polygon
                points="428,66 476,66 338,234 290,234"
                fill="url(#rxa-electric-blue-b)"
                filter="url(#rxa-blue-glow-b)"
              />
              <line x1="428" y1="66" x2="476" y2="66" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="290" y1="234" x2="338" y2="234" stroke="#0035A8" strokeWidth="2" />
            </g>

            {/* LETTER A */}
            <g id="letter-A-b">
              <path
                d="
                  M 450 234
                  L 530 66
                  L 565 66
                  L 645 234
                  L 598 234
                  L 547 126
                  L 498 234
                  Z
                "
                fill="url(#rxa-chrome-b)"
              />
              <polygon points="530,66 565,66 562,70 533,70" fill="#FFFFFF" opacity="0.95" />
            </g>
          </g>
        </svg>
      ) : (
        /* Badge / Square / Circular Avatar Variant */
        <svg
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10 drop-shadow-md select-none"
        >
          <defs>
            <linearGradient id="rxa-chrome-m" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="20%" stopColor="#F1F5F9" />
              <stop offset="55%" stopColor="#CBD5E1" />
              <stop offset="85%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            <linearGradient id="rxa-blue-m" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#004AD7" />
              <stop offset="25%" stopColor="#0062FF" />
              <stop offset="65%" stopColor="#0088FF" />
              <stop offset="100%" stopColor="#00B2FF" />
            </linearGradient>

            <filter id="rxa-blue-glow-m" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#0077FF" floodOpacity="0.8" />
              <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="#38BDF8" floodOpacity="0.9" />
            </filter>

            <filter id="rxa-depth-m" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.9" />
            </filter>
          </defs>

          {/* Deep Black Rounded Container */}
          <rect width="500" height="500" rx="60" fill="#000000" />
          <rect width="496" height="496" x="2" y="2" rx="58" stroke="#1f242e" strokeWidth="3" />

          {/* Centered Scaled RXA Logo */}
          <g id="rxa-brand-mark" filter="url(#rxa-depth-m)" transform="translate(48, 172) scale(0.62)">
            {/* LETTER R */}
            <g id="letter-R-m">
              <path
                d="
                  M 75 66
                  L 208 66
                  C 255 66 282 86 282 106
                  C 282 126 254 146 208 146
                  L 272 234
                  L 216 234
                  L 158 168
                  L 102 234
                  L 46 234
                  L 104 146
                  L 194 146
                  C 218 146 234 136 234 124
                  C 234 112 218 102 194 102
                  L 38 102
                  L 75 66
                  Z
                "
                fill="url(#rxa-chrome-m)"
              />
              <path d="M 75 66 L 208 66 L 204 70 L 78 70 Z" fill="#FFFFFF" opacity="0.95" />
            </g>

            {/* LETTER X */}
            <g id="letter-X-m">
              <polygon points="290,66 338,66 476,234 428,234" fill="url(#rxa-chrome-m)" />
              <line x1="290" y1="66" x2="338" y2="66" stroke="#FFFFFF" strokeWidth="1.5" />

              <polygon
                points="428,66 476,66 338,234 290,234"
                fill="url(#rxa-blue-m)"
                filter="url(#rxa-blue-glow-m)"
              />
              <line x1="428" y1="66" x2="476" y2="66" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="290" y1="234" x2="338" y2="234" stroke="#0035A8" strokeWidth="2" />
            </g>

            {/* LETTER A */}
            <g id="letter-A-m">
              <path
                d="
                  M 450 234
                  L 530 66
                  L 565 66
                  L 645 234
                  L 598 234
                  L 547 126
                  L 498 234
                  Z
                "
                fill="url(#rxa-chrome-m)"
              />
              <polygon points="530,66 565,66 562,70 533,70" fill="#FFFFFF" opacity="0.95" />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
};

export default TeamLogo;

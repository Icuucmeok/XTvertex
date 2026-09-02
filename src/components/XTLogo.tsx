import React from 'react';

interface XTLogoProps {
  className?: string;
  size?: number | string;
  showText?: boolean;
  textColor?: string;
  isDarkBackground?: boolean;
}

export const XTLogo: React.FC<XTLogoProps> = ({
  className = '',
  size = 40,
  showText = false,
  textColor = 'text-slate-900',
  isDarkBackground = false,
}) => {
  const numericHeight = typeof size === 'number' ? size : 40;
  const computedWidth = typeof size === 'number' ? size * 2.5 : 'auto';

  // Charcoal color adapts for optimal contrast on dark backgrounds
  const charcoalColor = isDarkBackground ? '#E2E8F0' : '#2D2E32';
  const redColor = '#E51824';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
      {/* Precision Vector XT Monogram (matching exact geometry and angles of uploaded mark) */}
      <svg
        width={computedWidth}
        height={numericHeight}
        viewBox="0 0 520 216"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 hover:scale-[1.03]"
        style={{ display: 'block' }}
        aria-label="XT Logo"
      >
        {/* 1. Top-Left Charcoal Stroke of the X */}
        <path
          d="
            M 32 18
            L 106 18
            L 150 62
            L 116 96
            L 72 52
            L 32 18
            Z
          "
          fill={charcoalColor}
        />

        {/* 2. Bottom-Right Charcoal Stroke of the X */}
        <path
          d="
            M 166 118
            L 202 154
            L 282 198
            L 214 198
            L 166 118
            Z
          "
          fill={charcoalColor}
        />

        {/* 3. Continuous Aerodynamic Red 'XT' Structure: X upward diagonal seamlessly flowing into T crossbar & stem */}
        <path
          d="
            M 32 198
            L 98 198
            L 220 76
            Q 240 18 270 18
            L 504 18
            L 468 62
            L 410 62
            L 410 198
            L 354 198
            L 354 62
            L 224 62
            L 32 198
            Z
          "
          fill={redColor}
        />
      </svg>

      {showText && (
        <span className={`font-black text-xl tracking-tight ${textColor} uppercase font-['Outfit']`}>
          XT <span className="text-red-600">VERTEX</span>
        </span>
      )}
    </div>
  );
};

export default XTLogo;



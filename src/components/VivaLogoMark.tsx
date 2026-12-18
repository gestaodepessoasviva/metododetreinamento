import React from 'react';

interface VivaLogoMarkProps {
  className?: string;
  variant?: 'onLight' | 'onOrange';
}

/**
 * Símbolo oficial VIVA Eventos (Brandbook):
 * - onLight (Símbolo sobre branco): V arredondado cinza (#6D6E71) + triângulo invertido laranja (#FC5B00)
 * - onOrange (Símbolo reduzido): V arredondado branco + triângulo invertido branco
 */
export const VivaLogoMark: React.FC<VivaLogoMarkProps> = ({
  className = 'h-9 w-9',
  variant = 'onLight',
}) => {
  const strokeColor = variant === 'onOrange' ? '#FFFFFF' : '#6D6E71';
  const fillColor = variant === 'onOrange' ? '#FFFFFF' : '#FC5B00';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VIVA Eventos"
    >
      {/* V arredondado oficial */}
      <path
        d="M11 13L30.2 52.2C30.95 53.7 33.05 53.7 33.8 52.2L53 13"
        stroke={strokeColor}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Triângulo invertido laranja/branco no centro superior */}
      <path
        d="M21.8 12.2H42.2C43.5 12.2 44.3 13.6 43.65 14.75L33.45 34.4C32.8 35.65 31.2 35.65 30.55 34.4L20.35 14.75C19.7 13.6 20.5 12.2 21.8 12.2Z"
        fill={fillColor}
      />
    </svg>
  );
};

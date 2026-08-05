import React from 'react';

export type LogoVariant = 'horizontal' | 'compact' | 'icon' | 'white' | 'dark';

interface GraminLogoProps {
  variant?: LogoVariant;
  height?: number | string;
  className?: string;
  onClick?: () => void;
}

export const GraminLogo: React.FC<GraminLogoProps> = ({
  variant = 'horizontal',
  height = 48,
  className = '',
  onClick,
}) => {
  // Determine SVG file path or inline render
  const getAssetPath = () => {
    switch (variant) {
      case 'icon':
        return '/assets/logo/gramin-icon.svg';
      case 'compact':
        return '/assets/logo/gramin-header-logo-compact.svg';
      case 'white':
        return '/assets/logo/gramin-header-logo-white.svg';
      case 'dark':
        return '/assets/logo/gramin-header-logo-dark.svg';
      case 'horizontal':
      default:
        return '/assets/logo/gramin-header-logo.svg';
    }
  };

  return (
    <div
      className={`inline-flex items-center select-none cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98] ${className}`}
      onClick={onClick}
      style={{ height: typeof height === 'number' ? `${height}px` : height }}
    >
      <img
        src={getAssetPath()}
        alt="GRAMIN SMART GP Logo"
        className="h-full w-auto object-contain max-h-full"
        style={{ height: typeof height === 'number' ? `${height}px` : height }}
      />
    </div>
  );
};

export default GraminLogo;

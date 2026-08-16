interface SailboatIconProps {
  size?: number;
  className?: string;
}

export function Sailboat({ size = 16, className = '' }: SailboatIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
    >
      {/* Mast */}
      <rect x="7" y="1" width="1" height="9" fill="currentColor" />
      {/* Sail */}
      <rect x="2" y="2" width="5" height="1" fill="currentColor" />
      <rect x="3" y="3" width="4" height="1" fill="currentColor" />
      <rect x="4" y="4" width="3" height="1" fill="currentColor" />
      <rect x="5" y="5" width="2" height="1" fill="currentColor" />
      <rect x="6" y="6" width="1" height="3" fill="currentColor" />
      {/* Hull */}
      <rect x="3" y="10" width="10" height="1" fill="currentColor" />
      <rect x="2" y="11" width="12" height="1" fill="currentColor" />
      <rect x="3" y="12" width="10" height="1" fill="currentColor" />
      <rect x="4" y="13" width="8" height="1" fill="currentColor" />
    </svg>
  );
}

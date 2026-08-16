interface RunnerIconProps {
  size?: number;
  className?: string;
}

export function RunnerIcon({ size = 16, className = '' }: RunnerIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
    >
      {/* Head */}
      <rect x="9" y="1" width="3" height="3" fill="currentColor" />
      {/* Torso - leaning forward */}
      <rect x="7" y="4" width="4" height="1" fill="currentColor" />
      <rect x="6" y="5" width="5" height="1" fill="currentColor" />
      <rect x="5" y="6" width="5" height="1" fill="currentColor" />
      <rect x="5" y="7" width="4" height="1" fill="currentColor" />
      {/* Front arm */}
      <rect x="10" y="5" width="2" height="1" fill="currentColor" />
      <rect x="11" y="6" width="2" height="1" fill="currentColor" />
      <rect x="12" y="7" width="1" height="2" fill="currentColor" />
      {/* Back arm */}
      <rect x="4" y="5" width="1" height="1" fill="currentColor" />
      <rect x="3" y="6" width="1" height="2" fill="currentColor" />
      {/* Front leg - stride forward */}
      <rect x="9" y="8" width="2" height="1" fill="currentColor" />
      <rect x="10" y="9" width="2" height="1" fill="currentColor" />
      <rect x="11" y="10" width="2" height="1" fill="currentColor" />
      <rect x="12" y="11" width="2" height="1" fill="currentColor" />
      {/* Back leg - stride back */}
      <rect x="6" y="8" width="2" height="1" fill="currentColor" />
      <rect x="4" y="9" width="3" height="1" fill="currentColor" />
      <rect x="2" y="10" width="3" height="1" fill="currentColor" />
      <rect x="1" y="11" width="2" height="1" fill="currentColor" />
    </svg>
  );
}

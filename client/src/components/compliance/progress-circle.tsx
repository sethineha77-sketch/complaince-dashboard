interface ProgressCircleProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function ProgressCircle({ 
  progress, 
  size = 48, 
  strokeWidth = 3,
  className = ""
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getProgressColor = (progress: number) => {
    if (progress === 0) return "text-red-500";
    if (progress < 50) return "text-amber-500";
    if (progress < 100) return "text-blue-500";
    return "text-green-500";
  };

  const getBackgroundColor = (progress: number) => {
    if (progress === 0) return "text-red-200";
    if (progress < 50) return "text-amber-200";
    if (progress < 100) return "text-blue-200";
    return "text-green-200";
  };

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg 
        className="transform -rotate-90" 
        width={size} 
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className={getBackgroundColor(progress)}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={`${getProgressColor(progress)} progress-circle`}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-xs font-bold ${getProgressColor(progress).replace('text-', 'text-').replace('-500', '-700')}`}>
          {progress}%
        </span>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  animate?: boolean;
}

export function ScoreRing({ 
  score, 
  size = 80, 
  strokeWidth = 6, 
  className = '',
  animate = true 
}: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circleRef = useRef<SVGCircleElement>(null);
  
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;
  
  useEffect(() => {
    if (!animate) {
      setAnimatedScore(score);
      return;
    }
    
    const duration = 1200;
    const startTime = performance.now();
    const startValue = 0;
    
    const animateScore = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentScore = Math.round(startValue + (score - startValue) * easeOut);
      
      setAnimatedScore(currentScore);
      
      if (progress < 1) {
        requestAnimationFrame(animateScore);
      }
    };
    
    requestAnimationFrame(animateScore);
  }, [score, animate]);
  
  let scoreColor = '#4F6DF5';
  if (score >= 80) scoreColor = '#22C55E';
  else if (score >= 60) scoreColor = '#4F6DF5';
  else if (score >= 40) scoreColor = '#EAB308';
  else scoreColor = '#EF4444';
  
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        className="score-ring"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="score-ring-circle"
        />
        {/* Progress circle */}
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="score-ring-progress"
          style={{
            stroke: scoreColor,
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-medium text-ink">
          {animatedScore}%
        </span>
      </div>
    </div>
  );
}

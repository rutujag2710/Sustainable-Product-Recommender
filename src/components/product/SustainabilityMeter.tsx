import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SustainabilityMeterProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function SustainabilityMeter({ 
  score, 
  size = 'md', 
  showLabel = true 
}: SustainabilityMeterProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  // Size configurations
  const sizeConfig = {
    sm: { height: 'h-2', width: 'w-24', text: 'text-sm' },
    md: { height: 'h-4', width: 'w-48', text: 'text-base' },
    lg: { height: 'h-6', width: 'w-64', text: 'text-lg' }
  };

  const config = sizeConfig[size];

  // Color based on score
  const getColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    if (score >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="space-y-2">
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className={`font-semibold text-neutral-700 ${config.text}`}>
            Sustainability Score
          </span>
          <div className="flex items-center space-x-2">
            <span className={`font-bold text-neutral-900 ${config.text}`}>
              {score}/100
            </span>
            <span className={`text-sm px-2 py-1 rounded-full ${
              score >= 80 ? 'bg-green-100 text-green-800' :
              score >= 60 ? 'bg-yellow-100 text-yellow-800' :
              score >= 40 ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {getScoreLabel(score)}
            </span>
          </div>
        </div>
      )}
      
      <div className={`${config.width} ${config.height} bg-gray-200 rounded-full overflow-hidden`}>
        <motion.div
          className={`${config.height} ${getColor(score)} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${animatedScore}%` }}
          transition={{ 
            duration: 1.5, 
            ease: "easeOut",
            delay: 0.2
          }}
        />
      </div>
    </div>
  );
}
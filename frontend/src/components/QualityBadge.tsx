import React from 'react';

type QualityBadgeProps = {
  score: number;
};

const qualityLabel = (score: number) => {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Poor';
};

const QualityBadge = ({ score }: QualityBadgeProps) => {
  return (
    <div className="rounded-full bg-blush-500/90 px-2 py-1 text-xs font-semibold text-white shadow">
      {score} · {qualityLabel(score)}
    </div>
  );
};

export default QualityBadge;

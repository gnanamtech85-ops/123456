import React from 'react';
import { UserGroupIcon } from '@heroicons/react/24/solid';

type FaceDetectionIndicatorProps = {
  count: number;
  redEyeDetected?: boolean;
};

const FaceDetectionIndicator = ({ count, redEyeDetected }: FaceDetectionIndicatorProps) => {
  return (
    <div className="flex items-center gap-1 rounded-full bg-slate-900/70 px-2 py-1 text-xs text-white">
      <UserGroupIcon className="h-3 w-3 text-blush-200" />
      <span>{count} faces</span>
      {redEyeDetected && <span className="ml-1 rounded bg-red-500 px-1 text-[10px]">Red-eye</span>}
    </div>
  );
};

export default FaceDetectionIndicator;

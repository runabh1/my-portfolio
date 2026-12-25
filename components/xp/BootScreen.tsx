import React, { useEffect } from 'react';
import { XPFlag } from './XPFlag';

interface BootScreenProps {
  onComplete: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      onClick={onComplete}
      className="fixed inset-0 bg-black text-white flex flex-col items-center justify-between py-10 px-6 cursor-pointer select-none"
      role="button"
      tabIndex={0}
      aria-label="Booting ArunabhXP, click to continue"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onComplete();
      }}
    >
      <div className="text-xs text-gray-400 tracking-wide">
        For the best experience, press <span className="text-gray-200 font-semibold">F11</span> for Full Screen
      </div>

      <div className="flex flex-col items-center">
        <div className="flex items-end gap-3 mb-2">
          <XPFlag className="w-16 h-16 -rotate-6" />
          <div className="flex items-baseline">
            <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Arunabh
            </span>
            <span className="text-xl sm:text-2xl font-bold text-[#ff5a26] ml-1 -translate-y-4">
              xp
            </span>
          </div>
        </div>
        <p className="text-sm text-gray-300 tracking-widest uppercase mb-10">
          Software Engineer
        </p>

        {/* Classic XP segmented loading bar */}
        <div className="w-56 h-4 rounded-sm border-2 border-[#6e6e6e] bg-black p-0.5 overflow-hidden relative shadow-inner">
          <div className="xp-boot-bar flex gap-1 h-full">
            <div className="w-3 h-full bg-gradient-to-b from-[#7bb6ff] via-[#2b71e8] to-[#1a4bb8] rounded-[1px]" />
            <div className="w-3 h-full bg-gradient-to-b from-[#7bb6ff] via-[#2b71e8] to-[#1a4bb8] rounded-[1px]" />
            <div className="w-3 h-full bg-gradient-to-b from-[#7bb6ff] via-[#2b71e8] to-[#1a4bb8] rounded-[1px]" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl flex items-center justify-between text-xs text-gray-400">
        <span>Copyright © 2026 Arunabh Bhattacharyya</span>
        <span className="font-semibold text-gray-300 tracking-wide">Portfolio®</span>
      </div>
    </div>
  );
};

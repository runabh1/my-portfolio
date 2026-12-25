import React from 'react';
import { XPFlag } from './XPFlag';

interface LoginScreenProps {
  avatarUrl: string;
  onLogin: () => void;
  onRestart: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  avatarUrl,
  onLogin,
  onRestart,
}) => {
  return (
    <div className="fixed inset-0 flex flex-col justify-between bg-[#5a7edc] text-white select-none">
      {/* Top XP Welcome Bar */}
      <div className="h-20 bg-gradient-to-b from-[#00309c] to-[#0038b8] border-b-2 border-[#f59e0b]/70 flex items-center px-8">
        <span className="text-lg font-semibold tracking-wide text-blue-100">
          Welcome
        </span>
      </div>

      {/* Center Split */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 px-6 bg-gradient-to-b from-[#5a7edc] via-[#6b8ee8] to-[#5a7edc]">
        {/* Left Branding */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right max-w-xs">
          <div className="flex items-center gap-2 mb-2">
            <XPFlag className="w-12 h-12" />
            <div className="flex items-baseline">
              <span className="text-3xl font-bold tracking-tight">Arunabh</span>
              <span className="text-base font-bold text-[#ff6a33] ml-1 -translate-y-3">
                xp
              </span>
            </div>
          </div>
          <p className="text-sm text-blue-100">
            To begin, click your user name
          </p>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block w-px h-56 bg-gradient-to-b from-transparent via-white/50 to-transparent" />

        {/* Right User Card */}
        <div>
          <button
            onClick={onLogin}
            className="group flex items-center gap-4 p-3 pr-8 rounded-lg bg-[#245edc]/50 hover:bg-[#1941a5]/80 border border-white/30 hover:border-yellow-300/80 transition-all shadow-lg cursor-pointer text-left"
          >
            <div className="w-16 h-16 rounded-md overflow-hidden border-2 border-yellow-300 shadow-md bg-blue-900 shrink-0">
              <img
                src={avatarUrl}
                alt="Arunabh Bhattacharyya"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-lg font-bold text-white group-hover:text-yellow-200">
                Arunabh Bhattacharyya
              </div>
              <div className="text-xs text-blue-100">
                Log in as Arunabh
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom XP Welcome Bar */}
      <div className="h-20 bg-gradient-to-t from-[#00309c] to-[#0038b8] border-t-2 border-[#f59e0b]/70 flex items-center justify-between px-6 sm:px-10">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#1941a5] hover:bg-[#245edc] border border-white/30 text-xs font-semibold transition-colors cursor-pointer"
        >
          <span className="w-4 h-4 rounded-sm bg-[#e84c22] inline-flex items-center justify-center text-[10px] font-bold">
            ↻
          </span>
          Restart ArunabhXP
        </button>
        <p className="hidden sm:block text-xs text-blue-100/90 max-w-md text-right">
          After you log on, you can explore projects, resume, and interactive XP apps.
        </p>
      </div>
    </div>
  );
};

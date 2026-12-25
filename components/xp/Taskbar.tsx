import React, { useState, useEffect } from 'react';
import { AppId, XPWindowState } from '../../xpTypes';
import { XPFlag } from './XPFlag';
import { isSoundMuted, toggleSoundMute } from './xpSounds';

interface TaskbarProps {
  windows: XPWindowState[];
  activeWindowId: AppId | null;
  startMenuOpen: boolean;
  onToggleStartMenu: () => void;
  onTabClick: (id: AppId) => void;
  onQuickStart: () => void;
  onToggleMessenger: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  activeWindowId,
  startMenuOpen,
  onToggleStartMenu,
  onTabClick,
  onQuickStart,
  onToggleMessenger,
}) => {
  const [time, setTime] = useState(() => new Date());
  const [muted, setMuted] = useState(() => isSoundMuted());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 15000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-9 xp-taskbar flex items-center justify-between z-[9999] select-none"
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Left: Start Button + Open Window Tabs */}
      <div className="flex items-center h-full flex-1 min-w-0">
        <button
          onClick={onToggleStartMenu}
          aria-label="Start Menu"
          className={`h-full px-3.5 flex items-center gap-1.5 xp-start-btn text-white font-bold italic text-sm tracking-wide shrink-0 cursor-pointer ${
            startMenuOpen ? 'brightness-90' : ''
          }`}
        >
          <XPFlag className="w-4 h-4" />
          <span>start</span>
        </button>

        {/* Open Window Tabs */}
        <div className="flex items-center gap-1 px-2 overflow-x-auto flex-1">
          {openWindows.map((win) => {
            const isActive = win.id === activeWindowId && !win.isMinimized;
            return (
              <button
                key={win.id}
                onClick={() => onTabClick(win.id)}
                className={`h-7 px-2.5 min-w-[110px] max-w-[165px] flex items-center gap-1.5 text-white text-xs truncate cursor-pointer ${
                  isActive ? 'xp-tab-active font-bold' : 'xp-tab'
                }`}
              >
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: System Tray */}
      <div className="h-full px-3 flex items-center gap-2.5 xp-tray text-white text-xs shrink-0">
        <button
          onClick={onQuickStart}
          title="Quick Start: Open About Me & Projects"
          className="hover:bg-white/20 px-1.5 py-0.5 rounded text-[11px] font-semibold cursor-pointer"
        >
          ⚡ Quick Start
        </button>
        <button
          onClick={onToggleMessenger}
          title="ArunabhBot Messenger"
          className="hover:bg-white/20 p-1 rounded cursor-pointer"
        >
          💬
        </button>
        <button
          onClick={() => setMuted(toggleSoundMute())}
          title={muted ? 'Unmute Sounds' : 'Mute Sounds'}
          aria-label={muted ? 'Unmute Sounds' : 'Mute Sounds'}
          className="hover:bg-white/20 p-1 rounded cursor-pointer"
        >
          {muted ? '🔇' : '🔊'}
        </button>
        <span className="font-medium tabular-nums">{formattedTime}</span>
      </div>
    </div>
  );
};

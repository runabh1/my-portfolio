import React from 'react';
import { AppId } from '../../xpTypes';
import { XPIcon } from './XPIcon';

interface StartMenuProps {
  isOpen: boolean;
  avatarUrl: string;
  onOpenApp: (id: AppId) => void;
  onLogOff: () => void;
  onShutDown: () => void;
  onClose: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({
  isOpen,
  avatarUrl,
  onOpenApp,
  onLogOff,
  onShutDown,
  onClose,
}) => {
  if (!isOpen) return null;

  const pinnedApps: { id: AppId; label: string; sub: string; icon: string }[] = [
    { id: 'projects', label: 'My Projects', sub: 'View my GitHub work', icon: '🌐' },
    { id: 'contact', label: 'Contact Me', sub: 'Send me a message', icon: '✉️' },
    { id: 'about', label: 'About Me', sub: 'Bio, skills & experience', icon: '👤' },
    { id: 'resume', label: 'My Resume', sub: 'View or download PDF', icon: '📄' },
    { id: 'minesweeper', label: 'Minesweeper', sub: 'Classic XP game', icon: '💣' },
    { id: 'paint', label: 'Paint', sub: 'Draw on canvas', icon: '🎨' },
    { id: 'notepad', label: 'Notepad', sub: 'Quick notes', icon: '📝' },
    { id: 'cmd', label: 'Command Prompt', sub: 'Interactive terminal', icon: '💻' },
  ];

  const externalLinks = [
    { label: 'GitHub', url: 'https://github.com/runabh1', icon: '🐙' },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/arunabh-bhattacharyya-497523250/',
      icon: '💼',
    },
    { label: 'Instagram', url: 'https://www.instagram.com/runabh_/', icon: '📸' },
  ];

  return (
    <div
      className="fixed bottom-9 left-0 w-[340px] sm:w-[380px] rounded-tr-lg rounded-tl-lg overflow-hidden shadow-2xl border-2 border-[#0054e3] z-[9998]"
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Top User Header */}
      <div className="h-14 px-3 flex items-center gap-3 bg-gradient-to-b from-[#1f62d8] via-[#2b71e8] to-[#1a55c6] border-b border-[#f59e0b]">
        <img
          src={avatarUrl}
          alt="Arunabh Bhattacharyya"
          className="w-10 h-10 rounded border-2 border-white/80 object-cover shadow"
        />
        <span className="text-white font-bold text-sm drop-shadow">
          Arunabh Bhattacharyya
        </span>
      </div>

      {/* Two-Column Body */}
      <div className="flex bg-white min-h-[300px]">
        {/* Left White Column */}
        <div className="w-[56%] p-1.5 flex flex-col gap-0.5 border-r border-[#9bb5e8]">
          {pinnedApps.map((app) => (
            <button
              key={app.id}
              onClick={() => {
                onOpenApp(app.id);
                onClose();
              }}
              className="flex items-center gap-2.5 p-1.5 rounded hover:bg-[#316ac5] hover:text-white text-left group cursor-pointer"
            >
              <XPIcon id={app.id} className="w-6 h-6 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-gray-900 group-hover:text-white truncate">
                  {app.label}
                </div>
                <div className="text-[10px] text-gray-500 group-hover:text-blue-100 truncate">
                  {app.sub}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Right Light-Blue Column */}
        <div className="w-[44%] bg-[#d3e5fa] p-2 flex flex-col gap-1 text-[#00136b]">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#215dc6] px-1.5 mb-0.5">
            Social & Links
          </div>
          {externalLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center gap-2 px-1.5 py-1.5 rounded hover:bg-[#316ac5] hover:text-white text-xs font-semibold"
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}

          <div className="my-1.5 border-t border-[#a8c4eb]" />

          <div className="text-[10px] font-bold uppercase tracking-wider text-[#215dc6] px-1.5 mb-0.5">
            System
          </div>
          <button
            onClick={() => {
              onOpenApp('about');
              onClose();
            }}
            className="flex items-center gap-2 px-1.5 py-1.5 rounded hover:bg-[#316ac5] hover:text-white text-xs font-semibold text-left cursor-pointer"
          >
            <span>⚙️</span>
            <span>Skills & Tech</span>
          </button>
          <button
            onClick={() => {
              onOpenApp('resume');
              onClose();
            }}
            className="flex items-center gap-2 px-1.5 py-1.5 rounded hover:bg-[#316ac5] hover:text-white text-xs font-semibold text-left cursor-pointer"
          >
            <span>📁</span>
            <span>Resume PDF</span>
          </button>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="h-10 px-3 flex items-center justify-end gap-3 bg-gradient-to-t from-[#1941a5] to-[#3168d5] border-t border-[#5a8be6]">
        <button
          onClick={() => {
            onClose();
            onLogOff();
          }}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
        >
          <span className="w-4 h-4 rounded-sm bg-amber-500 inline-flex items-center justify-center text-[10px]">
            🔑
          </span>
          Log Off
        </button>
        <button
          onClick={() => {
            onClose();
            onShutDown();
          }}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/15 text-white text-xs font-semibold cursor-pointer"
        >
          <span className="w-4 h-4 rounded-sm bg-red-600 inline-flex items-center justify-center text-[10px]">
            ⏻
          </span>
          Shut Down
        </button>
      </div>
    </div>
  );
};

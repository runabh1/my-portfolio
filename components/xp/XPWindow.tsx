import React, { useState, useRef, useEffect } from 'react';
import { XPWindowState } from '../../xpTypes';

interface XPWindowProps {
  win: XPWindowState;
  isActive: boolean;
  icon: React.ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (pos: { x: number; y: number }) => void;
  children: React.ReactNode;
}

export const XPWindow: React.FC<XPWindowProps> = ({
  win,
  isActive,
  icon,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}) => {
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!dragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nextX = Math.max(0, Math.min(window.innerWidth - 160, e.clientX - dragOffset.current.x));
      const nextY = Math.max(0, Math.min(window.innerHeight - 80, e.clientY - dragOffset.current.y));
      onMove({ x: nextX, y: nextY });
    };

    const handleMouseUp = () => setDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragging, onMove]);

  if (!win.isOpen || win.isMinimized) return null;

  const style: React.CSSProperties = win.isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 36px)',
        zIndex: win.zIndex,
      }
    : {
        top: win.position.y,
        left: win.position.x,
        width: Math.min(win.size.width, window.innerWidth - 16),
        height: Math.min(win.size.height, window.innerHeight - 52),
        zIndex: win.zIndex,
      };

  return (
    <div
      style={style}
      onMouseDown={onFocus}
      className={`fixed flex flex-col xp-window ${
        isActive ? '' : 'xp-window-inactive'
      }`}
    >
      {/* Titlebar */}
      <div
        onMouseDown={(e) => {
          if (win.isMaximized) return;
          if ((e.target as HTMLElement).closest('button')) return;
          dragOffset.current = {
            x: e.clientX - win.position.x,
            y: e.clientY - win.position.y,
          };
          setDragging(true);
        }}
        onDoubleClick={onToggleMaximize}
        className={`h-8 px-2 flex items-center justify-between cursor-move shrink-0 ${
          isActive ? 'xp-titlebar' : 'xp-titlebar-inactive'
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-4 h-4 flex items-center justify-center shrink-0">
            {icon}
          </span>
          <span className="text-white text-xs font-bold truncate drop-shadow-sm">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onMinimize}
            title="Minimize"
            aria-label={`Minimize ${win.title}`}
            className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#4993f8] to-[#1a55d4] border border-white/70 text-white text-xs font-bold flex items-center justify-center hover:brightness-110 cursor-pointer"
          >
            _
          </button>
          <button
            onClick={onToggleMaximize}
            title={win.isMaximized ? 'Restore' : 'Maximize'}
            aria-label={`Maximize ${win.title}`}
            className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#4993f8] to-[#1a55d4] border border-white/70 text-white text-[10px] font-bold flex items-center justify-center hover:brightness-110 cursor-pointer"
          >
            □
          </button>
          <button
            onClick={onClose}
            title="Close"
            aria-label={`Close ${win.title}`}
            className="w-5 h-5 rounded-[3px] bg-gradient-to-b from-[#f06e54] to-[#c92c14] border border-white/70 text-white text-xs font-bold flex items-center justify-center hover:brightness-110 cursor-pointer"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 overflow-hidden flex flex-col bg-[#ece9d8] text-gray-900">
        {children}
      </div>
    </div>
  );
};

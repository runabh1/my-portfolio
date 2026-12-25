import React, { useState, useEffect, useCallback } from 'react';
import { GitHubUser, GitHubRepo } from './types';
import { fetchUserProfile, fetchUserRepos } from './services/githubService';
import { AppId, OSPhase, XPWindowState } from './xpTypes';
import { BootScreen } from './components/xp/BootScreen';
import { LoginScreen } from './components/xp/LoginScreen';
import { XPWindow } from './components/xp/XPWindow';
import { Taskbar } from './components/xp/Taskbar';
import { StartMenu } from './components/xp/StartMenu';
import { MessengerToast } from './components/xp/MessengerToast';
import { AboutApp } from './components/xp/apps/AboutApp';
import { ProjectsApp } from './components/xp/apps/ProjectsApp';
import { ResumeApp } from './components/xp/apps/ResumeApp';
import { ContactApp } from './components/xp/apps/ContactApp';
import { CmdApp } from './components/xp/apps/CmdApp';
import { NotepadApp } from './components/xp/apps/NotepadApp';
import { PaintApp } from './components/xp/apps/PaintApp';
import { MinesweeperApp } from './components/xp/apps/MinesweeperApp';
import { XPIcon } from './components/xp/XPIcon';
import {
  playClickSound,
  playNotifySound,
  playShutdownSound,
  playStartupSound,
  playWindowOpenSound,
} from './components/xp/xpSounds';

const GITHUB_USERNAME = 'runabh1';
const AVATAR_URL =
  'https://ik.imagekit.io/0hygozmgt/WhatsApp%20Image%202025-11-28%20at%208.47.17%20PM.jpeg';

const INITIAL_WINDOWS: XPWindowState[] = [
  {
    id: 'about',
    title: 'About Me',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 110, y: 40 },
    size: { width: 720, height: 480 },
  },
  {
    id: 'projects',
    title: 'My Projects - Internet Explorer',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 11,
    position: { x: 150, y: 65 },
    size: { width: 760, height: 500 },
  },
  {
    id: 'resume',
    title: 'My Resume',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 12,
    position: { x: 180, y: 50 },
    size: { width: 740, height: 520 },
  },
  {
    id: 'contact',
    title: 'Contact Me - Outlook Express',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 13,
    position: { x: 200, y: 80 },
    size: { width: 640, height: 470 },
  },
  {
    id: 'cmd',
    title: 'Command Prompt',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 14,
    position: { x: 220, y: 100 },
    size: { width: 560, height: 360 },
  },
  {
    id: 'notepad',
    title: 'Untitled - Notepad',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 15,
    position: { x: 240, y: 110 },
    size: { width: 500, height: 360 },
  },
  {
    id: 'paint',
    title: 'untitled - Paint',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 16,
    position: { x: 190, y: 70 },
    size: { width: 580, height: 430 },
  },
  {
    id: 'minesweeper',
    title: 'Minesweeper',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 17,
    position: { x: 280, y: 90 },
    size: { width: 300, height: 340 },
  },
];

const DESKTOP_ICONS: { id: AppId; label: string; icon: string }[] = [
  { id: 'about', label: 'About Me', icon: '👤' },
  { id: 'resume', label: 'My Resume', icon: '📄' },
  { id: 'projects', label: 'My Projects', icon: '🌐' },
  { id: 'contact', label: 'Contact Me', icon: '✉️' },
  { id: 'cmd', label: 'Command Prompt', icon: '💻' },
  { id: 'notepad', label: 'Notepad', icon: '📝' },
  { id: 'paint', label: 'Paint', icon: '🎨' },
  { id: 'minesweeper', label: 'Minesweeper', icon: '💣' },
];

const App: React.FC = () => {
  const [phase, setPhase] = useState<OSPhase>('boot');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [windows, setWindows] = useState<XPWindowState[]>(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>('about');
  const [topZ, setTopZ] = useState(20);
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [messengerVisible, setMessengerVisible] = useState(true);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [userData, reposData] = await Promise.all([
          fetchUserProfile(GITHUB_USERNAME),
          fetchUserRepos(GITHUB_USERNAME),
        ]);
        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        console.error('GitHub fetch failed:', err);
      }
    };
    loadData();
  }, []);

  const focusWindow = useCallback(
    (id: AppId) => {
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setActiveWindowId(id);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, isMinimized: false, zIndex: nextZ } : w
        )
      );
    },
    [topZ]
  );

  const openApp = useCallback(
    (id: AppId) => {
      playWindowOpenSound();
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setActiveWindowId(id);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ }
            : w
        )
      );
    },
    [topZ]
  );

  const closeWindow = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w))
    );
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const toggleMaximize = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      )
    );
  };

  const moveWindow = (id: AppId, position: { x: number; y: number }) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, position } : w))
    );
  };

  const handleTabClick = (id: AppId) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;
    if (win.isMinimized || activeWindowId !== id) {
      focusWindow(id);
    } else {
      minimizeWindow(id);
    }
  };

  const handleQuickStart = () => {
    openApp('about');
    openApp('projects');
  };

  if (phase === 'boot') {
    return <BootScreen onComplete={() => setPhase('login')} />;
  }

  if (phase === 'login') {
    return (
      <LoginScreen
        avatarUrl={AVATAR_URL}
        onLogin={() => {
          playStartupSound();
          setTimeout(() => playNotifySound(), 700);
          setPhase('desktop');
        }}
        onRestart={() => {
          playShutdownSound();
          setPhase('boot');
        }}
      />
    );
  }

  const getIconForApp = (id: AppId) =>
    DESKTOP_ICONS.find((i) => i.id === id)?.icon ?? '📁';

  return (
    <div
      className="fixed inset-0 xp-bliss-wallpaper overflow-hidden"
      onMouseDown={() => {
        setStartMenuOpen(false);
        setSelectedIcon(null);
        setContextMenu(null);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setStartMenuOpen(false);
        setContextMenu({
          x: Math.min(e.clientX, window.innerWidth - 180),
          y: Math.min(e.clientY, window.innerHeight - 160),
        });
      }}
    >
      {/* Subtle hillside watermark */}
      <div className="pointer-events-none fixed bottom-16 right-8 text-white/20 font-black text-4xl sm:text-6xl tracking-[0.2em] select-none">
        ARUNABH
      </div>

      {/* Desktop Icons */}
      <div className="p-3 flex flex-col flex-wrap content-start gap-2 h-[calc(100vh-36px)]">
        {DESKTOP_ICONS.map((item) => {
          const isSelected = selectedIcon === item.id;
          return (
            <button
              key={item.id}
              onMouseDown={(e) => {
                e.stopPropagation();
                playClickSound();
                setSelectedIcon(item.id);
              }}
              onDoubleClick={() => openApp(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') openApp(item.id);
              }}
              className={`w-20 p-1.5 rounded flex flex-col items-center gap-1 text-center cursor-pointer ${
                isSelected
                  ? 'bg-[#316ac5]/60 border border-[#7aa1e6]'
                  : 'hover:bg-white/15 border border-transparent'
              }`}
            >
              <XPIcon id={item.id} className="w-9 h-9 drop-shadow-md" />
              <span className="text-[11px] text-white font-medium leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Open Application Windows */}
      {windows.map((win) => (
        <XPWindow
          key={win.id}
          win={win}
          isActive={activeWindowId === win.id}
          icon={<XPIcon id={win.id} className="w-4 h-4" />}
          onFocus={() => focusWindow(win.id)}
          onClose={() => closeWindow(win.id)}
          onMinimize={() => minimizeWindow(win.id)}
          onToggleMaximize={() => toggleMaximize(win.id)}
          onMove={(pos) => moveWindow(win.id, pos)}
        >
          {win.id === 'about' && (
            <AboutApp
              user={user}
              avatarUrl={AVATAR_URL}
              onNavigate={openApp}
            />
          )}
          {win.id === 'projects' && (
            <ProjectsApp repos={repos} onNavigate={openApp} />
          )}
          {win.id === 'resume' && <ResumeApp onNavigate={openApp} />}
          {win.id === 'contact' && <ContactApp onNavigate={openApp} />}
          {win.id === 'cmd' && <CmdApp />}
          {win.id === 'notepad' && <NotepadApp />}
          {win.id === 'paint' && <PaintApp />}
          {win.id === 'minesweeper' && <MinesweeperApp />}
        </XPWindow>
      ))}

      {/* Right-Click Desktop Context Menu */}
      {contextMenu && (
        <div
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onMouseDown={(e) => e.stopPropagation()}
          className="fixed w-44 bg-[#ece9d8] border border-[#7f9db9] shadow-xl py-1 text-xs text-gray-900 z-[9995]"
        >
          <button
            onClick={() => {
              setContextMenu(null);
              openApp('about');
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
          >
            Open About Me
          </button>
          <button
            onClick={() => {
              setContextMenu(null);
              openApp('projects');
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
          >
            Open My Projects
          </button>
          <button
            onClick={() => {
              setContextMenu(null);
              openApp('resume');
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
          >
            Open My Resume
          </button>
          <div className="my-1 border-t border-[#aca899]" />
          <button
            onClick={() => {
              setContextMenu(null);
              setSelectedIcon(null);
            }}
            className="w-full px-3 py-1.5 text-left hover:bg-[#316ac5] hover:text-white cursor-pointer"
          >
            Refresh Desktop
          </button>
        </div>
      )}

      {/* Windows Live Messenger Toast */}
      <MessengerToast
        visible={messengerVisible}
        onClose={() => setMessengerVisible(false)}
        onOpenContact={() => openApp('contact')}
      />

      {/* Start Menu */}
      <StartMenu
        isOpen={startMenuOpen}
        avatarUrl={AVATAR_URL}
        onOpenApp={openApp}
        onLogOff={() => {
          playShutdownSound();
          setPhase('login');
        }}
        onShutDown={() => {
          playShutdownSound();
          setPhase('boot');
        }}
        onClose={() => setStartMenuOpen(false)}
      />

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => setStartMenuOpen((o) => !o)}
        onTabClick={handleTabClick}
        onQuickStart={handleQuickStart}
        onToggleMessenger={() => setMessengerVisible((v) => !v)}
      />
    </div>
  );
};

export default App;

export type AppId =
  | 'about'
  | 'projects'
  | 'resume'
  | 'contact'
  | 'cmd'
  | 'notepad'
  | 'paint'
  | 'minesweeper';

export interface XPWindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export type OSPhase = 'boot' | 'login' | 'desktop';

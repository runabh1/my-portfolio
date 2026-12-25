import React, { useState } from 'react';
import { AppId } from '../../xpTypes';

interface ExplorerChromeProps {
  address: string;
  onNavigate: (id: AppId) => void;
  children: React.ReactNode;
}

export const ExplorerChrome: React.FC<ExplorerChromeProps> = ({
  address,
  onNavigate,
  children,
}) => {
  const [openPane, setOpenPane] = useState({
    social: true,
    skills: true,
    software: true,
  });

  return (
    <div className="flex flex-col h-full">
      {/* Menu Bar */}
      <div className="h-6 px-2 bg-[#ece9d8] border-b border-[#d4d0c8] flex items-center gap-3 text-xs text-gray-800 shrink-0">
        <span className="hover:bg-[#316ac5] hover:text-white px-1.5 py-0.5 rounded-sm cursor-default">
          File
        </span>
        <span className="hover:bg-[#316ac5] hover:text-white px-1.5 py-0.5 rounded-sm cursor-default">
          View
        </span>
        <span className="hover:bg-[#316ac5] hover:text-white px-1.5 py-0.5 rounded-sm cursor-default">
          Help
        </span>
      </div>

      {/* Navigation Toolbar */}
      <div className="h-9 px-2 bg-[#ece9d8] border-b border-[#d4d0c8] flex items-center gap-2 text-xs shrink-0">
        <button
          onClick={() => onNavigate('about')}
          className="px-2 py-1 rounded hover:bg-white/70 border border-transparent hover:border-[#9fb5d2] flex items-center gap-1 cursor-pointer"
        >
          <span>⬅</span> About
        </button>
        <button
          onClick={() => onNavigate('projects')}
          className="px-2 py-1 rounded hover:bg-white/70 border border-transparent hover:border-[#9fb5d2] flex items-center gap-1 cursor-pointer"
        >
          <span>🌐</span> My Projects
        </button>
        <button
          onClick={() => onNavigate('resume')}
          className="px-2 py-1 rounded hover:bg-white/70 border border-transparent hover:border-[#9fb5d2] flex items-center gap-1 cursor-pointer"
        >
          <span>📄</span> My Resume
        </button>
        <button
          onClick={() => onNavigate('contact')}
          className="px-2 py-1 rounded hover:bg-white/70 border border-transparent hover:border-[#9fb5d2] flex items-center gap-1 cursor-pointer"
        >
          <span>✉️</span> Contact
        </button>
      </div>

      {/* Address Bar */}
      <div className="h-7 px-2 bg-[#ece9d8] border-b border-[#aba89c] flex items-center gap-2 text-xs shrink-0">
        <span className="text-gray-600 font-medium">Address</span>
        <div className="flex-1 bg-white border border-[#7f9db9] px-2 py-0.5 text-gray-800 truncate">
          {address}
        </div>
        <button
          onClick={() => onNavigate('projects')}
          className="px-2 py-0.5 bg-[#ece9d8] border border-[#7f9db9] rounded-sm hover:bg-white text-[11px] font-semibold cursor-pointer"
        >
          Go
        </button>
      </div>

      {/* Two-column Explorer Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left XP Task Panes */}
        <aside className="hidden sm:flex w-48 xp-explorer-sidebar p-2.5 flex-col gap-2.5 overflow-y-auto shrink-0">
          {/* Social Links */}
          <div className="rounded-t overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenPane((p) => ({ ...p, social: !p.social }))}
              className="w-full px-2.5 py-1 xp-task-pane-header text-xs font-bold flex items-center justify-between cursor-pointer"
            >
              <span>Social Links</span>
              <span>{openPane.social ? '▴' : '▾'}</span>
            </button>
            {openPane.social && (
              <div className="xp-task-pane-body px-2.5 py-2 text-[11px] space-y-1.5">
                <a
                  href="https://github.com/runabh1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline font-medium"
                >
                  🐙 GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/arunabh-bhattacharyya-497523250/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline font-medium"
                >
                  💼 LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/runabh_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline font-medium"
                >
                  📸 Instagram
                </a>
              </div>
            )}
          </div>

          {/* Skills */}
          <div className="rounded-t overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenPane((p) => ({ ...p, skills: !p.skills }))}
              className="w-full px-2.5 py-1 xp-task-pane-header text-xs font-bold flex items-center justify-between cursor-pointer"
            >
              <span>Skills</span>
              <span>{openPane.skills ? '▴' : '▾'}</span>
            </button>
            {openPane.skills && (
              <div className="xp-task-pane-body px-2.5 py-2 text-[11px] space-y-1">
                <div>• Python, C/C++, TS/JS</div>
                <div>• FastAPI, React, Next.js</div>
                <div>• TensorFlow, OpenCV, YOLO</div>
                <div>• RAG, LLMs &amp; Gemini API</div>
                <div>• PostgreSQL &amp; Prisma</div>
                <div>• Docker &amp; Prometheus</div>
              </div>
            )}
          </div>

          {/* Software */}
          <div className="rounded-t overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenPane((p) => ({ ...p, software: !p.software }))}
              className="w-full px-2.5 py-1 xp-task-pane-header text-xs font-bold flex items-center justify-between cursor-pointer"
            >
              <span>Software &amp; Tools</span>
              <span>{openPane.software ? '▴' : '▾'}</span>
            </button>
            {openPane.software && (
              <div className="xp-task-pane-body px-2.5 py-2 text-[11px] space-y-1">
                <div>• Docker Compose</div>
                <div>• Linux / Unix &amp; SSH</div>
                <div>• Git &amp; GitHub</div>
                <div>• VS Code &amp; Streamlit</div>
                <div>• Tailwind CSS &amp; LaTeX</div>
              </div>
            )}
          </div>
        </aside>

        {/* Main White Content Area */}
        <main className="flex-1 bg-white overflow-y-auto p-4 sm:p-5 selectable">
          {children}
        </main>
      </div>

      {/* Status Bar */}
      <div className="h-5 px-2 bg-[#ece9d8] border-t border-[#d4d0c8] flex items-center justify-between text-[11px] text-gray-600 shrink-0">
        <span>Ready</span>
        <span>ArunabhXP Explorer</span>
      </div>
    </div>
  );
};

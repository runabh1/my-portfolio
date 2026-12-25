import React from 'react';
import { AppId } from '../../../xpTypes';
import { ExplorerChrome } from '../ExplorerChrome';

interface ResumeAppProps {
  onNavigate: (id: AppId) => void;
}

export const ResumeApp: React.FC<ResumeAppProps> = ({ onNavigate }) => {
  return (
    <ExplorerChrome
      address="C:\Users\Arunabh\Documents\resume_v5.pdf"
      onNavigate={onNavigate}
    >
      <div className="flex flex-col h-full gap-3">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2 shrink-0">
          <div>
            <h1 className="text-lg font-bold text-[#003399]">My Resume</h1>
            <p className="text-xs text-gray-600">Arunabh Bhattacharyya — CV</p>
          </div>
          <a
            href="/resume_v5.pdf"
            download="Arunabh_Bhattacharyya_Resume_v5.pdf"
            className="px-3 py-1.5 text-xs bg-[#3c9a3c] text-white rounded hover:brightness-110 font-semibold shadow-sm"
          >
            ⬇ Download PDF
          </a>
        </div>

        <div className="flex-1 min-h-[320px] border border-gray-300 rounded overflow-hidden bg-gray-100">
          <iframe
            src="/resume_v5.pdf"
            title="Arunabh Bhattacharyya Resume"
            className="w-full h-full"
          />
        </div>
      </div>
    </ExplorerChrome>
  );
};

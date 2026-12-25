import React from 'react';
import { GitHubUser } from '../../../types';
import { AppId } from '../../../xpTypes';
import { ExplorerChrome } from '../ExplorerChrome';

interface AboutAppProps {
  user: GitHubUser | null;
  avatarUrl: string;
  onNavigate: (id: AppId) => void;
}

const EXPERIENCES = [
  {
    role: 'Industrial Intern – AI & Systems Engineering',
    org: 'Oil and Natural Gas Corporation Limited (ONGC), Cinnamara, Jorhat',
    period: 'Jul 2026 | Recommendation Letter Issued',
    points: [
      'Designed & deployed ONGC AI Cluster Monitor (React, FastAPI, PostgreSQL, Prometheus, Docker Compose, SSH).',
      'Implemented ML anomaly detection (Z-Score, EWMA, Isolation Forest) with 7-day baseline backfilling & incident lifecycle management.',
    ],
  },
  {
    role: 'Summer Research Intern',
    org: 'Technology Innovation Hub – IIT Guwahati TIDF',
    period: 'Jun–Jul 2025 | Cert. No. IITG/TIDF/SI2025/037',
    points: [
      'Built an Underwater Trash Detection computer vision pipeline using Python, OpenCV, and TensorFlow/Keras; deployed via Streamlit.',
    ],
  },
];

const ACHIEVEMENTS = [
  {
    title: '1st Place – FIPI India Energy Week 2027 Hackathon (The Hook)',
    detail: 'Selected for National Stage at India Energy Week 2027 (AI-driven energy solutions, Digital Twin & Reservoir Modeling).',
  },
  {
    title: 'TOP Team – GUenARK 2026 SIH 1.0 Hackathon (24-Hour)',
    detail: 'Prize: Rs. 50,500 | Gauhati University Innovation, Incubation & Startup Cell (Adani Power, Mahindra, NRL, Tata Motors).',
  },
  {
    title: 'TOP 10 Finalist – SUVIDHA Challenge 2026 (Smart City 2.0)',
    detail: 'C-DAC / Ministry of Electronics & IT (MeitY), Govt. of India | Team: Sideman.',
  },
  {
    title: '1st Place – Alogo Arena Hackathon (Avishkar) 2025–26',
    detail: 'Project: WildSnap – AI Wildlife Species Identifier (YOLOv8n, 94% accuracy, 90+ species, Next.js, TypeScript).',
  },
  {
    title: '3rd Place – Tigmaminds Hackathon 2025–26',
    detail: 'Project: CHAI-NET – AI-powered IoT Tea Estate Management Platform (FastAPI, Next.js, TensorFlow, YOLOv5, Gemini AI).',
  },
  {
    title: '3rd Place – Ideahunt 2026 (Final Top 7 in Assam)',
    detail: 'Prize: Rs. 4,000 | Char Bondhu Sapori-chain: solar-powered cold storage hubs with flood SMS/voice alerts.',
  },
];

export const AboutApp: React.FC<AboutAppProps> = ({
  user,
  avatarUrl,
  onNavigate,
}) => {
  return (
    <ExplorerChrome address="C:\Users\Arunabh\About Me" onNavigate={onNavigate}>
      <div className="max-w-2xl space-y-5">
        {/* Header & Summary */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 border-b border-gray-200 pb-4">
          <img
            src={avatarUrl}
            alt="Arunabh Bhattacharyya"
            className="w-24 h-24 rounded-lg object-cover border-2 border-[#0054e3] shadow shrink-0"
          />
          <div>
            <h1 className="text-xl font-bold text-[#003399]">
              Arunabh Bhattacharyya
            </h1>
            <p className="text-xs font-semibold text-gray-600 mt-0.5">
              B.Tech CSE @ DUIET (2023–2027) • CGPA: 8.43/10 (6th Sem: 9.18/10)
            </p>
            <p className="text-xs sm:text-sm text-gray-700 mt-2 leading-relaxed">
              Final-year B.Tech Computer Science &amp; Engineering student at
              DUIET with hands-on industry experience in full-stack development,
              machine learning, and AI systems engineering. Completed two
              internships at ONGC and IIT Guwahati, and earned six hackathon
              awards including national-level recognition from C-DAC/MeitY and
              selection for India Energy Week 2027.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#f0f5ff] border border-[#b5c9f0] rounded p-2.5 text-center">
            <div className="text-lg font-bold text-[#0054e3]">6</div>
            <div className="text-[11px] text-gray-600">Hackathon Awards</div>
          </div>
          <div className="bg-[#f0f5ff] border border-[#b5c9f0] rounded p-2.5 text-center">
            <div className="text-lg font-bold text-[#0054e3]">2</div>
            <div className="text-[11px] text-gray-600">Internships</div>
          </div>
          <div className="bg-[#f0f5ff] border border-[#b5c9f0] rounded p-2.5 text-center">
            <div className="text-lg font-bold text-[#0054e3]">
              {user?.public_repos ?? '20+'}
            </div>
            <div className="text-[11px] text-gray-600">GitHub Repos</div>
          </div>
        </div>

        {/* Experience */}
        <div>
          <h2 className="text-sm font-bold text-[#003399] mb-2 border-b border-gray-200 pb-1">
            💼 Experience
          </h2>
          <div className="space-y-2.5">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.role}
                className="p-2.5 bg-[#f8faff] border border-[#b5c9f0] rounded"
              >
                <div className="text-xs font-bold text-[#003399]">{exp.role}</div>
                <div className="text-[11px] font-semibold text-gray-700">
                  {exp.org}
                </div>
                <div className="text-[10px] text-gray-500 mb-1">{exp.period}</div>
                <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h2 className="text-sm font-bold text-[#003399] mb-2 border-b border-gray-200 pb-1">
            🏆 Competitions &amp; Awards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.title}
                className="p-2.5 bg-[#fffdf5] border border-[#e5d5a0] rounded"
              >
                <div className="text-xs font-bold text-[#003399]">
                  {ach.title}
                </div>
                <div className="text-[11px] text-gray-700 mt-0.5">
                  {ach.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div>
          <h2 className="text-sm font-bold text-[#003399] mb-2 border-b border-gray-200 pb-1">
            🛠️ Technical Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[
              'Python',
              'C / C++',
              'TypeScript',
              'JavaScript',
              'SQL',
              'FastAPI',
              'React',
              'Next.js 14',
              'Node.js',
              'PostgreSQL',
              'TensorFlow / Keras',
              'OpenCV',
              'YOLOv5 / YOLOv8',
              'RAG & LLMs',
              'Gemini API',
              'Docker & Compose',
              'Prometheus',
              'Linux / SSH',
            ].map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[11px] bg-[#ece9d8] border border-[#b5b2a6] rounded-sm text-gray-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ExplorerChrome>
  );
};

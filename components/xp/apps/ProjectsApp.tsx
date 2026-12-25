import React, { useEffect, useState } from 'react';
import { GitHubRepo } from '../../../types';
import { AppId } from '../../../xpTypes';
import { ExplorerChrome } from '../ExplorerChrome';

interface ProjectsAppProps {
  repos: GitHubRepo[];
  onNavigate: (id: AppId) => void;
}

const PINNED_REPOS: {
  name: string;
  title: string;
  language: string;
  stars: number;
  fallbackDesc: string;
  url: string;
  liveUrl?: string;
}[] = [
  {
    name: 'ONGC-internship',
    title: 'ONGC AI Cluster Monitor',
    language: 'Python',
    stars: 1,
    fallbackDesc:
      'Production-ready AI-powered Linux cluster monitoring system built for ONGC field sites. Features real-time SSH + Prometheus metrics, ML anomaly detection (Z-Score, EWMA, Isolation Forest), and Docker Compose deployment.',
    url: 'https://github.com/runabh1/ONGC-internship',
  },
  {
    name: 'bank-llm',
    title: 'BankAssist AI (bank-llm)',
    language: 'Python',
    stars: 1,
    fallbackDesc:
      '100% local, private, hallucination-free AI assistant for bank staff grounded in internal circulars (RBI, NABARD, SEBI) using RAG + Ollama with per-answer citations.',
    url: 'https://github.com/runabh1/bank-llm',
  },
  {
    name: 'underwater-trash-detection-system',
    title: 'Underwater Trash Detection System',
    language: 'Python',
    stars: 3,
    fallbackDesc:
      'Web application for detecting underwater trash using a trained YOLO model, OpenCV, and TensorFlow/Keras. Supports video upload processing and live webcam detection.',
    url: 'https://github.com/runabh1/underwater-trash-detection-system',
  },
  {
    name: 'bcpl',
    title: 'BCPL',
    language: 'Python',
    stars: 1,
    fallbackDesc:
      'Python-based engineering & data processing project for BCPL.',
    url: 'https://github.com/runabh1/bcpl',
    liveUrl: 'https://bcplsteam1121.streamlit.app/',
  },
  {
    name: 'strata-AI-',
    title: 'Strata AI',
    language: 'Python',
    stars: 1,
    fallbackDesc:
      'AI-driven energy & subsurface intelligence project.',
    url: 'https://github.com/runabh1/strata-AI-',
    liveUrl: 'https://strataai.streamlit.app/',
  },
];

function extractReadmeSummary(markdown: string): string {
  const lines = markdown
    .split('\n')
    .map((l) => l.trim())
    .filter(
      (l) =>
        l.length > 20 &&
        !l.startsWith('#') &&
        !l.startsWith('![') &&
        !l.startsWith('[![') &&
        !l.startsWith('<') &&
        !l.startsWith('```')
    );
  return lines[0] ? lines[0].replace(/[*_`]/g, '').slice(0, 220) : '';
}

export const ProjectsApp: React.FC<ProjectsAppProps> = ({
  repos,
  onNavigate,
}) => {
  const [readmeDescs, setReadmeDescs] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    PINNED_REPOS.forEach(async (pinned) => {
      try {
        const res = await fetch(
          `https://raw.githubusercontent.com/runabh1/${pinned.name}/main/README.md`
        );
        if (!res.ok) return;
        const text = await res.text();
        const summary = extractReadmeSummary(text);
        if (summary && !cancelled) {
          setReadmeDescs((prev) => ({ ...prev, [pinned.name]: summary }));
        }
      } catch {
        // Fallback description will be used
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ExplorerChrome address="https://github.com/runabh1" onNavigate={onNavigate}>
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
          <div>
            <h1 className="text-lg font-bold text-[#003399]">
              Pinned Projects
            </h1>
            <p className="text-xs text-gray-600">
              Pinned repositories from github.com/runabh1
            </p>
          </div>
          <a
            href="https://github.com/runabh1"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 text-xs bg-[#0054e3] text-white rounded hover:bg-[#1941a5] font-semibold"
          >
            View GitHub ↗
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PINNED_REPOS.map((pinned) => {
            const liveRepo = repos.find(
              (r) => r.name.toLowerCase() === pinned.name.toLowerCase()
            );
            const description =
              readmeDescs[pinned.name] ||
              liveRepo?.description ||
              pinned.fallbackDesc;
            const stars = liveRepo?.stargazers_count ?? pinned.stars;
            const language = liveRepo?.language || pinned.language;

            return (
              <div
                key={pinned.name}
                className="border border-[#b5c9f0] bg-[#f8faff] rounded p-3 flex flex-col justify-between hover:border-[#0054e3] transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#003399] truncate">
                      📌 {pinned.title}
                    </h3>
                    <span className="text-[11px] text-amber-600 font-semibold shrink-0">
                      ★ {stars}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 mt-1.5 leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-200 text-[11px]">
                  <span className="px-1.5 py-0.5 bg-[#e2ecff] text-[#003399] rounded font-medium">
                    {language}
                  </span>
                  <div className="flex items-center gap-2">
                    {(pinned.liveUrl || liveRepo?.homepage) && (
                      <a
                        href={pinned.liveUrl || liveRepo?.homepage || ''}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0054e3] hover:underline font-semibold"
                      >
                        Live ↗
                      </a>
                    )}
                    <a
                      href={pinned.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0054e3] hover:underline font-semibold"
                    >
                      Repo ↗
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ExplorerChrome>
  );
};

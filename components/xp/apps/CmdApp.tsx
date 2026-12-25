import React, { useState, useRef, useEffect } from 'react';

export const CmdApp: React.FC = () => {
  const [lines, setLines] = useState<string[]>([
    'Microsoft Windows XP [Version 5.1.2600]',
    '(C) Copyright 1985-2001 Microsoft Corp.',
    '',
    'Type "help" to see available commands.',
    '',
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    const lower = cmd.toLowerCase();
    let output: string[] = [];

    if (lower === 'help') {
      output = [
        'Available commands:',
        '  whoami    - About Arunabh Bhattacharyya',
        '  skills    - List technical skills',
        '  contact   - Show contact details',
        '  date      - Show current date & time',
        '  clear     - Clear the terminal',
      ];
    } else if (lower === 'whoami') {
      output = [
        'Arunabh Bhattacharyya',
        'CSE Student @ DUIET | Full-Stack Developer',
        'GitHub: https://github.com/runabh1',
      ];
    } else if (lower === 'skills') {
      output = [
        'Languages: Python, Java, C++, JavaScript, TypeScript',
        'Frontend:  React, Next.js, Tailwind CSS, HTML5, CSS3',
        'Backend:   Node.js, Express, MongoDB, SQL, Firebase',
        'Tools:     Git, GitHub, Docker, Linux',
      ];
    } else if (lower === 'contact') {
      output = [
        'Email: arunabh.bhatta122@gmail.com',
        'Phone: +91 7002168639',
      ];
    } else if (lower === 'date') {
      output = [new Date().toString()];
    } else if (lower === 'clear' || lower === 'cls') {
      setLines([]);
      setInput('');
      return;
    } else if (cmd !== '') {
      output = [`'${cmd}' is not recognized as an internal or external command.`];
    }

    setLines((prev) => [...prev, `C:\\Users\\Arunabh>${cmd}`, ...output, '']);
    setInput('');
  };

  return (
    <div className="h-full bg-black text-[#c0c0c0] font-mono text-xs p-3 overflow-y-auto selectable">
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap leading-relaxed">
          {line}
        </div>
      ))}
      <form onSubmit={handleCommand} className="flex items-center gap-1">
        <span className="shrink-0">C:\Users\Arunabh&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          className="flex-1 bg-transparent text-[#c0c0c0] focus:outline-none font-mono text-xs"
        />
      </form>
      <div ref={bottomRef} />
    </div>
  );
};

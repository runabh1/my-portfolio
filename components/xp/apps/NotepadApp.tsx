import React, { useState } from 'react';

export const NotepadApp: React.FC = () => {
  const [text, setText] = useState(
    `Welcome to ArunabhXP!\n\nQuick Notes:\n- CSE Student at DUIET\n- Passionate about Full-Stack Web Development & Problem Solving\n- Double-click desktop icons or use the Start Menu to explore!\n\nFeel free to edit this note.`
  );

  return (
    <div className="flex flex-col h-full">
      <div className="h-6 px-2 bg-[#ece9d8] border-b border-[#d4d0c8] flex items-center gap-3 text-xs text-gray-800 shrink-0">
        <span>File</span>
        <span>Edit</span>
        <span>Format</span>
        <span>Help</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 w-full p-2.5 bg-white text-gray-900 font-mono text-xs resize-none focus:outline-none"
      />
    </div>
  );
};

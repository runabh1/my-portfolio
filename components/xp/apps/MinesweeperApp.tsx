import React, { useState } from 'react';

const SIZE = 8;
const MINES = 10;

interface Cell {
  isMine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
}

function createBoard(): Cell[][] {
  const board: Cell[][] = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({
      isMine: false,
      revealed: false,
      flagged: false,
      adjacent: 0,
    }))
  );

  let placed = 0;
  while (placed < MINES) {
    const r = Math.floor(Math.random() * SIZE);
    const c = Math.floor(Math.random() * SIZE);
    if (!board[r][c].isMine) {
      board[r][c].isMine = true;
      placed++;
    }
  }

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c].isMine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc].isMine) {
            count++;
          }
        }
      }
      board[r][c].adjacent = count;
    }
  }
  return board;
}

export const MinesweeperApp: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>(() => createBoard());
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const reset = () => {
    setBoard(createBoard());
    setGameOver(false);
    setWon(false);
  };

  const reveal = (r: number, c: number) => {
    if (gameOver || won) return;
    const next = board.map((row) => row.map((cell) => ({ ...cell })));
    const cell = next[r][c];
    if (cell.revealed || cell.flagged) return;

    if (cell.isMine) {
      next.forEach((row) =>
        row.forEach((cl) => {
          if (cl.isMine) cl.revealed = true;
        })
      );
      setBoard(next);
      setGameOver(true);
      return;
    }

    const flood = (rr: number, cc: number) => {
      if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE) return;
      const cur = next[rr][cc];
      if (cur.revealed || cur.isMine || cur.flagged) return;
      cur.revealed = true;
      if (cur.adjacent === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            flood(rr + dr, cc + dc);
          }
        }
      }
    };

    flood(r, c);

    const unrevealedSafe = next
      .flat()
      .filter((cl) => !cl.isMine && !cl.revealed).length;
    if (unrevealedSafe === 0) setWon(true);

    setBoard(next);
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || won) return;
    const next = board.map((row) => row.map((cell) => ({ ...cell })));
    if (!next[r][c].revealed) {
      next[r][c].flagged = !next[r][c].flagged;
      setBoard(next);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-[#c0c0c0] p-3 select-none">
      <div className="flex items-center justify-between w-56 mb-2 px-2 py-1 bg-[#d4d0c8] border-2 border-t-gray-600 border-l-gray-600 border-b-white border-r-white">
        <span className="text-xs font-bold text-red-700">💣 {MINES}</span>
        <button
          onClick={reset}
          className="px-2 py-0.5 text-sm bg-[#d4d0c8] border-2 border-t-white border-l-white border-b-gray-600 border-r-gray-600 cursor-pointer"
        >
          {gameOver ? '😵' : won ? '😎' : '🙂'}
        </button>
        <span className="text-xs font-bold text-blue-800">
          {gameOver ? 'Boom!' : won ? 'You Win!' : 'Playing'}
        </span>
      </div>

      <div className="grid grid-cols-8 border-2 border-t-gray-600 border-l-gray-600 border-b-white border-r-white">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => reveal(r, c)}
              onContextMenu={(e) => toggleFlag(e, r, c)}
              className={`w-7 h-7 text-xs font-bold flex items-center justify-center cursor-pointer ${
                cell.revealed
                  ? 'bg-[#d4d0c8] border border-gray-400'
                  : 'bg-[#d4d0c8] border-2 border-t-white border-l-white border-b-gray-600 border-r-gray-600 hover:brightness-105'
              }`}
            >
              {cell.revealed
                ? cell.isMine
                  ? '💣'
                  : cell.adjacent > 0
                  ? cell.adjacent
                  : ''
                : cell.flagged
                ? '🚩'
                : ''}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

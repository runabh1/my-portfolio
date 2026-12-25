import React, { useRef, useState } from 'react';

const COLORS = [
  '#000000',
  '#ffffff',
  '#ff0000',
  '#008000',
  '#0000ff',
  '#ffff00',
  '#ff8000',
  '#800080',
];

export const PaintApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [size, setSize] = useState(3);

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = 'round';
    setDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => setDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="flex flex-col h-full bg-[#ece9d8]">
      <div className="p-1.5 border-b border-[#aba89c] flex items-center justify-between gap-2 flex-wrap shrink-0">
        <div className="flex items-center gap-1">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              style={{ backgroundColor: c }}
              aria-label={`Color ${c}`}
              className={`w-5 h-5 border cursor-pointer ${
                color === c ? 'border-2 border-[#0054e3] scale-110' : 'border-gray-500'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1">
            Size:
            <input
              type="range"
              min={1}
              max={14}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-16"
            />
          </label>
          <button
            onClick={clearCanvas}
            className="px-2 py-0.5 bg-white border border-[#7f9db9] rounded-sm hover:bg-gray-100 cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="flex-1 p-2 overflow-hidden flex items-center justify-center bg-[#808080]">
        <canvas
          ref={canvasRef}
          width={520}
          height={320}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          className="bg-white border border-gray-600 cursor-crosshair shadow max-w-full max-h-full"
        />
      </div>
    </div>
  );
};

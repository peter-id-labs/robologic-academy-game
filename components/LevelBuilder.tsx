
import React, { useState, useEffect } from 'react';
import { LevelConfig, Direction, Position } from '../types';

interface LevelBuilderProps {
  onPlayLevel: (level: LevelConfig) => void;
  savedLevels: LevelConfig[];
  onSaveLevel: (level: LevelConfig) => void;
  onDeleteLevel: (id: string | number) => void;
}

type ToolType = 'START' | 'GOAL' | 'OBSTACLE' | 'ITEM' | 'ERASER';

const LevelBuilder: React.FC<LevelBuilderProps> = ({ onPlayLevel, savedLevels, onSaveLevel, onDeleteLevel }) => {
  // Editor State
  const [gridSize, setGridSize] = useState<number>(7);
  const [name, setName] = useState<string>("");
  const [maxCommands, setMaxCommands] = useState<number>(20);
  const [selectedTool, setSelectedTool] = useState<ToolType>('OBSTACLE');
  
  // Level Data State
  const [startPos, setStartPos] = useState<Position>({ x: 0, y: 0 });
  const [startDir, setStartDir] = useState<Direction>(Direction.EAST);
  const [goalPos, setGoalPos] = useState<Position>({ x: gridSize - 1, y: gridSize - 1 });
  const [obstacles, setObstacles] = useState<Position[]>([]);
  const [items, setItems] = useState<Position[]>([]);

  // Reset/Init when grid size changes
  useEffect(() => {
    // Ensure start/goal stay within bounds
    if (startPos.x >= gridSize || startPos.y >= gridSize) setStartPos({ x: 0, y: 0 });
    if (goalPos.x >= gridSize || goalPos.y >= gridSize) setGoalPos({ x: gridSize - 1, y: gridSize - 1 });
    // Remove out of bound items/obstacles
    setObstacles(prev => prev.filter(p => p.x < gridSize && p.y < gridSize));
    setItems(prev => prev.filter(p => p.x < gridSize && p.y < gridSize));
  }, [gridSize]);

  const handleCellClick = (x: number, y: number) => {
    const pos = { x, y };
    
    // Remove existing objects at this position first (to avoid stacking)
    const filterPos = (p: Position) => p.x !== x || p.y !== y;

    if (selectedTool === 'ERASER') {
      if (startPos.x === x && startPos.y === y) return; // Cannot erase start (logic choice)
      if (goalPos.x === x && goalPos.y === y) return; // Cannot erase goal
      setObstacles(prev => prev.filter(filterPos));
      setItems(prev => prev.filter(filterPos));
      return;
    }

    // Clean up cell before placing new item
    if (startPos.x === x && startPos.y === y) return; // Don't overwrite start unless moving start
    if (goalPos.x === x && goalPos.y === y) return; // Don't overwrite goal unless moving goal
    setObstacles(prev => prev.filter(filterPos));
    setItems(prev => prev.filter(filterPos));

    switch (selectedTool) {
      case 'START':
        setStartPos(pos);
        break;
      case 'GOAL':
        setGoalPos(pos);
        break;
      case 'OBSTACLE':
        setObstacles(prev => [...prev, pos]);
        break;
      case 'ITEM':
        setItems(prev => [...prev, pos]);
        break;
    }
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert("Berikan nama levelmu!");
      return;
    }
    
    // Validation
    if (startPos.x === goalPos.x && startPos.y === goalPos.y) {
        alert("Posisi Start dan Finish tidak boleh sama!");
        return;
    }

    const newLevel: LevelConfig = {
      id: `custom_${Date.now()}`,
      name: name,
      description: "Level buatan sendiri.",
      gridSize,
      startPos,
      startDir,
      goalPos,
      obstacles,
      items,
      maxCommands,
      difficulty: 5,
      tutorial: "Selesaikan level buatanmu!",
      isCustom: true,
      learningTopic: { title: "Level Kreatif", content: "Kamu adalah desainernya sekarang!" }
    };

    onSaveLevel(newLevel);
    setName("");
    alert("Level berhasil disimpan!");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full overflow-hidden">
      
      {/* LEFT: Editor Controls & Grid */}
      <div className="lg:col-span-8 flex flex-col gap-4 h-full overflow-y-auto pr-2">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Nama Level:</label>
                <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-950 border border-slate-700 text-white rounded px-2 py-1 text-sm focus:outline-none focus:border-cyan-500"
                    placeholder="Contoh: Labirin Maut"
                />
            </div>
            <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Ukuran Grid:</label>
                <input 
                    type="range" min="5" max="9" 
                    value={gridSize} 
                    onChange={(e) => setGridSize(parseInt(e.target.value))}
                    className="accent-cyan-500"
                />
                <span className="text-sm font-mono font-bold w-8">{gridSize}x{gridSize}</span>
            </div>
             <div className="flex items-center gap-2">
                <label className="text-xs text-slate-400">Max RAM:</label>
                <input 
                    type="number" min="5" max="50" 
                    value={maxCommands} 
                    onChange={(e) => setMaxCommands(parseInt(e.target.value))}
                    className="bg-slate-950 border border-slate-700 text-white rounded px-2 py-1 text-sm w-16 text-center"
                />
            </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 flex-1">
            {/* Toolbar */}
            <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex flex-row md:flex-col gap-2 shrink-0 justify-center">
                <button 
                    onClick={() => setSelectedTool('START')} 
                    className={`p-3 rounded hover:bg-slate-800 flex flex-col items-center gap-1 ${selectedTool === 'START' ? 'bg-cyan-900/50 border border-cyan-500 ring-2 ring-cyan-500/20' : ''}`}
                    title="Posisi Mulai"
                >
                    <span className="text-2xl">🤖</span>
                    <span className="text-[10px] font-bold">START</span>
                </button>
                 <button 
                    onClick={() => setStartDir(prev => (prev + 1) % 4)} 
                    className="p-2 bg-slate-800 rounded text-[10px] mb-2 hover:bg-slate-700 text-cyan-200"
                >
                    PUTAR: {startDir === Direction.NORTH ? '⬆' : startDir === Direction.EAST ? '➡' : startDir === Direction.SOUTH ? '⬇' : '⬅'}
                </button>

                <button 
                    onClick={() => setSelectedTool('GOAL')} 
                    className={`p-3 rounded hover:bg-slate-800 flex flex-col items-center gap-1 ${selectedTool === 'GOAL' ? 'bg-green-900/50 border border-green-500 ring-2 ring-green-500/20' : ''}`}
                    title="Tujuan Finish"
                >
                    <span className="text-2xl">🏁</span>
                    <span className="text-[10px] font-bold">FINISH</span>
                </button>
                <button 
                    onClick={() => setSelectedTool('OBSTACLE')} 
                    className={`p-3 rounded hover:bg-slate-800 flex flex-col items-center gap-1 ${selectedTool === 'OBSTACLE' ? 'bg-slate-700 border border-slate-500 ring-2 ring-slate-500/20' : ''}`}
                    title="Tembok / Rintangan"
                >
                    <span className="text-2xl">🪨</span>
                    <span className="text-[10px] font-bold">TEMBOK</span>
                </button>
                <button 
                    onClick={() => setSelectedTool('ITEM')} 
                    className={`p-3 rounded hover:bg-slate-800 flex flex-col items-center gap-1 ${selectedTool === 'ITEM' ? 'bg-yellow-900/50 border border-yellow-500 ring-2 ring-yellow-500/20' : ''}`}
                    title="Energi Core"
                >
                    <span className="text-2xl">⚡</span>
                    <span className="text-[10px] font-bold">ENERGI</span>
                </button>
                <div className="h-px bg-slate-700 my-1"></div>
                <button 
                    onClick={() => setSelectedTool('ERASER')} 
                    className={`p-3 rounded hover:bg-slate-800 flex flex-col items-center gap-1 ${selectedTool === 'ERASER' ? 'bg-red-900/50 border border-red-500 ring-2 ring-red-500/20' : ''}`}
                    title="Hapus Objek"
                >
                    <span className="text-2xl">❌</span>
                    <span className="text-[10px] font-bold">HAPUS</span>
                </button>
            </div>

            {/* Editor Grid */}
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-4 flex items-center justify-center overflow-auto shadow-inner">
                <div 
                    className="grid gap-1 bg-slate-950 p-2 rounded border border-slate-800"
                    style={{ 
                        gridTemplateColumns: `repeat(${gridSize}, minmax(40px, 60px))`,
                        gridTemplateRows: `repeat(${gridSize}, minmax(40px, 60px))`
                    }}
                >
                    {Array.from({ length: gridSize * gridSize }).map((_, i) => {
                        const x = i % gridSize;
                        const y = Math.floor(i / gridSize);
                        
                        const isStart = startPos.x === x && startPos.y === y;
                        const isGoal = goalPos.x === x && goalPos.y === y;
                        const isObstacle = obstacles.some(o => o.x === x && o.y === y);
                        const isItem = items.some(i => i.x === x && i.y === y);

                        return (
                            <div 
                                key={i}
                                onClick={() => handleCellClick(x, y)}
                                className={`
                                    aspect-square border border-slate-800/50 rounded cursor-pointer relative flex items-center justify-center hover:bg-white/5 transition-colors
                                    ${isObstacle ? 'bg-slate-700' : 'bg-slate-900'}
                                    ${isGoal ? 'bg-green-900/20 border-green-500/50' : ''}
                                `}
                            >
                                <span className="absolute top-0.5 left-0.5 text-[6px] text-slate-700 font-mono">{x},{y}</span>
                                {isStart && (
                                    <span className="text-3xl relative z-10" style={{ transform: `rotate(${startDir * 90}deg)` }}>🤖</span>
                                )}
                                {isGoal && <span className="text-2xl">🏁</span>}
                                {isObstacle && <span className="text-xl opacity-60">🪨</span>}
                                {isItem && <span className="text-xl animate-pulse">⚡</span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>

        <button 
            onClick={handleSave}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
        >
            💾 Simpan Level
        </button>
      </div>

      {/* RIGHT: Saved Levels List */}
      <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-lg p-4 flex flex-col h-full overflow-hidden">
        <h3 className="font-bold text-white mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
            📂 Level Saya ({savedLevels.length})
        </h3>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {savedLevels.length === 0 && (
                <div className="text-slate-500 text-sm text-center italic py-10">Belum ada level custom. Buatlah satu!</div>
            )}
            {savedLevels.map((lvl) => (
                <div key={lvl.id} className="bg-slate-950 p-3 rounded border border-slate-800 hover:border-slate-600 transition-colors flex justify-between items-center group">
                    <div>
                        <div className="font-bold text-cyan-200 text-sm">{lvl.name}</div>
                        <div className="text-[10px] text-slate-500 mt-1 flex gap-2">
                            <span>GRID: {lvl.gridSize}x{lvl.gridSize}</span>
                            <span>ITEM: {lvl.items.length}</span>
                        </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                            onClick={() => onPlayLevel(lvl)}
                            className="p-2 bg-green-700 hover:bg-green-600 text-white rounded"
                            title="Mainkan"
                        >
                            ▶
                        </button>
                        <button 
                            onClick={() => onDeleteLevel(lvl.id)}
                            className="p-2 bg-red-900/50 hover:bg-red-800 text-red-200 rounded"
                            title="Hapus"
                        >
                            🗑
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default LevelBuilder;

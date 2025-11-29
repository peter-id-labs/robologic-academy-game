
import React from 'react';
import { Command, CommandType } from '../types';

interface CodeBlockProps {
  command: Command;
  index: number;
  isActive: boolean;
  onDelete: (id: string) => void;
  onUpdateValue?: (val: number) => void;
  disabled: boolean;
  indentDepth: number;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragEnter: (index: number) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  isDragging: boolean;
  isOver: boolean; // Indicates if another block is being dragged over this one
}

const CodeBlock: React.FC<CodeBlockProps> = ({ 
  command, 
  index, 
  isActive, 
  onDelete, 
  onUpdateValue, 
  disabled, 
  indentDepth,
  onDragStart,
  onDragEnter,
  onDrop,
  isDragging,
  isOver
}) => {
  const getIcon = (type: CommandType) => {
    switch (type) {
      case CommandType.MOVE_FORWARD: return '↑';
      case CommandType.TURN_LEFT: return '↺';
      case CommandType.TURN_RIGHT: return '↻';
      case CommandType.JUMP: return '⤴';
      case CommandType.REPEAT_START: return '🔁';
      case CommandType.REPEAT_END: return '🔚';
      default: return '?';
    }
  };

  const getColor = (type: CommandType) => {
    switch (type) {
      case CommandType.MOVE_FORWARD: return 'bg-blue-600 border-blue-500 text-white';
      case CommandType.TURN_LEFT: return 'bg-purple-600 border-purple-500 text-white';
      case CommandType.TURN_RIGHT: return 'bg-purple-600 border-purple-500 text-white';
      case CommandType.JUMP: return 'bg-orange-600 border-orange-500 text-white';
      case CommandType.REPEAT_START: return 'bg-yellow-600 border-yellow-500 text-white';
      case CommandType.REPEAT_END: return 'bg-slate-700 border-slate-600 text-slate-400';
      default: return 'bg-gray-600';
    }
  };

  const hasParameter = command.type === CommandType.MOVE_FORWARD || command.type === CommandType.REPEAT_START;
  const isLoopStart = command.type === CommandType.REPEAT_START;
  const isLoopEnd = command.type === CommandType.REPEAT_END;

  return (
    <div 
      draggable={!disabled}
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnter={() => onDragEnter(index)}
      onDragOver={(e) => e.preventDefault()} // Allow drop
      onDrop={(e) => onDrop(e, index)}
      className={`
        relative flex items-center p-2 mb-2 rounded border-l-4 shadow-sm 
        transition-all duration-200 ease-in-out cursor-grab active:cursor-grabbing
        ${getColor(command.type)}
        ${isActive ? 'scale-105 ring-2 ring-yellow-400 z-10' : ''}
        ${isDragging ? 'opacity-30 scale-95' : 'opacity-100'}
        ${isOver ? 'border-t-4 border-t-cyan-400 translate-y-1' : ''} 
      `}
      style={{ marginLeft: `${indentDepth * 20}px` }}
    >
      <span className="font-mono font-bold mr-3 w-6 text-center text-lg opacity-50 cursor-move">
        :: {index + 1}
      </span>
      <span className="font-bold font-mono text-lg mr-2">{getIcon(command.type)}</span>
      
      <span className="flex-grow font-semibold text-sm tracking-wide select-none">
        {isLoopStart ? "ULANGI (Loop)" : isLoopEnd ? "AKHIR ULANGI" : command.type}
      </span>
      
      {hasParameter && onUpdateValue && (
        <div className="flex items-center gap-1 bg-black/20 rounded px-2 py-0.5 mx-2">
            <span className="text-[10px] uppercase opacity-70">
                {isLoopStart ? "Kali:" : "Langkah:"}
            </span>
            <input 
                type="number" 
                min="1" 
                max="10"
                value={command.value || 1}
                onChange={(e) => onUpdateValue(parseInt(e.target.value) || 1)}
                disabled={disabled}
                className="w-10 bg-transparent text-center font-mono font-bold focus:outline-none border-b border-white/30"
            />
        </div>
      )}

      {!disabled && (
        <button 
          onClick={() => onDelete(command.id)}
          className="ml-2 text-white/50 hover:text-white hover:bg-white/20 rounded p-1 transition-colors"
          aria-label="Delete command"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default CodeBlock;

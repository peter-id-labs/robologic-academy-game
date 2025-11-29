
import React from 'react';
import { Command, CommandType } from '../types';

interface PythonPreviewProps {
  commands: Command[];
  currentStepIndex: number;
}

const PythonPreview: React.FC<PythonPreviewProps> = ({ commands, currentStepIndex }) => {
  return (
    <div className="bg-slate-950 rounded-lg overflow-hidden font-mono text-sm border border-slate-800 shadow-inner h-full flex flex-col">
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
        <span className="text-yellow-400 font-bold flex items-center gap-2">
          <span className="text-xl">🐍</span> Python Script
        </span>
        <span className="text-[10px] text-slate-500 uppercase tracking-widest">Live Preview</span>
      </div>
      <div className="p-4 text-slate-400 overflow-y-auto flex-grow">
        <div className="text-purple-400 mb-2">import <span className="text-white">rover_module</span></div>
        <div className="text-slate-500 italic mb-2"># Inisialisasi Robot</div>
        <div className="mb-4">
          <span className="text-blue-400">rover</span> = <span className="text-white">rover_module.Rover()</span>
        </div>
        
        <div className="text-slate-500 italic mb-1"># Main Loop</div>
        {commands.length === 0 && (
            <div className="opacity-30 ml-4">Pass</div>
        )}
        {commands.map((cmd, idx) => {
          let pythonCode = "";
          switch(cmd.type) {
            case CommandType.MOVE_FORWARD: pythonCode = "rover.move_forward()"; break;
            case CommandType.TURN_LEFT: pythonCode = "rover.turn_left()"; break;
            case CommandType.TURN_RIGHT: pythonCode = "rover.turn_right()"; break;
            case CommandType.ACTIVATE_ARM: pythonCode = "rover.collect_sample()"; break;
          }

          const isActive = idx === currentStepIndex;
          
          return (
            <div 
              key={cmd.id} 
              className={`ml-4 transition-colors duration-200 ${isActive ? 'bg-yellow-500/20 text-yellow-200 px-1 rounded -ml-3 pl-3' : ''}`}
            >
              {pythonCode}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PythonPreview;

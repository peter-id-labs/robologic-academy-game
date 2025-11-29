
import React from 'react';
import { Direction, Position, LevelConfig } from '../types';

interface SensorPanelProps {
  robotPos: Position;
  robotDir: Direction;
  level: LevelConfig;
}

const SensorPanel: React.FC<SensorPanelProps> = ({ robotPos, robotDir, level }) => {
  // Logic to simulate a front-facing distance sensor
  const getFrontDistance = () => {
    let distance = 0;
    let checkX = robotPos.x;
    let checkY = robotPos.y;
    const maxRange = 5; // Sensor max range

    while (distance < maxRange) {
      if (robotDir === Direction.NORTH) checkY--;
      else if (robotDir === Direction.EAST) checkX++;
      else if (robotDir === Direction.SOUTH) checkY++;
      else if (robotDir === Direction.WEST) checkX--;

      // Check bounds
      if (checkX < 0 || checkX >= level.gridSize || checkY < 0 || checkY >= level.gridSize) {
        return distance; // Hit wall boundary
      }

      // Check obstacles
      const isObstacle = level.obstacles.some(obs => obs.x === checkX && obs.y === checkY);
      if (isObstacle) {
        return distance; // Hit obstacle
      }

      distance++;
    }
    return "> 5";
  };

  const frontDist = getFrontDistance();

  return (
    <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg shadow-lg h-full flex flex-col justify-center">
      <h3 className="text-cyan-400 text-[10px] font-bold uppercase mb-3 tracking-widest flex items-center gap-2 border-b border-slate-800 pb-2">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        Sensor Telemetri
      </h3>
      <div className="grid grid-cols-2 gap-y-3 gap-x-1 text-xs font-mono text-slate-300">
        <div>
          <span className="text-slate-500 block text-[9px]">POS.X</span> 
          <span className="text-lg text-white">{robotPos.x}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[9px]">POS.Y</span> 
          <span className="text-lg text-white">{robotPos.y}</span>
        </div>
        <div className="col-span-2">
          <span className="text-slate-500 block text-[9px]">ARAH</span> 
          <span className="text-cyan-200">
            {robotDir === Direction.NORTH && "UTARA (0°)"}
            {robotDir === Direction.EAST && "TIMUR (90°)"}
            {robotDir === Direction.SOUTH && "SELATAN (180°)"}
            {robotDir === Direction.WEST && "BARAT (270°)"}
          </span>
        </div>
        <div className={`col-span-2 p-2 rounded ${frontDist === 0 ? 'bg-red-900/50 text-red-200' : 'bg-slate-800'}`}>
          <span className="text-slate-500 text-[9px] uppercase">Jarak Depan:</span>
          <span className={`block text-lg font-bold ${frontDist === 0 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
             {frontDist} m
          </span>
        </div>
      </div>
    </div>
  );
};

export default SensorPanel;

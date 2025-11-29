
export enum Direction {
  NORTH = 0,
  EAST = 1,
  SOUTH = 2,
  WEST = 3,
}

export enum CommandType {
  MOVE_FORWARD = 'MAJU',
  TURN_LEFT = 'KIRI',
  TURN_RIGHT = 'KANAN',
  JUMP = 'LOMPAT',
  ACTIVATE_ARM = 'AMBIL_SAMPEL', 
  REPEAT_START = 'ULANGI',
  REPEAT_END = 'AKHIR_ULANGI',
}

export interface Command {
  id: string;
  type: CommandType;
  value?: number; // Parameter (e.g., move 3 steps, or repeat 3 times)
}

export interface Position {
  x: number;
  y: number;
}

export interface Quiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LevelConfig {
  id: number | string;
  name: string;
  description: string;
  gridSize: number;
  startPos: Position;
  startDir: Direction;
  goalPos: Position;
  obstacles: Position[];
  items: Position[]; 
  maxCommands: number;
  tutorial: string;
  difficulty: number;
  learningTopic?: {
    title: string;
    content: string; 
  };
  quiz?: Quiz;
  isCustom?: boolean; // Flag to identify custom levels
}

export interface SimulationState {
  robotPos: Position;
  robotDir: Direction;
  collectedItems: Position[]; 
  isRunning: boolean;
  isWon: boolean;
  isCrashed: boolean;
  currentStepIndex: number;
  logs: string[];
}

export interface UserProgress {
  level: number;
  xp: number;
  totalPoints: number; // New: Accumulate score based on efficiency
  maxLevelReached: number;
}

export type AppMode = 'CAMPAIGN' | 'BUILDER' | 'PLAY_CUSTOM';

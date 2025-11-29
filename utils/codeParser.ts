
import { Command, CommandType } from '../types';

/**
 * Parses Python-like syntax into Structured Commands (preserving Loops).
 */
export const parseCodeToCommands = (code: string): { commands: Command[], error?: string } => {
  const lines = code.split('\n');
  const commands: Command[] = [];

  // Helper to add command
  const addCmd = (type: CommandType, val: number = 1) => {
    commands.push({
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: val
    });
  };

  try {
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      const trimmedLine = line.trim();
      const lowerLine = trimmedLine.toLowerCase();
      
      if (!trimmedLine) continue;

      // Handle Loop Start
      if (lowerLine.startsWith('for ') || lowerLine.startsWith('repeat ')) {
        const rangeMatch = lowerLine.match(/range\((\d+)\)/) || lowerLine.match(/repeat\s+(\d+)/);
        const iterations = rangeMatch ? parseInt(rangeMatch[1]) : 3;
        addCmd(CommandType.REPEAT_START, iterations);
        continue;
      }

      // Handle Loop End explicitly
      // Check for '# end loop' or just 'end loop' comment
      if (lowerLine.includes('end loop') || lowerLine.includes('# end loop')) {
          addCmd(CommandType.REPEAT_END);
          continue;
      }
      
      // Skip other comments that are NOT end loop
      if (trimmedLine.startsWith('#')) continue;

      const cleanLine = lowerLine.replace('rover.', '');

      if (cleanLine.includes('move') || cleanLine.includes('maju')) {
        const valMatch = cleanLine.match(/\((\d+)\)/);
        addCmd(CommandType.MOVE_FORWARD, valMatch ? parseInt(valMatch[1]) : 1);
      } 
      else if (cleanLine.includes('left') || cleanLine.includes('kiri')) {
        addCmd(CommandType.TURN_LEFT);
      }
      else if (cleanLine.includes('right') || cleanLine.includes('kanan')) {
        addCmd(CommandType.TURN_RIGHT);
      }
      else if (cleanLine.includes('jump') || cleanLine.includes('lompat')) {
        addCmd(CommandType.JUMP);
      }
    }
  } catch (e) {
    return { commands: [], error: "Syntax Error." };
  }

  return { commands };
};

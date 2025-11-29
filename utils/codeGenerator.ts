
import { Command, CommandType } from '../types';

export const generateCodeFromCommands = (commands: Command[]): string => {
  let code = "";
  let indentLevel = 0;
  
  const getIndent = () => "  ".repeat(indentLevel);

  commands.forEach(cmd => {
    switch (cmd.type) {
      case CommandType.MOVE_FORWARD:
        code += `${getIndent()}rover.move(${cmd.value || 1})\n`;
        break;
      case CommandType.TURN_LEFT:
        code += `${getIndent()}rover.left()\n`;
        break;
      case CommandType.TURN_RIGHT:
        code += `${getIndent()}rover.right()\n`;
        break;
      case CommandType.JUMP:
        code += `${getIndent()}rover.jump()\n`;
        break;
      case CommandType.REPEAT_START:
        code += `${getIndent()}for i in range(${cmd.value || 3}):\n`;
        indentLevel++;
        break;
      case CommandType.REPEAT_END:
        if (indentLevel > 0) indentLevel--;
        code += `${getIndent()}# end loop\n`; 
        break;
    }
  });

  return code.trim();
};

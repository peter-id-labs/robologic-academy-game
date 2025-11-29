
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ROBOT_MESSAGES, LEVELS } from './constants';
import { LevelConfig, Command, CommandType, Direction, Position, SimulationState, UserProgress, AppMode } from './types';
import CodeBlock from './components/CodeBlock';
import SensorPanel from './components/SensorPanel';
import CLIEditor from './components/CLIEditor';
import QuizModal from './components/QuizModal';
import GuideModal from './components/GuideModal';
import LevelBuilder from './components/LevelBuilder';
import { generateLevel } from './services/geminiService';
import { parseCodeToCommands } from './utils/codeParser';
import { generateCodeFromCommands } from './utils/codeGenerator';

const App: React.FC = () => {
  // Navigation Mode
  const [appMode, setAppMode] = useState<AppMode>('CAMPAIGN');
  
  // Custom Levels State
  const [customLevels, setCustomLevels] = useState<LevelConfig[]>(() => {
    const saved = localStorage.getItem('robo_custom_levels');
    return saved ? JSON.parse(saved) : [];
  });

  // User Progression
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('robo_progress');
    return saved ? JSON.parse(saved) : { level: 1, xp: 0, totalPoints: 0, maxLevelReached: 1 };
  });

  // Editor Mode & Code
  const [editorMode, setEditorMode] = useState<'BLOCKS' | 'CLI'>('BLOCKS');
  const [cliCode, setCliCode] = useState<string>("");
  const [cliError, setCliError] = useState<string | null>(null);
  
  // Commands (Source of Truth for Blocks)
  const [commands, setCommands] = useState<Command[]>([]);

  // Drag & Drop State
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // UI States
  const [levelConfig, setLevelConfig] = useState<LevelConfig | null>(null);
  const [isGeneratingLevel, setIsGeneratingLevel] = useState<boolean>(true);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [confirmClear, setConfirmClear] = useState<boolean>(false); // State for clear confirmation
  
  // Game State
  const [simState, setSimState] = useState<SimulationState>({
    robotPos: { x: 0, y: 0 },
    robotDir: Direction.EAST,
    collectedItems: [],
    isRunning: false,
    isWon: false,
    isCrashed: false,
    currentStepIndex: -1,
    logs: [ROBOT_MESSAGES.IDLE]
  });

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Refs
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const commandsEndRef = useRef<HTMLDivElement>(null);
  const gameBoardRef = useRef<HTMLDivElement>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('robo_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  useEffect(() => {
    localStorage.setItem('robo_custom_levels', JSON.stringify(customLevels));
  }, [customLevels]);

  // --- CUSTOM LEVEL HANDLERS ---
  const saveCustomLevel = (level: LevelConfig) => {
    setCustomLevels(prev => [...prev, level]);
  };

  const deleteCustomLevel = (id: string | number) => {
    if (confirm("Yakin ingin menghapus level ini?")) {
        setCustomLevels(prev => prev.filter(l => l.id !== id));
    }
  };

  const playCustomLevel = (level: LevelConfig) => {
    setAppMode('PLAY_CUSTOM');
    setIsGeneratingLevel(false);
    setFeedbackMessage(null);
    setCommands([]);
    setCliCode("");
    setLevelConfig(level);
    setSimState({
        robotPos: { ...level.startPos },
        robotDir: level.startDir,
        collectedItems: [],
        isRunning: false,
        isWon: false,
        isCrashed: false,
        currentStepIndex: -1,
        logs: ["SYSTEM: Custom Level Loaded."]
    });
  };

  // --- SYNC LOGIC ---

  useEffect(() => {
    if (editorMode === 'BLOCKS') {
       const code = generateCodeFromCommands(commands);
       setCliCode(code);
    }
  }, [commands, editorMode]);

  const handleCliChange = (newCode: string) => {
    setCliCode(newCode);
    const { commands: parsedCmds } = parseCodeToCommands(newCode);
    setCommands(parsedCmds);
  };

  // --- DRAG AND DROP HANDLERS ---
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnter = (index: number) => {
    if (draggedItemIndex === null) return;
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === dropIndex) {
        setDraggedItemIndex(null);
        setDragOverIndex(null);
        return;
    }

    const newCommands = [...commands];
    const [draggedItem] = newCommands.splice(draggedItemIndex, 1);
    newCommands.splice(dropIndex, 0, draggedItem);
    
    setCommands(newCommands);
    setDraggedItemIndex(null);
    setDragOverIndex(null);
  };

  // --- LEVEL LOADING ---

  useEffect(() => {
    if (appMode === 'CAMPAIGN') {
        loadNewLevel(userProgress.level);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appMode]);

  const loadNewLevel = async (levelIdx: number) => {
    if (appMode !== 'CAMPAIGN') return;

    setIsGeneratingLevel(true);
    setFeedbackMessage(null);
    setCommands([]);
    setCliCode("");
    
    try {
      let newLevel: LevelConfig;
      if (levelIdx <= LEVELS.length) {
        newLevel = LEVELS[levelIdx - 1];
      } else {
        newLevel = await generateLevel(levelIdx);
      }

      setLevelConfig(newLevel);
      if(newLevel.quiz) {
        setShowQuiz(true);
      }
      
      setSimState({
        robotPos: { ...newLevel.startPos },
        robotDir: newLevel.startDir,
        collectedItems: [],
        isRunning: false,
        isWon: false,
        isCrashed: false,
        currentStepIndex: -1,
        logs: ["SYSTEM: Level Loaded."]
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingLevel(false);
    }
  };

  const resetSimulation = useCallback(() => {
    if (!levelConfig) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setSimState({
      robotPos: { ...levelConfig.startPos },
      robotDir: levelConfig.startDir,
      collectedItems: [],
      isRunning: false,
      isWon: false,
      isCrashed: false,
      currentStepIndex: -1,
      logs: [ROBOT_MESSAGES.IDLE]
    });
  }, [levelConfig]);

  // --- COMMAND MGMT ---

  const addCommand = (type: CommandType, value: number = 1) => {
    if (simState.isRunning || !levelConfig) return;
    
    // STRICT RAM CHECK - Cannot add more blocks if full
    if (commands.length >= levelConfig.maxCommands) {
        // Visual shake or alert could go here
        return; 
    }

    const newCmd: Command = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      value: type === CommandType.REPEAT_START ? 3 : value
    };
    
    setCommands(prev => [...prev, newCmd]);
    setTimeout(() => commandsEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const removeCommand = (id: string) => {
    if (simState.isRunning) return;
    setCommands(prev => prev.filter(c => c.id !== id));
  };

  const clearAllCommands = () => {
    if (simState.isRunning) return;

    if (confirmClear) {
        setCommands([]);
        setCliCode("");
        setConfirmClear(false);
    } else {
        setConfirmClear(true);
        setTimeout(() => setConfirmClear(false), 3000); // Auto reset state after 3s
    }
  };

  const updateCommandValue = (id: string, val: number) => {
    if (simState.isRunning) return;
    setCommands(prev => prev.map(c => c.id === id ? { ...c, value: val } : c));
  };

  // --- EXECUTION LOGIC ---

  const compileCommands = (sourceCommands: Command[]): Command[] => {
    const expand = (cmds: Command[]): Command[] => {
        const result: Command[] = [];
        let i = 0;
        while (i < cmds.length) {
            const cmd = cmds[i];
            if (cmd.type === CommandType.REPEAT_START) {
                let loopContent: Command[] = [];
                let depth = 1;
                let j = i + 1;
                while (j < cmds.length && depth > 0) {
                    if (cmds[j].type === CommandType.REPEAT_START) depth++;
                    if (cmds[j].type === CommandType.REPEAT_END) depth--;
                    if (depth > 0) loopContent.push(cmds[j]);
                    j++;
                }
                
                const iterations = cmd.value || 2;
                for (let k = 0; k < iterations; k++) {
                   result.push(...expand(loopContent));
                }
                i = j; 
            } else if (cmd.type !== CommandType.REPEAT_END) {
                result.push(cmd);
                i++;
            } else {
                i++;
            }
        }
        return result;
    }

    return expand(sourceCommands);
  };

  const runSimulation = () => {
    if (!levelConfig) return;
    
    let sourceCmds = commands;
    if (editorMode === 'CLI') {
        const { commands: parsedCmds, error } = parseCodeToCommands(cliCode);
        if (error) {
            setCliError(error);
            alert(error);
            return;
        }
        setCliError(null);
        sourceCmds = parsedCmds;
        setCommands(parsedCmds);
    }

    if (sourceCmds.length === 0) {
        setFeedbackMessage("⚠️ Masukkan perintah dulu!");
        return;
    }

    // STRICT RAM VALIDATION AT RUNTIME
    if (sourceCmds.length > levelConfig.maxCommands) {
        setFeedbackMessage(`❌ MEMORY OVERLOAD!\nPenggunaan: ${sourceCmds.length}/${levelConfig.maxCommands}.\nKurangi kode agar bisa berjalan.`);
        setSimState(prev => ({ ...prev, logs: ["ERROR: RAM LIMIT EXCEEDED"] }));
        return;
    }

    setFeedbackMessage(null);
    const executionQueue = compileCommands(sourceCmds);
    
    if (gameBoardRef.current) {
        gameBoardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    resetSimulation();
    setSimState(prev => ({ ...prev, isRunning: true, logs: [ROBOT_MESSAGES.RUNNING] }));
    
    setTimeout(() => {
      executeStep(0, levelConfig.startPos, levelConfig.startDir, [], executionQueue);
    }, 500);
  };

  const executeStep = (stepIndex: number, currentPos: Position, currentDir: Direction, currentCollected: Position[], queue: Command[]) => {
    if (!levelConfig) return;

    if (stepIndex >= queue.length) {
      setSimState(prev => ({ ...prev, isRunning: false }));
      
      const atGoal = currentPos.x === levelConfig.goalPos.x && currentPos.y === levelConfig.goalPos.y;
      const allItemsCollected = currentCollected.length === levelConfig.items.length;

      if (atGoal && allItemsCollected) {
         handleWin();
      } else if (atGoal && !allItemsCollected) {
         handleFail(`🔒 PINTU TERKUNCI! Butuh ${levelConfig.items.length} Energi Core.`);
      } else {
         handleFail("⚠️ Robot berhenti sebelum sampai tujuan.");
      }
      return;
    }

    const command = queue[stepIndex];
    let newPos = { ...currentPos };
    let newDir = currentDir;
    let crashed = false;

    if (command.type === CommandType.MOVE_FORWARD) {
      const steps = command.value || 1;
      for(let i=0; i<steps; i++) {
        let tempPos = { ...newPos };
        if (currentDir === Direction.NORTH) tempPos.y -= 1;
        else if (currentDir === Direction.EAST) tempPos.x += 1;
        else if (currentDir === Direction.SOUTH) tempPos.y += 1;
        else if (currentDir === Direction.WEST) tempPos.x -= 1;

        if (checkCollision(tempPos, levelConfig)) {
          crashed = true;
          break;
        }
        newPos = tempPos;
      }
    } 
    else if (command.type === CommandType.JUMP) {
        let landPos = { ...newPos };
        if (currentDir === Direction.NORTH) { landPos.y -= 2; }
        else if (currentDir === Direction.EAST) { landPos.x += 2; }
        else if (currentDir === Direction.SOUTH) { landPos.y += 2; }
        else if (currentDir === Direction.WEST) { landPos.x -= 2; }
        
        if (checkCollision(landPos, levelConfig)) crashed = true;
        else newPos = landPos;
    }
    else if (command.type === CommandType.TURN_LEFT) {
      newDir = (currentDir + 3) % 4;
    } else if (command.type === CommandType.TURN_RIGHT) {
      newDir = (currentDir + 1) % 4;
    }

    let nextCollected = [...currentCollected];
    const itemIndex = levelConfig.items.findIndex(item => item.x === newPos.x && item.y === newPos.y);
    const alreadyCollected = nextCollected.some(item => item.x === newPos.x && item.y === newPos.y);
    
    if (itemIndex !== -1 && !alreadyCollected && !crashed) {
        nextCollected.push(levelConfig.items[itemIndex]);
    }

    setSimState(prev => ({
      ...prev,
      robotPos: newPos,
      robotDir: newDir,
      collectedItems: nextCollected,
      currentStepIndex: stepIndex,
      isCrashed: crashed,
      logs: crashed ? [ROBOT_MESSAGES.CRASH] : [`Step ${stepIndex+1}: ${command.type}`]
    }));

    if (crashed) {
      handleFail("💥 TABRAKAN! Robot menabrak dinding.");
      setSimState(prev => ({ ...prev, isRunning: false }));
    } else {
      timerRef.current = setTimeout(() => {
        executeStep(stepIndex + 1, newPos, newDir, nextCollected, queue);
      }, 500);
    }
  };

  const checkCollision = (pos: Position, currentLevel: LevelConfig): boolean => {
    if (pos.x < 0 || pos.x >= currentLevel.gridSize || pos.y < 0 || pos.y >= currentLevel.gridSize) return true;
    return currentLevel.obstacles.some(obs => obs.x === pos.x && obs.y === pos.y);
  };

  const handleWin = () => {
    if (!levelConfig) return;
    setSimState(prev => ({ ...prev, isWon: true, logs: [ROBOT_MESSAGES.WIN] }));
    
    // Efficiency Scoring Calculation
    const usedRam = commands.length;
    const maxRam = levelConfig.maxCommands;
    const efficiencyBonus = Math.max(0, (maxRam - usedRam) * 50); // 50 points per unused slot
    const baseScore = 100;
    const levelScore = baseScore + efficiencyBonus;

    setFeedbackMessage(`🏆 MISI SELESAI!\nSkor: ${levelScore} (Base: ${baseScore} + Efisiensi: ${efficiencyBonus})`);

    // Only progress if in Campaign mode
    if (!levelConfig.isCustom) {
        const newXP = userProgress.xp + levelScore;
        const newTotalPoints = (userProgress.totalPoints || 0) + levelScore;
        const newLevel = userProgress.level + 1;
        
        setUserProgress({ 
            level: newLevel, 
            xp: newXP, 
            totalPoints: newTotalPoints,
            maxLevelReached: newLevel 
        });
    }
  };

  const handleFail = (reason: string) => {
    if (!levelConfig) return;
    setFeedbackMessage(`${reason}\nPeriksa logikamu dan coba lagi.`);
  };

  const skipLevel = () => {
    if (!levelConfig) return;
    const newLevel = userProgress.level + 1;
    setUserProgress(prev => ({ ...prev, level: newLevel, maxLevelReached: newLevel }));
    loadNewLevel(newLevel);
  };

  const renderBlocks = () => {
    let depth = 0;
    return commands.map((cmd, idx) => {
        if (cmd.type === CommandType.REPEAT_END) depth = Math.max(0, depth - 1);
        const el = (
            <CodeBlock 
                key={cmd.id} 
                command={cmd} 
                index={idx} 
                isActive={false}
                onDelete={removeCommand}
                disabled={simState.isRunning}
                onUpdateValue={(val) => updateCommandValue(cmd.id, val)}
                indentDepth={depth}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDrop={handleDrop}
                isDragging={draggedItemIndex === idx}
                isOver={dragOverIndex === idx}
            />
        );
        if (cmd.type === CommandType.REPEAT_START) depth++;
        return el;
    });
  };

  const renderGrid = () => {
    if (!levelConfig) return null;
    const allItemsCollected = simState.collectedItems.length >= levelConfig.items.length;

    const grid = [];
    for (let y = 0; y < levelConfig.gridSize; y++) {
      for (let x = 0; x < levelConfig.gridSize; x++) {
        const isRobot = simState.robotPos.x === x && simState.robotPos.y === y;
        const isGoal = levelConfig.goalPos.x === x && levelConfig.goalPos.y === y;
        const isObstacle = levelConfig.obstacles.some(o => o.x === x && o.y === y);
        const isItem = levelConfig.items.some(i => i.x === x && i.y === y);
        const isCollected = simState.collectedItems.some(i => i.x === x && i.y === y);
        const rotationStyle = { transform: `rotate(${simState.robotDir * 90}deg)` };

        grid.push(
          <div 
            key={`${x}-${y}`} 
            className={`
              w-full h-full border border-slate-700 relative flex items-center justify-center
              ${isObstacle ? 'bg-slate-800' : 'bg-slate-900/50'}
              ${isGoal ? (allItemsCollected ? 'bg-green-900/40 border-2 border-green-500' : 'bg-red-900/20 border border-red-900') : ''}
            `}
          >
            <span className="absolute top-0.5 left-0.5 text-[6px] md:text-[8px] text-slate-600 font-mono">{x},{y}</span>
            {isGoal && (
              <div className={`absolute inset-0 flex items-center justify-center flex-col ${isRobot ? 'opacity-20' : 'opacity-100'}`}>
                 <span className={`text-xl md:text-2xl animate-pulse ${allItemsCollected ? 'grayscale-0' : 'grayscale'}`}>
                    {allItemsCollected ? '🏁' : '🔒'}
                 </span>
              </div>
            )}
            {isItem && !isCollected && <div className="absolute z-10 animate-bounce text-yellow-400">⚡</div>}
            {isObstacle && <div className="w-full h-full bg-slate-700 flex items-center justify-center border border-slate-600"><span className="text-lg opacity-60">🪨</span></div>}
            {isRobot && (
              <div className="w-4/5 h-4/5 transition-all duration-500 ease-in-out z-20 text-2xl md:text-3xl flex items-center justify-center drop-shadow-2xl" style={rotationStyle}>
                {simState.isCrashed ? '💥' : '🤖'}
              </div>
            )}
          </div>
        );
      }
    }
    return grid;
  };

  const isRamFull = commands.length >= (levelConfig?.maxCommands || 0);

  return (
    <div className="min-h-screen lg:h-screen bg-slate-950 text-slate-200 flex flex-col font-inter">
      
      {showQuiz && levelConfig?.quiz && !levelConfig.isCustom && (
        <QuizModal 
            topicTitle={levelConfig.learningTopic?.title || "Memuat..."}
            topicContent={levelConfig.learningTopic?.content || ""}
            quiz={levelConfig.quiz}
            onComplete={() => { setShowQuiz(false); setShowGuide(userProgress.level === 1); }} 
        />
      )}

      {showGuide && <GuideModal onClose={() => setShowGuide(false)} />}

      <header className="bg-slate-900 border-b border-slate-800 p-3 shrink-0 z-40 sticky top-0 shadow-xl">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-lg">RL</div>
                <div>
                    <h1 className="font-bold text-lg leading-none">RoboLogic</h1>
                    <span className="text-[10px] text-cyan-400 uppercase tracking-widest">Academy</span>
                </div>
            </div>
            
            {/* Mode Switcher */}
            <div className="flex bg-slate-800 rounded-lg p-1 ml-4 border border-slate-700">
                <button 
                    onClick={() => setAppMode('CAMPAIGN')}
                    className={`px-3 py-1 text-xs font-bold rounded ${appMode === 'CAMPAIGN' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                    CAMPAIGN
                </button>
                <button 
                    onClick={() => setAppMode('BUILDER')}
                    className={`px-3 py-1 text-xs font-bold rounded ${appMode === 'BUILDER' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                    BUILDER
                </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
             <div className="bg-slate-800 px-3 py-1 rounded text-xs border border-slate-700 mr-2 flex gap-3">
                 <span className="text-yellow-400 font-bold">TOTAL SKOR: {userProgress.totalPoints || 0}</span>
             </div>
             {appMode === 'CAMPAIGN' && (
                 <>
                    <span className="text-xs text-slate-500 mr-2 hidden md:block">Misi: {levelConfig?.name} (Lvl {userProgress.level})</span>
                    <button onClick={skipLevel} className="text-xs bg-yellow-800 hover:bg-yellow-700 px-3 py-1 rounded border border-yellow-700 flex items-center gap-1">
                         Skip ⏩
                    </button>
                 </>
             )}
             {appMode === 'PLAY_CUSTOM' && (
                 <button onClick={() => setAppMode('BUILDER')} className="text-xs bg-slate-700 px-3 py-1 rounded border border-slate-600">
                     ⬅ Kembali ke Builder
                 </button>
             )}
             <button onClick={() => setShowGuide(true)} className="ml-2 px-3 py-1 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white text-xs font-bold rounded flex items-center gap-1">
                 📖 Bantuan
             </button>
          </div>
        </div>
      </header>

      {/* VIEW: BUILDER */}
      {appMode === 'BUILDER' && (
          <main className="flex-grow w-full max-w-[1600px] mx-auto p-4 overflow-hidden">
             <LevelBuilder 
                savedLevels={customLevels}
                onSaveLevel={saveCustomLevel}
                onDeleteLevel={deleteCustomLevel}
                onPlayLevel={playCustomLevel}
             />
          </main>
      )}

      {/* VIEW: GAME (CAMPAIGN OR CUSTOM PLAY) */}
      {(appMode === 'CAMPAIGN' || appMode === 'PLAY_CUSTOM') && (
        <main className="flex-grow w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 lg:overflow-hidden relative">
            
            {/* Loading State */}
            {!levelConfig && isGeneratingLevel && (
                <div className="absolute inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center text-cyan-400 gap-4">
                    <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-mono text-lg animate-pulse">MEMUAT MISI...</p>
                </div>
            )}

            <div className="lg:col-span-7 flex flex-col gap-4 lg:overflow-y-auto lg:pr-2">
            <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-3 flex justify-between items-center backdrop-blur">
                <div className="flex gap-4 text-xs font-mono text-slate-400">
                    <span className={simState.collectedItems.length >= (levelConfig?.items.length || 0) ? "text-green-400" : "text-yellow-400"}>
                        ENERGI: {simState.collectedItems.length}/{levelConfig?.items.length}
                    </span>
                    <span className={isRamFull ? "text-red-500 font-bold animate-pulse" : "text-slate-500"}>
                        RAM: {commands.length}/{levelConfig?.maxCommands}
                    </span>
                    {appMode === 'PLAY_CUSTOM' && <span className="text-purple-400 font-bold">MODE: CUSTOM LEVEL</span>}
                </div>
            </div>

            <div className="flex flex-col md:flex-row lg:flex-row gap-4">
                <div ref={gameBoardRef} className="w-full md:w-auto md:flex-1">
                    <div className="aspect-square w-full max-w-[550px] mx-auto bg-slate-900 rounded-xl border-2 border-slate-800 p-2 shadow-2xl relative overflow-hidden group">
                        <div 
                            className="grid gap-1 w-full h-full transition-all"
                            style={{ 
                                gridTemplateColumns: `repeat(${levelConfig?.gridSize || 5}, 1fr)`,
                                gridTemplateRows: `repeat(${levelConfig?.gridSize || 5}, 1fr)`
                            }}
                        >
                            {renderGrid()}
                        </div>
                        
                        {(simState.isWon || simState.isCrashed || (!simState.isRunning && simState.isWon)) && (
                        <div className="absolute inset-0 bg-slate-900/95 flex items-center justify-center flex-col p-6 text-center z-20 backdrop-blur-md rounded-lg animate-fade-in">
                            <h2 className={`text-3xl font-bold mb-2 ${simState.isWon ? 'text-green-400' : 'text-red-500'}`}>{simState.isWon ? "LEVEL SELESAI!" : "MISI GAGAL"}</h2>
                            <div className="text-5xl mb-4 animate-bounce">{simState.isWon ? '🏆' : '💥'}</div>
                            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-xs text-slate-300 whitespace-pre-line mb-6 shadow-inner max-w-sm mx-auto">
                            {feedbackMessage}
                            </div>
                            <div className="flex gap-2 justify-center">
                                <button onClick={resetSimulation} className="bg-slate-700 hover:bg-slate-600 text-white py-2 px-6 rounded-lg font-bold text-sm">COBA LAGI</button>
                                {simState.isWon && appMode === 'CAMPAIGN' && (
                                    <button onClick={() => loadNewLevel(userProgress.level)} className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg text-sm shadow-lg">LEVEL SELANJUTNYA</button>
                                )}
                                {simState.isWon && appMode === 'PLAY_CUSTOM' && (
                                    <button onClick={() => setAppMode('BUILDER')} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-6 rounded-lg text-sm shadow-lg">KEMBALI KE MENU</button>
                                )}
                            </div>
                        </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-4 w-full md:w-48 lg:w-56 shrink-0">
                    <SensorPanel robotPos={simState.robotPos} robotDir={simState.robotDir} level={levelConfig || { gridSize: 5, obstacles: [] } as any} />
                </div>
            </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:h-full lg:overflow-hidden pb-10 lg:pb-0">
            <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 flex gap-2 shrink-0 justify-between items-center">
                <div className="flex gap-2 flex-1">
                    <button onClick={() => setEditorMode('BLOCKS')} disabled={simState.isRunning} className={`flex-1 py-2 text-xs font-bold rounded transition-all ${editorMode === 'BLOCKS' ? 'bg-cyan-700 text-white shadow' : 'text-slate-500 hover:bg-slate-800'}`}>🧩 BLOK VISUAL</button>
                    <button onClick={() => setEditorMode('CLI')} disabled={simState.isRunning} className={`flex-1 py-2 text-xs font-bold rounded transition-all ${editorMode === 'CLI' ? 'bg-yellow-700 text-white shadow' : 'text-slate-500 hover:bg-slate-800'}`}>💻 MODE KETIK</button>
                </div>
                {(commands.length > 0 || cliCode.trim().length > 0) && (
                     <button 
                        onClick={clearAllCommands} 
                        disabled={simState.isRunning} 
                        className={`px-3 py-2 rounded text-xs transition-all border flex items-center gap-1 ${
                            confirmClear 
                            ? 'bg-red-600 text-white border-red-500 font-bold animate-pulse' 
                            : 'bg-red-900/30 hover:bg-red-900/60 text-red-200 border-red-900/50'
                        }`} 
                        title="Hapus Semua Blok"
                    >
                        {confirmClear ? "YAKIN?" : "🗑"}
                    </button>
                )}
            </div>

            <div className={`bg-slate-900 border ${isRamFull ? 'border-red-500' : 'border-slate-800'} rounded-xl flex-grow flex flex-col shadow-lg overflow-hidden min-h-[400px] lg:min-h-0 relative transition-colors duration-300`}>
                {editorMode === 'BLOCKS' ? (
                    <>
                        <div className="p-2 grid grid-cols-2 gap-2 bg-slate-800/50 border-b border-slate-800 shrink-0">
                            <button onClick={() => addCommand(CommandType.MOVE_FORWARD)} disabled={simState.isRunning || isRamFull} className={`bg-blue-600 hover:bg-blue-500 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed`}>↑ MAJU</button>
                            <div className="grid grid-cols-2 gap-1">
                                <button onClick={() => addCommand(CommandType.TURN_LEFT)} disabled={simState.isRunning || isRamFull} className="bg-purple-600 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed">↺ KIRI</button>
                                <button onClick={() => addCommand(CommandType.TURN_RIGHT)} disabled={simState.isRunning || isRamFull} className="bg-purple-600 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed">↻ KANAN</button>
                            </div>
                            <button onClick={() => addCommand(CommandType.JUMP)} disabled={simState.isRunning || isRamFull} className="bg-orange-600 hover:bg-orange-500 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed">⤴ LOMPAT</button>
                            <div className="col-span-2 grid grid-cols-2 gap-1">
                                <button onClick={() => addCommand(CommandType.REPEAT_START)} disabled={simState.isRunning || isRamFull} className="bg-yellow-600 hover:bg-yellow-500 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed">🔁 ULANGI</button>
                                <button onClick={() => addCommand(CommandType.REPEAT_END)} disabled={simState.isRunning || isRamFull} className="bg-slate-600 hover:bg-slate-500 text-white p-2 rounded text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed">🔚 AKHIR ULANGI</button>
                            </div>
                        </div>
                        <div className="flex-1 bg-slate-950 p-2 overflow-y-auto relative">
                            {commands.length === 0 && <div className="text-center text-slate-600 p-8">Area Kode Kosong. Tambahkan perintah dari atas.</div>}
                            {renderBlocks()}
                            <div ref={commandsEndRef} />
                        </div>
                    </>
                ) : (
                    <CLIEditor 
                        code={cliCode} 
                        onChange={handleCliChange} 
                        disabled={simState.isRunning}
                        error={cliError}
                    />
                )}
                <div className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2 shrink-0">
                <button onClick={resetSimulation} disabled={simState.isRunning} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded font-bold text-xs">RESET</button>
                <button onClick={runSimulation} disabled={simState.isRunning} className={`flex-1 font-bold py-2 rounded flex items-center justify-center gap-2 transition-all ${simState.isRunning ? 'bg-yellow-600 animate-pulse' : 'bg-green-600 hover:bg-green-500'} text-white`}>{simState.isRunning ? "MENJALANKAN..." : "▶ EKSEKUSI"}</button>
                </div>
            </div>
            </div>
        </main>
      )}
    </div>
  );
};

export default App;

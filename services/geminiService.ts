
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Command, LevelConfig, Direction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for generating levels
const levelSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Sci-fi mission name" },
    description: { type: Type.STRING, description: "Mission briefing" },
    gridSize: { type: Type.INTEGER, description: "Min 5, Max 9" },
    startX: { type: Type.INTEGER },
    startY: { type: Type.INTEGER },
    startDir: { type: Type.INTEGER },
    goalX: { type: Type.INTEGER },
    goalY: { type: Type.INTEGER },
    obstacles: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: { x: { type: Type.INTEGER }, y: { type: Type.INTEGER } }
      }
    },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: { x: { type: Type.INTEGER }, y: { type: Type.INTEGER } }
      }
    },
    maxCommands: { type: Type.INTEGER },
    tutorial: { type: Type.STRING },
    learningTopic: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        content: { type: Type.STRING, description: "Explain a coding concept (Loops, If/Else, Variables) in Bahasa Indonesia." }
      },
      required: ["title", "content"]
    },
    quiz: {
      type: Type.OBJECT,
      description: "A logic question related to the learning topic.",
      properties: {
        question: { type: Type.STRING, description: "The question text (e.g., comparison logic, loop prediction)" },
        options: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4 multiple choice answers" },
        correctIndex: { type: Type.INTEGER, description: "0-3 index of correct answer" },
        explanation: { type: Type.STRING, description: "Why it is correct" }
      },
      required: ["question", "options", "correctIndex", "explanation"]
    }
  },
  required: ["name", "description", "gridSize", "startX", "startY", "goalX", "goalY", "obstacles", "items", "maxCommands", "learningTopic", "quiz"]
};

export const generateLevel = async (userLevel: number): Promise<LevelConfig> => {
  // Scale difficulty based on user level
  const gridSize = Math.min(5 + Math.floor(userLevel / 3), 9);
  const complexity = userLevel > 5 ? "Complex Logic (Loops needed)" : "Basic Logic";
  
  const prompt = `
    Generate a coding puzzle for a student at Level ${userLevel}.
    Grid Size: Approx ${gridSize}x${gridSize}.
    Focus: ${complexity}.
    
    If Level > 3, require the user to use "Repeat/Loop" logic mentally (e.g. repetitive patterns).
    If Level > 5, introduce tricky obstacles requiring efficiency.
    
    IMPORTANT: Include a 'quiz' object with a logic question (comparison, arithmetic, or flow prediction) in Bahasa Indonesia.
    Example Quiz: "Jika A = 10 dan B = 5, manakah yang benar?" Options: ["A < B", "A == B", "A > B", "A <= B"].
    
    Ensure maxCommands is generous enough (optimal path * 1.5).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: levelSchema
      }
    });

    const data = JSON.parse(response.text || "{}");
    
    return {
      id: Date.now(),
      name: data.name || `Sector ${userLevel}-Alpha`,
      description: data.description || "Navigasi area ini.",
      gridSize: data.gridSize || gridSize,
      startPos: { x: data.startX || 0, y: data.startY || 0 },
      startDir: data.startDir ?? Direction.EAST,
      goalPos: { x: data.goalX || gridSize-1, y: data.goalY || gridSize-1 },
      obstacles: data.obstacles || [],
      items: data.items || [],
      maxCommands: data.maxCommands || 20,
      tutorial: data.tutorial || "Good luck!",
      difficulty: userLevel,
      learningTopic: data.learningTopic || { title: "Dasar Logika", content: "Logika adalah fondasi pemrograman." },
      quiz: data.quiz || { 
        question: "Berapa 1 + 1 dalam biner?", 
        options: ["2", "10", "11", "0"], 
        correctIndex: 1, 
        explanation: "Dalam biner, 1+1 = 10 (decimal 2)." 
      }
    };
  } catch (error) {
    console.error("AI Gen Error:", error);
    // Fallback
    return {
      id: 999,
      name: "Offline Simulation",
      description: "AI Offline. Standard training mode.",
      gridSize: 6,
      startPos: { x: 0, y: 0 },
      startDir: Direction.EAST,
      goalPos: { x: 5, y: 5 },
      obstacles: [{ x: 2, y: 2 }, { x: 3, y: 3 }],
      items: [],
      maxCommands: 15,
      tutorial: "Reach the goal.",
      difficulty: 1,
      learningTopic: { title: "Mode Offline", content: "Koneksi terputus." },
      quiz: {
          question: "Apa fungsi perintah 'MAJU'?",
          options: ["Mundur", "Gerak ke depan", "Diam", "Melompat"],
          correctIndex: 1,
          explanation: "Maju menggerakkan robot ke arah hadapnya."
      }
    };
  }
};

export const getAIFeedback = async (
  isWin: boolean,
  commands: Command[],
  userCode: string, // New: Pass raw text code if available
  levelContext: string,
): Promise<string> => {
  const prompt = `
    Student ${isWin ? "completed" : "failed"} level: "${levelContext}".
    Commands used: ${commands.map(c => `${c.type}(${c.value||1})`).join(', ')}.
    Raw Code Input: "${userCode}".
    
    Give feedback in Bahasa Indonesia.
    If they used Loops/Repeat in raw code, praise them highly!
    If they failed, give a specific hint about logic.
    Max 3 sentences. Tone: Encouraging Instructor.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Teruslah berlatih!";
  } catch {
    return isWin ? "Luar biasa!" : "Jangan menyerah!";
  }
};

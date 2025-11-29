
import React from 'react';

interface CLIEditorProps {
  code: string;
  onChange: (val: string) => void;
  disabled: boolean;
  error?: string | null;
}

const CLIEditor: React.FC<CLIEditorProps> = ({ code, onChange, disabled, error }) => {
  
  const insertSnippet = (snippet: string) => {
    if (disabled) return;
    onChange(code + snippet + "\n");
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const lines = code.split('\n').length;

  return (
    <div className="flex flex-col h-full bg-slate-950 font-mono text-sm relative group">
      
      {/* Suggestions Toolbar */}
      <div className="bg-slate-900 border-b border-slate-800 p-2 flex gap-2 overflow-x-auto">
        <span className="text-xs text-slate-500 self-center mr-2">BANTUAN:</span>
        <button onClick={() => insertSnippet("rover.move(1)")} disabled={disabled} className="px-2 py-1 bg-blue-900/50 hover:bg-blue-800 text-blue-200 rounded text-xs border border-blue-800">
           + MAJU
        </button>
        <button onClick={() => insertSnippet("rover.left()")} disabled={disabled} className="px-2 py-1 bg-purple-900/50 hover:bg-purple-800 text-purple-200 rounded text-xs border border-purple-800">
           + KIRI
        </button>
        <button onClick={() => insertSnippet("rover.right()")} disabled={disabled} className="px-2 py-1 bg-purple-900/50 hover:bg-purple-800 text-purple-200 rounded text-xs border border-purple-800">
           + KANAN
        </button>
        <button onClick={() => insertSnippet("rover.jump()")} disabled={disabled} className="px-2 py-1 bg-orange-900/50 hover:bg-orange-800 text-orange-200 rounded text-xs border border-orange-800">
           + LOMPAT
        </button>
        <button onClick={() => insertSnippet("for i in range(3):\n  rover.move(1)\n# end loop")} disabled={disabled} className="px-2 py-1 bg-yellow-900/50 hover:bg-yellow-800 text-yellow-200 rounded text-xs border border-yellow-800">
           + LOOP
        </button>
      </div>

      <div className="flex-1 relative flex overflow-hidden">
        {/* Line Numbers */}
        <div className="bg-slate-900 text-slate-500 p-4 pt-4 text-right select-none w-10 border-r border-slate-800 leading-6">
          {Array.from({ length: Math.max(lines, 10) }).map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Text Area */}
        <textarea
          value={code}
          onChange={handleChange}
          disabled={disabled}
          spellCheck={false}
          className="flex-1 bg-transparent text-slate-200 p-4 pt-4 leading-6 resize-none focus:outline-none focus:ring-0"
          placeholder={`# Ketik kodemu di sini atau gunakan tombol bantuan di atas.\nExample:\nrover.move(3)\nrover.left()`}
        />
      </div>

      {/* Error / Status Bar */}
      <div className={`p-2 text-xs border-t border-slate-800 font-bold ${error ? 'bg-red-900/50 text-red-300' : 'bg-slate-900 text-green-400'}`}>
        {error ? `❌ ${error}` : "✅ SYSTEM READY"}
      </div>
    </div>
  );
};

export default CLIEditor;

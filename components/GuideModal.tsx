
import React from 'react';

interface GuideModalProps {
  onClose: () => void;
}

const GuideModal: React.FC<GuideModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-cyan-600 rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 rounded-t-xl">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-cyan-400">📖</span> PANDUAN KADET
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white font-bold text-xl">✕</button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-6 text-slate-300">
          
          {/* Section 1: Intro */}
          <section>
            <h3 className="text-lg font-bold text-cyan-400 mb-2">1. Misi Utama</h3>
            <p>
              Tugasmu adalah memprogram <strong>Rover</strong> untuk mencapai <span className="text-green-400 font-bold">🏁 Target</span>. 
              Tapi hati-hati! Kamu harus mengambil semua <span className="text-yellow-400 font-bold">⚡ Energi Core</span> sebelum pintu target terbuka.
            </p>
          </section>

          {/* Section 2: Coding */}
          <section className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded border border-slate-800">
              <h4 className="font-bold text-white mb-2">🧩 Mode Blok</h4>
              <p className="text-sm mb-2">Cocok untuk pemula. Susun blok seperti puzzle.</p>
              <ul className="list-disc pl-4 text-xs space-y-1 text-slate-400">
                <li><span className="text-blue-400">MAJU</span>: Gerak lurus sesuai angka.</li>
                <li><span className="text-purple-400">PUTAR</span>: Belok 90 derajat.</li>
                <li><span className="text-orange-400">LOMPAT</span>: Melompati 1 kotak (bisa lewati batu).</li>
                <li><span className="text-yellow-400">ULANGI</span>: Mengulang perintah di bawahnya.</li>
              </ul>
            </div>
            <div className="bg-slate-950 p-4 rounded border border-slate-800">
              <h4 className="font-bold text-white mb-2">💻 Mode Terminal (CLI)</h4>
              <p className="text-sm mb-2">Ketik kode Python asli. Lebih cepat dan fleksibel.</p>
              <div className="font-mono text-xs bg-black p-2 rounded text-green-400">
                rover.move(3)<br/>
                rover.left()<br/>
                for i in range(2):<br/>
                &nbsp;&nbsp;rover.jump()
              </div>
            </div>
          </section>

          {/* Section 3: Logic */}
          <section>
            <h3 className="text-lg font-bold text-yellow-400 mb-2">💡 Tips Logika</h3>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                 <div className="bg-slate-800 p-2 rounded font-mono text-xs whitespace-nowrap">Looping</div>
                 <p className="text-sm">Gunakan <strong>ULANGI / Loop</strong> jika kamu melihat pola yang sama (misal: Maju, Belok, Maju, Belok). Ini menghemat memori!</p>
              </div>
              <div className="flex gap-3 items-start">
                 <div className="bg-slate-800 p-2 rounded font-mono text-xs whitespace-nowrap">Debugging</div>
                 <p className="text-sm">Jika Rover menabrak, jangan panik! Cek baris kodemu, perbaiki, dan coba lagi (Reset).</p>
              </div>
            </div>
          </section>

        </div>

        <div className="p-4 border-t border-slate-700 bg-slate-800/50 rounded-b-xl flex justify-center">
          <button 
            onClick={onClose}
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-8 rounded-lg shadow-lg shadow-cyan-900/20"
          >
            SAYA SIAP! 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuideModal;

import React from 'react';
import { PdfFile } from '../types';
import { Upload, FileText, Info, AlertTriangle, BrainCircuit, Thermometer, X, Trash2 } from 'lucide-react';

interface SidebarProps {
  onFileUpload: (file: File) => void;
  selectedFile: PdfFile | null;
  serverFiles: string[];
  onServerFileSelect: (fileName: string) => void;
  onRemoveFile: () => void;
  isThinkingEnabled: boolean;
  onToggleThinking: () => void;
  temperature: number;
  onTemperatureChange: (temp: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onFileUpload,
  selectedFile,
  serverFiles,
  onServerFileSelect,
  onRemoveFile,
  isThinkingEnabled,
  onToggleThinking,
  temperature,
  onTemperatureChange,
  isOpen,
  onClose
}) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-30 w-80 bg-secondary text-white flex flex-col h-screen shadow-2xl border-r border-slate-700
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:shadow-xl
      `}
    >
      <div className="p-6 border-b border-slate-700 flex items-center justify-between">
        <div className="flex flex-col items-center flex-1">
             {/* Logo */}
            <div className="mb-4 relative group cursor-pointer">
                {/* Glow effect behind the logo */}
                <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 rounded-full"></div>
                <img 
                    src="/logo.png" 
                    alt="Taleh Logo" 
                    className="w-32 h-32 object-contain relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-300 rounded-full" 
                />
            </div>
            <h2 className="text-xl font-bold tracking-wide">Taleh</h2>
            <p className="text-xs text-slate-400">Assistente Científico</p>
        </div>
        
        {/* Mobile Close Button */}
        <button 
            onClick={onClose} 
            className="md:hidden absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
        >
            <X size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Instructions */}
        <section className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2 text-blue-300 font-semibold uppercase text-xs tracking-wider">
            <Info size={14} /> Instruções
          </div>
          <ol className="list-decimal list-inside text-xs text-slate-400 space-y-1">
            <li>Selecione um PDF ou envie um novo.</li>
            <li>Digite sua pergunta ou escolha uma.</li>
            <li>Clique em Enviar.</li>
          </ol>
          <div className="mt-3 flex items-start gap-2 bg-yellow-500/10 p-2 rounded border border-yellow-500/20">
             <AlertTriangle size={12} className="text-yellow-500 mt-0.5 shrink-0" />
             <p className="text-[10px] text-yellow-500/80 leading-tight">
               A IA pode cometer erros. Verifique fatos críticos.
             </p>
          </div>
        </section>

        {/* Model Configuration */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-1 text-blue-300 font-semibold uppercase text-xs tracking-wider">
            <BrainCircuit size={14} /> Configuração do Modelo
          </div>
          
          {/* Thinking Mode Toggle */}
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50 flex items-center justify-between group hover:border-blue-500/30 transition-colors">
              <div className="flex flex-col cursor-pointer" onClick={onToggleThinking}>
                  <span className="text-sm text-slate-200 font-medium group-hover:text-blue-200 transition-colors">Modo Raciocínio</span>
                  <span className="text-[10px] text-slate-500">Thinking Mode (2.5 Flash)</span>
              </div>
              <button
                  onClick={onToggleThinking}
                  className={`w-11 h-6 rounded-full relative transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${isThinkingEnabled ? 'bg-blue-600' : 'bg-slate-600'}`}
                  aria-label="Toggle Thinking Mode"
              >
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${isThinkingEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
          </div>

          {/* Temperature Slider */}
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
            <div className="flex justify-between items-center mb-2">
               <div className="flex items-center gap-2">
                 <Thermometer size={14} className="text-slate-400"/>
                 <span className="text-sm text-slate-200 font-medium">Criatividade</span>
               </div>
               <span className="text-xs font-mono text-blue-300 bg-blue-500/10 px-1.5 rounded">{temperature.toFixed(1)}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={temperature} 
              onChange={(e) => onTemperatureChange(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1">
              <span>Preciso</span>
              <span>Criativo</span>
            </div>
          </div>
        </section>

        <hr className="border-slate-700" />

        {/* File Selection */}
        <section>
          <div className="flex items-center gap-2 mb-3 text-blue-300 font-semibold uppercase text-xs tracking-wider">
            <FileText size={14} /> Arquivos
          </div>
          
          {/* Uploader */}
          <div className="mb-4">
            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-600 border-dashed rounded-lg cursor-pointer bg-slate-800 hover:bg-slate-750 hover:border-blue-500 transition-all group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-6 h-6 mb-2 text-slate-400 group-hover:text-blue-400" />
                <p className="mb-1 text-xs text-slate-400">Clique para enviar PDF</p>
              </div>
              <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
            </label>
          </div>

          {/* Server Files List */}
          <div className="space-y-2">
            <p className="text-xs text-slate-400 mb-1">Disponíveis na pasta:</p>
            <select 
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-blue-500"
              onChange={(e) => onServerFileSelect(e.target.value)}
              value={selectedFile?.type === 'server' ? selectedFile.name : ''}
            >
              <option value="" disabled>Selecione um arquivo...</option>
              {serverFiles.map((file) => (
                <option key={file} value={file}>{file}</option>
              ))}
            </select>
          </div>

          {selectedFile && (
            <div className="mt-4 p-2 bg-green-900/20 border border-green-500/30 rounded flex items-center justify-between gap-2 group">
              <div className="flex items-center gap-2 overflow-hidden">
                <FileText size={14} className="text-green-400 shrink-0" />
                <div className="overflow-hidden">
                    <p className="text-xs text-green-400 font-medium truncate">{selectedFile.name}</p>
                    <p className="text-[10px] text-green-500/70 uppercase">{selectedFile.type}</p>
                </div>
              </div>
              <button 
                onClick={onRemoveFile}
                className="text-slate-500 hover:text-red-400 transition-colors p-1"
                title="Remover arquivo"
              >
                  <Trash2 size={14} />
              </button>
            </div>
          )}
        </section>
      </div>
      
      <div className="p-4 bg-slate-950 text-[10px] text-slate-600 text-center">
        v1.0.0 • Powered by Gemini
      </div>
    </aside>
  );
};
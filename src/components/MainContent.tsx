import React, { useRef, useEffect } from 'react';
import { PREDEFINED_QUESTIONS, ChatMessage, PdfFile, AppState } from '../types';
import { Send, Cpu, FileQuestion, MessageSquare, Loader2, RotateCcw, Menu } from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';

interface MainContentProps {
  selectedFile: PdfFile | null;
  appState: AppState;
  chatHistory: ChatMessage[];
  currentQuestion: string;
  setCurrentQuestion: (q: string) => void;
  onSendQuestion: () => void;
  onReset?: () => void;
  onOpenSidebar: () => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  selectedFile,
  appState,
  chatHistory,
  currentQuestion,
  setCurrentQuestion,
  onSendQuestion,
  onReset,
  onOpenSidebar
}) => {
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever chat history updates (including streaming chunks)
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, appState]);

  // Render chat history
  const renderChat = () => {
    if (chatHistory.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 opacity-60 px-4 text-center">
          <div className="bg-slate-100 p-6 rounded-full mb-4">
             <MessageSquare size={48} className="text-slate-300" />
          </div>
          <p className="font-medium text-slate-500">Nenhuma mensagem ainda.</p>
          <p className="text-sm">Selecione uma pergunta abaixo ou digite a sua para começar.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6 mb-8">
        {chatHistory.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] lg:max-w-[75%] rounded-2xl p-5 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-blue-600 uppercase flex items-center gap-1">
                    <Cpu size={12} /> Taleh AI
                  </span>
                  <span className="text-[10px] text-slate-400 ml-auto">
                    {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              )}
              
              <div className="text-sm">
                {msg.role === 'assistant' ? (
                   // If content is empty and we are processing, show a mini loader or just wait
                   msg.content === '' && appState === AppState.PROCESSING ? (
                     <div className="flex items-center gap-2 text-slate-400 italic">
                       <Loader2 size={14} className="animate-spin" /> Pensando...
                     </div>
                   ) : (
                     <MarkdownRenderer content={msg.content} />
                   )
                ) : (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
    );
  };

  // Input disabled only if processing initial request, but we want to disable during streaming too to prevent parallel requests for now
  const isInputDisabled = appState === AppState.PROCESSING;

  return (
    <main className="flex-1 flex flex-col h-screen bg-slate-50 overflow-hidden relative">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 p-4 shadow-sm z-10 flex justify-between items-center">
        <div className="flex items-center">
            {/* Mobile Menu Button */}
            <button 
                onClick={onOpenSidebar}
                className="md:hidden mr-4 text-slate-500 hover:text-blue-600 transition-colors"
                aria-label="Open Menu"
            >
                <Menu size={24} />
            </button>
            
            <div>
                <div className="flex items-center gap-2">
                    <span className="text-xl">🔬</span>
                    <h1 className="text-lg font-bold text-slate-800">Taleh <span className="text-slate-400 font-normal hidden sm:inline">| Assistente Científico</span></h1>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 sm:ml-8">Especialista em Química e Petróleo & Gás</p>
            </div>
        </div>
        
        <div className="flex items-center gap-3">
            <div className="hidden md:block">
                <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-1 rounded border border-blue-100">
                    MODEL: GEMINI 2.5 FLASH
                </span>
            </div>
            {chatHistory.length > 0 && (
                <button 
                  onClick={onReset}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                  title="Novo Chat"
                >
                    <RotateCcw size={18} />
                </button>
            )}
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
        {renderChat()}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-4 md:p-6 z-20">
        {/* Predefined Questions */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            <FileQuestion size={14} /> Perguntas Sugeridas
          </div>
          <div className="relative">
            <select 
                className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg p-2.5 pr-8 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:opacity-50 appearance-none"
                onChange={(e) => {
                    setCurrentQuestion(e.target.value);
                }}
                value=""
                disabled={isInputDisabled}
            >
                <option value="" disabled>Escolha uma pergunta para explorar o artigo...</option>
                {Object.entries(PREDEFINED_QUESTIONS).map(([category, questions]) => (
                <optgroup key={category} label={category}>
                    {questions.map((q, idx) => (
                    <option key={`${category}-${idx}`} value={q}>{q}</option>
                    ))}
                </optgroup>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        {/* Text Input */}
        <div className="flex gap-2">
          <textarea
            className="flex-1 bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500 focus:outline-none resize-none transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-inner"
            placeholder={!selectedFile ? "Perguntar (Conhecimento Geral)..." : "Digite sua pergunta sobre o artigo..."}
            rows={2}
            value={currentQuestion}
            onChange={(e) => setCurrentQuestion(e.target.value)}
            disabled={isInputDisabled}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                onSendQuestion();
              }
            }}
          />
          <button
            onClick={onSendQuestion}
            disabled={isInputDisabled || !currentQuestion.trim()}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-lg px-6 flex flex-col items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-blue-600 shadow-md"
          >
            <Send size={20} />
            <span className="text-[10px] font-bold mt-1 tracking-wide">ENVIAR</span>
          </button>
        </div>
      </div>
    </main>
  );
};
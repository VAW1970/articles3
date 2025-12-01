import React, { useState, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { PdfFile, AppState, ChatMessage } from './types';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION, PROMPT_SUFFIX, MOCK_FILE_CONTENTS } from './constants';

// Mock server files for demonstration
const MOCK_SERVER_FILES = Object.keys(MOCK_FILE_CONTENTS);

const App: React.FC = () => {
  // --- State ---
  const [selectedFile, setSelectedFile] = useState<PdfFile | null>(null);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [isThinkingEnabled, setIsThinkingEnabled] = useState<boolean>(true);
  const [temperature, setTemperature] = useState<number>(0.2);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  
  // --- Refs ---
  // We use a ref for the chat session so it persists across renders without triggering re-renders itself
  const chatSessionRef = useRef<Chat | null>(null);

  // --- Handlers ---
  
  const resetChat = () => {
    setChatHistory([]);
    chatSessionRef.current = null;
    setAppState(AppState.READY);
  };

  const handleToggleThinking = () => {
    setIsThinkingEnabled(prev => !prev);
    if (chatHistory.length > 0) {
        resetChat();
    }
  };

  const handleTemperatureChange = (temp: number) => {
      setTemperature(temp);
      // We reset chat to apply new model settings immediately
      if (chatHistory.length > 0) {
          resetChat();
      }
  };

  const handleFileUpload = (file: File) => {
    setSelectedFile({
      name: file.name,
      type: 'uploaded',
      content: file
    });
    resetChat();
    setIsSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const handleServerFileSelect = (fileName: string) => {
    setSelectedFile({
      name: fileName,
      type: 'server',
      path: `/pdfs/${fileName}` 
    });
    resetChat();
    setIsSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const handleRemoveFile = () => {
      setSelectedFile(null);
      resetChat();
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            // Remove data URL prefix (e.g., "data:application/pdf;base64,")
            const base64 = result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
  };

  const handleSendQuestion = async () => {
    if (!currentQuestion.trim()) return;

    // 1. Prepare UI state
    const questionToSend = currentQuestion;
    const userMsg: ChatMessage = { role: 'user', content: questionToSend };
    
    // Add User Message immediately
    setChatHistory(prev => [...prev, userMsg]);
    
    // Create a placeholder for the Assistant Message
    const assistantMsgPlaceholder: ChatMessage = { role: 'assistant', content: '' };
    setChatHistory(prev => [...prev, assistantMsgPlaceholder]);
    
    setCurrentQuestion(''); 
    setAppState(AppState.PROCESSING);

    try {
        // Access API Key exclusively from process.env.API_KEY as per guidelines.
        // The value is injected by vite.config.ts during build time.
        const apiKey = process.env.API_KEY;
        
        // Detailed debug for deployment issues
        if (!apiKey) {
            console.error("CRITICAL: API Key is missing in process.env.API_KEY");
            throw new Error("API Key not configured. Please check Vercel Environment Variables (add VITE_API_KEY).");
        }

        const ai = new GoogleGenAI({ apiKey: apiKey });
        let streamResult;

        // 2. Initialize Chat Session if it doesn't exist (First turn)
        if (!chatSessionRef.current) {
            
            // --- First Turn Logic (Includes PDF or Mock Context) ---
            
            // Build configuration dynamically
            const config: any = {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: temperature, // User defined temperature
            };

            // Conditionally add Thinking Config
            if (isThinkingEnabled) {
                config.thinkingConfig = { thinkingBudget: 1024 };
            }

            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: config
            });

            const parts: any[] = [];
            
            // Handle File attachment
            if (selectedFile?.type === 'uploaded' && selectedFile.content) {
                const base64Data = await fileToBase64(selectedFile.content);
                parts.push({
                    inlineData: {
                        mimeType: selectedFile.content.type,
                        data: base64Data
                    }
                });
            } else if (selectedFile?.type === 'server') {
                 // Inject Mock Content for Server Files
                 const mockContent = MOCK_FILE_CONTENTS[selectedFile.name];
                 if (mockContent) {
                     parts.push({
                         text: `[CONTEXTO DO ARQUIVO SELECIONADO: ${selectedFile.name}]\n${mockContent}\n[FIM DO CONTEXTO]`
                     });
                 }
            }

            // Attach question + Suffix
            parts.push({ text: `Pergunta: ${questionToSend}${PROMPT_SUFFIX}` });

            // Send first message with Stream
            streamResult = await chatSessionRef.current.sendMessageStream({
                message: parts
            });

        } else {
            // --- Subsequent Turns Logic (Text Only) ---
            streamResult = await chatSessionRef.current.sendMessageStream({
                message: questionToSend
            });
        }
        
        // 3. Process the Stream
        let fullText = "";
        
        for await (const chunk of streamResult) {
            const c = chunk as GenerateContentResponse;
            const textChunk = c.text;
            
            if (textChunk) {
                fullText += textChunk;
                
                // Update the LAST message in history (the placeholder)
                setChatHistory(prev => {
                    const newHistory = [...prev];
                    const lastIdx = newHistory.length - 1;
                    newHistory[lastIdx] = { ...newHistory[lastIdx], content: fullText };
                    return newHistory;
                });
            }
        }

    } catch (error) {
        console.error("Gemini API Error:", error);
        let errorMessage = "Desculpe, ocorreu um erro ao processar sua solicitação.";
        
        if (error instanceof Error && (error.message.includes("API Key") || error.message.includes("API_KEY"))) {
          errorMessage = "### 🔒 Erro de Configuração\n\nNão foi possível encontrar a Chave de API (API Key).\n\n**Solução:** Verifique se a variável de ambiente `VITE_API_KEY` está configurada corretamente no painel da Vercel e faça um Redeploy.";
        } else if (error instanceof Error) {
             errorMessage = `Erro técnico: ${error.message}`;
        }

        // Update the placeholder with the error
        setChatHistory(prev => {
            const newHistory = [...prev];
            const lastIdx = newHistory.length - 1;
            newHistory[lastIdx] = { role: 'assistant', content: errorMessage };
            return newHistory;
        });
        
    } finally {
        setAppState(AppState.IDLE);
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans relative overflow-hidden">
      <Sidebar 
        onFileUpload={handleFileUpload}
        selectedFile={selectedFile}
        serverFiles={MOCK_SERVER_FILES}
        onServerFileSelect={handleServerFileSelect}
        onRemoveFile={handleRemoveFile}
        isThinkingEnabled={isThinkingEnabled}
        onToggleThinking={handleToggleThinking}
        temperature={temperature}
        onTemperatureChange={handleTemperatureChange}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
      )}

      <MainContent 
        selectedFile={selectedFile}
        appState={appState}
        chatHistory={chatHistory}
        currentQuestion={currentQuestion}
        setCurrentQuestion={setCurrentQuestion}
        onSendQuestion={handleSendQuestion}
        onReset={resetChat}
        onOpenSidebar={() => setIsSidebarOpen(true)}
      />
    </div>
  );
};

export default App;
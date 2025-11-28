export interface PdfFile {
  name: string;
  path?: string; // Optional for uploaded files
  type: 'uploaded' | 'server';
  content?: File; // Only for uploaded files
}

export enum AppState {
  IDLE = 'IDLE',
  INDEXING = 'INDEXING',
  READY = 'READY',
  PROCESSING = 'PROCESSING',
  ERROR = 'ERROR'
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export const PREDEFINED_QUESTIONS = {
  "🧪 Perguntas gerais sobre o artigo": [
    "Quais são os principais objetivos deste artigo?",
    "Qual problema científico este trabalho busca resolver?",
    "Quais métodos experimentais ou computacionais foram utilizados?",
    "Quais são as conclusões principais e sua relevância para a área?",
  ],
  "⚗️ Aplicações químicas na exploração de petróleo": [
    "Como os princípios químicos foram aplicados à exploração de petróleo?",
    "Que tipos de reagentes, catalisadores ou surfactantes foram usados?",
    "Como a composição química dos reservatórios influencia os resultados?",
  ],
  "🧭 Aspectos analíticos e laboratoriais": [
    "Quais técnicas analíticas foram usadas para caracterizar amostras?",
    "Quais parâmetros físico-químicos foram medidos?",
  ],
  "🌍 Impactos ambientais e sustentabilidade": [
    "O artigo discute impactos ambientais relacionados ao uso de compostos químicos?",
    "Há propostas de alternativas 'verdes' ou menos tóxicas?",
  ]
};
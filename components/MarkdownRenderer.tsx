import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Simple parser logic to avoid heavy external dependencies for this demo
  // It handles: Headers (###), Bold (**), Bullet lists (-), Blockquotes (>), and Paragraphs
  
  const sections = content.split('\n');
  
  return (
    <div className="text-sm leading-relaxed text-slate-800 space-y-2">
      {sections.map((line, index) => {
        const trimmed = line.trim();
        
        // Headers (### Title)
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={index} className="text-lg font-bold text-slate-900 mt-4 mb-2">
              {trimmed.replace('### ', '')}
            </h3>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={index} className="text-xl font-bold text-slate-900 mt-5 mb-2 border-b border-slate-200 pb-1">
              {trimmed.replace('## ', '')}
            </h2>
          );
        }
        if (trimmed.startsWith('# ')) {
            return (
              <h1 key={index} className="text-2xl font-bold text-blue-700 mt-6 mb-3">
                {trimmed.replace('# ', '')}
              </h1>
            );
          }

        // Bullet Lists (- Item)
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const itemContent = trimmed.substring(2);
          return (
            <div key={index} className="flex items-start gap-2 ml-2">
              <span className="text-blue-500 mt-1.5 text-[6px] shrink-0">●</span>
              <span dangerouslySetInnerHTML={{ __html: parseBold(itemContent) }} />
            </div>
          );
        }
        
        // Numbered Lists (1. Item)
        if (/^\d+\.\s/.test(trimmed)) {
             const [num, ...rest] = trimmed.split(' ');
             const itemContent = rest.join(' ');
             return (
               <div key={index} className="flex items-start gap-2 ml-2">
                 <span className="font-semibold text-blue-600 text-xs mt-0.5">{num}</span>
                 <span dangerouslySetInnerHTML={{ __html: parseBold(itemContent) }} />
               </div>
             );
        }

        // Blockquotes (> Text) - Useful for citations
        if (trimmed.startsWith('> ')) {
            const itemContent = trimmed.substring(2);
            return (
                <div key={index} className="pl-4 border-l-4 border-blue-400 bg-blue-50 py-1 pr-2 my-2 rounded-r italic text-slate-600">
                    <span dangerouslySetInnerHTML={{ __html: parseBold(itemContent) }} />
                </div>
            );
        }

        // Empty lines
        if (!trimmed) {
          return <div key={index} className="h-1"></div>;
        }

        // Regular Paragraphs with Bold parsing
        return (
          <p key={index} dangerouslySetInnerHTML={{ __html: parseBold(line) }} />
        );
      })}
    </div>
  );
};

// Helper to convert **text** to <strong>text</strong>
const parseBold = (text: string) => {
  // Escape HTML first to prevent XSS (basic)
  let safeText = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Replace **bold** with <strong>bold</strong>
  // Note: This is a simple regex for demo purposes.
  return safeText.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
};
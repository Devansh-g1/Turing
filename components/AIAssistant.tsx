import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FileNode } from '../types';
import { chatWithAI, generateProblemPart } from '../services/geminiService';
import { Send, Sparkles, Loader2, Save } from 'lucide-react';

interface AIAssistantProps {
  currentFile: FileNode | null;
  allFiles: FileNode[];
  onAppendContent: (content: string) => void;
  onUpdateFile: (fileId: string, content: string) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ currentFile, allFiles, onAppendContent, onUpdateFile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello! I can help you design your problem. Ask me to generate a solution, write a story, or create edge cases.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for Gemini
    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    // Add context about the currently open file if available
    let contextPrompt = input;
    if (currentFile) {
        contextPrompt += `\n\n[Context: User is currently editing ${currentFile.name}].`;
    }

    const responseText = await chatWithAI(contextPrompt, history);
    
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleGenerateHere = async () => {
    if (!currentFile) return;
    setIsLoading(true);
    
    // Flatten file structure for context
    const getFileContext = (nodes: FileNode[]): string => {
        let ctx = "";
        for (const node of nodes) {
            if (node.type === 'FILE' && node.content) {
                ctx += `--- FILE: ${node.name} ---\n${node.content.substring(0, 500)}...\n\n`;
            } else if (node.children) {
                ctx += getFileContext(node.children);
            }
        }
        return ctx;
    };
    
    const context = getFileContext(allFiles);
    const prompt = `Generate content for the file: ${currentFile.name}. Based on the project context provided.`;
    
    const generated = await generateProblemPart(prompt, context);
    onUpdateFile(currentFile.id, generated);
    
    setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'model', 
        text: `I've generated content for ${currentFile.name} based on your project files.`, 
        timestamp: Date.now() 
    }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-ide-sidebar border-l border-ide-border">
      <div className="p-3 border-b border-ide-border bg-ide-activity flex justify-between items-center">
        <span className="font-semibold text-sm">Gemini Assistant</span>
        <div className="flex gap-2">
            {currentFile && (
                <button 
                    onClick={handleGenerateHere}
                    disabled={isLoading}
                    className="p-1 hover:bg-ide-bg rounded text-blue-400" 
                    title="Auto-fill current file"
                >
                    <Save size={14} />
                </button>
            )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-lg p-3 text-sm whitespace-pre-wrap ${
              msg.role === 'user' ? 'bg-ide-accent text-white' : 'bg-ide-activity text-ide-text border border-ide-border'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="bg-ide-activity p-3 rounded-lg border border-ide-border">
                    <Loader2 size={16} className="animate-spin text-ide-text" />
                </div>
            </div>
        )}
      </div>

      <div className="p-3 border-t border-ide-border">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 bg-ide-bg border border-ide-border rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-ide-accent"
            placeholder="Ask Gemini..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="bg-ide-accent hover:bg-blue-600 text-white p-2 rounded disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="mt-2 text-xs text-gray-500 flex justify-between">
            <span>Model: gemini-2.5-flash</span>
            {currentFile && (
                <button 
                    onClick={() => onAppendContent(`\n// TODO: Ask Gemini to fix this\n`)}
                    className="text-blue-400 hover:underline"
                >
                    Insert TODO
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
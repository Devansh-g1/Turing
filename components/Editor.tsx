import React, { useState, useEffect } from 'react';
import { FileNode } from '../types';

interface EditorProps {
  activeFile: FileNode | null;
  onUpdateContent: (id: string, newContent: string) => void;
}

const Editor: React.FC<EditorProps> = ({ activeFile, onUpdateContent }) => {
  const [content, setContent] = useState('');

  useEffect(() => {
    if (activeFile) {
      setContent(activeFile.content || '');
    }
  }, [activeFile]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    setContent(newVal);
    if (activeFile) {
      onUpdateContent(activeFile.id, newVal);
    }
  };

  if (!activeFile) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">ProblemForge</h1>
            <p>Select a file to start editing your problem.</p>
        </div>
      </div>
    );
  }

  const isMarkdown = activeFile.name.endsWith('.md');
  const isCode = activeFile.name.endsWith('.cpp') || activeFile.name.endsWith('.json') || activeFile.name.endsWith('.in') || activeFile.name.endsWith('.out');

  return (
    <div className="h-full flex flex-col bg-ide-editor">
      {/* Tab/Breadcrumb */}
      <div className="flex items-center px-4 py-2 bg-ide-activity border-b border-ide-border text-sm text-ide-text">
        <span className="font-mono">{activeFile.name}</span>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Area */}
        <textarea
          className={`flex-1 bg-ide-editor text-ide-text p-4 resize-none focus:outline-none ${
            isCode ? 'font-mono text-sm leading-relaxed' : 'font-sans text-base leading-relaxed'
          }`}
          value={content}
          onChange={handleChange}
          spellCheck={false}
          style={{
             fontFamily: isCode ? '"Fira Code", "Consolas", monospace' : 'inherit'
          }}
        />
        
        {/* Simple Markdown Preview (Split view for MD files) */}
        {isMarkdown && (
          <div className="w-1/2 border-l border-ide-border p-6 overflow-y-auto prose prose-invert max-w-none bg-[#1e1e1e]">
            <h3 className="text-xs uppercase text-gray-500 font-bold mb-4 border-b border-gray-700 pb-2">Preview</h3>
             {/* Note: In a real app we'd use react-markdown here. For this demo, we'll do simple replacement or plain display */}
             <div className="whitespace-pre-wrap text-sm text-gray-300">
                {content}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;
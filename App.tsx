import React, { useState, useCallback } from 'react';
import { INITIAL_PROJECT_STRUCTURE } from './constants';
import { FileNode, FileType } from './types';
import FileTree from './components/FileTree';
import Editor from './components/Editor';
import AIAssistant from './components/AIAssistant';
import { Layout, Menu, Search, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [files, setFiles] = useState<FileNode[]>(INITIAL_PROJECT_STRUCTURE);
  const [activeFileId, setActiveFileId] = useState<string | null>('file-problem');
  const [showRightPanel, setShowRightPanel] = useState(true);

  // Helper to find a node by ID (recursive)
  const findNode = useCallback((nodes: FileNode[], id: string): FileNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return null;
  }, []);

  const activeFile = activeFileId ? findNode(files, activeFileId) : null;

  const handleFileClick = (node: FileNode) => {
    if (node.type === FileType.FILE) {
      setActiveFileId(node.id);
    }
  };

  const handleToggleFolder = (nodeId: string) => {
    const toggleNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, isOpen: !node.isOpen };
        }
        if (node.children) {
          return { ...node, children: toggleNode(node.children) };
        }
        return node;
      });
    };
    setFiles(toggleNode(files));
  };

  const handleUpdateContent = (id: string, newContent: string) => {
    const updateNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((node) => {
        if (node.id === id) {
          return { ...node, content: newContent };
        }
        if (node.children) {
          return { ...node, children: updateNode(node.children) };
        }
        return node;
      });
    };
    setFiles(updateNode(files));
  };

  const handleAppendContent = (additionalContent: string) => {
    if (activeFileId && activeFile) {
        handleUpdateContent(activeFileId, (activeFile.content || '') + additionalContent);
    }
  };

  return (
    <div className="flex h-screen bg-ide-bg text-ide-text font-sans">
      {/* Activity Bar (Leftmost narrow strip) */}
      <div className="w-12 flex flex-col items-center py-4 bg-ide-activity border-r border-ide-border gap-4">
        <Menu className="text-gray-400 hover:text-white cursor-pointer" size={24} />
        <Search className="text-gray-400 hover:text-white cursor-pointer" size={24} />
        <div className="flex-1" />
        <Settings className="text-gray-400 hover:text-white cursor-pointer" size={24} />
      </div>

      {/* Sidebar (Explorer) */}
      <div className="w-64 bg-ide-sidebar border-r border-ide-border flex flex-col">
        <div className="px-4 py-3 uppercase text-xs font-bold tracking-wider text-gray-500">
          Explorer
        </div>
        <div className="flex-1 overflow-y-auto">
          <FileTree
            nodes={files}
            activeFileId={activeFileId}
            onFileClick={handleFileClick}
            onToggleFolder={handleToggleFolder}
          />
        </div>
      </div>

      {/* Main Content (Editor) */}
      <div className="flex-1 flex flex-col min-w-0">
        <Editor activeFile={activeFile} onUpdateContent={handleUpdateContent} />
      </div>

      {/* Right Panel (AI Assistant) */}
      {showRightPanel && (
        <div className="w-80 border-l border-ide-border bg-ide-sidebar">
           <AIAssistant 
             currentFile={activeFile} 
             allFiles={files} 
             onAppendContent={handleAppendContent} 
             onUpdateFile={handleUpdateContent}
            />
        </div>
      )}
      
      {/* Toggle Right Panel Button (floating or absolute, but here integrated in layout slightly) */}
      <button 
        className="absolute top-2 right-4 text-gray-500 hover:text-white bg-ide-activity p-1 rounded z-10"
        onClick={() => setShowRightPanel(!showRightPanel)}
        title="Toggle AI Panel"
      >
        <Layout size={16} />
      </button>
    </div>
  );
};

export default App;
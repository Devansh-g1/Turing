import React from 'react';
import { FileNode, FileType } from '../types';
import { Folder, FolderOpen, FileCode, FileJson, FileText, ChevronRight, ChevronDown } from 'lucide-react';

interface FileTreeProps {
  nodes: FileNode[];
  activeFileId: string | null;
  onFileClick: (node: FileNode) => void;
  onToggleFolder: (nodeId: string) => void;
  depth?: number;
}

const FileTree: React.FC<FileTreeProps> = ({ nodes, activeFileId, onFileClick, onToggleFolder, depth = 0 }) => {
  
  const getIcon = (node: FileNode) => {
    if (node.type === FileType.FOLDER) {
      return node.isOpen ? <FolderOpen size={16} className="text-ide-text" /> : <Folder size={16} className="text-ide-text" />;
    }
    if (node.name.endsWith('.cpp')) return <FileCode size={16} className="text-blue-400" />;
    if (node.name.endsWith('.json')) return <FileJson size={16} className="text-yellow-400" />;
    if (node.name.endsWith('.md')) return <FileText size={16} className="text-purple-400" />;
    return <FileText size={16} className="text-gray-400" />;
  };

  return (
    <ul className="select-none">
      {nodes.map((node) => (
        <li key={node.id}>
          <div
            className={`flex items-center gap-1.5 py-1 px-2 cursor-pointer transition-colors ${
              activeFileId === node.id ? 'bg-ide-activity text-white' : 'hover:bg-ide-activity text-ide-text'
            }`}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
            onClick={() => node.type === FileType.FOLDER ? onToggleFolder(node.id) : onFileClick(node)}
          >
            {node.type === FileType.FOLDER && (
              <span className="text-gray-500">
                {node.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </span>
            )}
            {node.type === FileType.FILE && <span className="w-[14px]"></span>} {/* Spacer for alignment */}
            {getIcon(node)}
            <span className="text-sm truncate">{node.name}</span>
          </div>
          {node.type === FileType.FOLDER && node.isOpen && node.children && (
            <FileTree
              nodes={node.children}
              activeFileId={activeFileId}
              onFileClick={onFileClick}
              onToggleFolder={onToggleFolder}
              depth={depth + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
};

export default FileTree;
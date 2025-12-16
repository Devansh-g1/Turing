export enum FileType {
  FILE = 'FILE',
  FOLDER = 'FOLDER'
}

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  content?: string;
  children?: FileNode[];
  isOpen?: boolean; // For folders
  parentId?: string | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

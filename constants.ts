import { FileNode, FileType } from './types';

export const INITIAL_PROJECT_STRUCTURE: FileNode[] = [
  {
    id: 'root',
    name: 'problem-project',
    type: FileType.FOLDER,
    isOpen: true,
    parentId: null,
    children: [
      {
        id: 'folder-qwen',
        name: 'qwen',
        type: FileType.FOLDER,
        isOpen: true,
        parentId: 'root',
        children: [
          {
            id: 'qwen-conv',
            name: 'conversations.md',
            type: FileType.FILE,
            parentId: 'folder-qwen',
            content: '# Qwen Model Runs\n\nLink 1: ...\nLink 2: ...'
          },
          {
            id: 'qwen-sol1',
            name: 'solution_01.cpp',
            type: FileType.FILE,
            parentId: 'folder-qwen',
            content: '// Qwen attempt 1 (should fail)\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Incorrect logic here\n    return 0;\n}'
          },
          {
            id: 'qwen-sol2',
            name: 'solution_02.cpp',
            type: FileType.FILE,
            parentId: 'folder-qwen',
            content: '// Qwen attempt 2 (should fail)\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Different incorrect logic\n    return 0;\n}'
          },
          {
            id: 'qwen-sol3',
            name: 'solution_03.cpp',
            type: FileType.FILE,
            parentId: 'folder-qwen',
            content: '// Qwen attempt 3 (should fail)\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Third incorrect logic\n    return 0;\n}'
          }
        ]
      },
      {
        id: 'folder-tests',
        name: 'test_cases',
        type: FileType.FOLDER,
        isOpen: false,
        parentId: 'root',
        children: [
          {
            id: 'test-1-in',
            name: '1.in',
            type: FileType.FILE,
            parentId: 'folder-tests',
            content: '5\n1 2 3 4 5'
          },
          {
            id: 'test-1-out',
            name: '1.out',
            type: FileType.FILE,
            parentId: 'folder-tests',
            content: '15'
          }
        ]
      },
      {
        id: 'file-idea',
        name: 'idea.md',
        type: FileType.FILE,
        parentId: 'root',
        content: '# Problem Idea Development\n\n## Initial Concept\n...\n\n## Refinement\n...\n\n## Final Rationale\n...'
      },
      {
        id: 'file-problem',
        name: 'problem.md',
        type: FileType.FILE,
        parentId: 'root',
        content: '# Problem Name\n\nTime Limit: 2s\nMemory Limit: 256MB\n\n## Statement\n...\n\n## Input\n...\n\n## Output\n...'
      },
      {
        id: 'file-sol-md',
        name: 'solution.md',
        type: FileType.FILE,
        parentId: 'root',
        content: '# Solution Explanation\n\nTo solve this efficiently, we use...'
      },
      {
        id: 'file-sol-cpp',
        name: 'solution.cpp',
        type: FileType.FILE,
        parentId: 'root',
        content: '// Optimal accepted solution\n#include <bits/stdc++.h>\nusing namespace std;\n\nvoid solve() {\n    \n}\n\nint main() {\n    ios::sync_with_stdio(0); cin.tie(0);\n    int t; cin >> t;\n    while(t--) solve();\n    return 0;\n}'
      },
      {
        id: 'file-req',
        name: 'requirements.json',
        type: FileType.FILE,
        parentId: 'root',
        content: '{\n  "time": 2,\n  "space": 256\n}'
      },
      {
        id: 'file-readme',
        name: 'README.md',
        type: FileType.FILE,
        parentId: 'root',
        content: '# Notes\n\nAdditional notes for the problem setter...'
      },
      {
        id: 'file-bf',
        name: 'solution_bf.cpp',
        type: FileType.FILE,
        parentId: 'root',
        content: '// Brute force solution for testing\n'
      },
      {
        id: 'file-gen',
        name: 'generator.cpp',
        type: FileType.FILE,
        parentId: 'root',
        content: '// Test case generator\n#include "testlib.h"\n\nint main(int argc, char* argv[]) {\n    registerGen(argc, argv, 1);\n    // ...\n}'
      }
    ]
  }
];

export const MOCK_USER = "Setter";
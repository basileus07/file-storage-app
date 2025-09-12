'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { FileMetadata } from '@/lib/database';

interface FileState {
  files: FileMetadata[];
  loading: boolean;
  error: string | null;
  uploading: boolean;
}

type FileAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_FILES'; payload: FileMetadata[] }
  | { type: 'ADD_FILE'; payload: FileMetadata }
  | { type: 'REMOVE_FILE'; payload: string }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_UPLOADING'; payload: boolean };

const initialState: FileState = {
  files: [],
  loading: false,
  error: null,
  uploading: false,
};

function fileReducer(state: FileState, action: FileAction): FileState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_FILES':
      return { ...state, files: action.payload, loading: false, error: null };
    case 'ADD_FILE':
      return { ...state, files: [action.payload, ...state.files], uploading: false };
    case 'REMOVE_FILE':
      return { ...state, files: state.files.filter(file => file.id !== action.payload) };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false, uploading: false };
    case 'SET_UPLOADING':
      return { ...state, uploading: action.payload };
    default:
      return state;
  }
}

interface FileContextType {
  state: FileState;
  fetchFiles: () => Promise<void>;
  uploadFile: (file: File) => Promise<void>;
  deleteFile: (fileId: string) => Promise<void>;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(fileReducer, initialState);

  const fetchFiles = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await fetch('/api/files');
      const data = await response.json();
      
      if (data.success) {
        dispatch({ type: 'SET_FILES', payload: data.files });
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.error });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch files' });
    }
  };

  const uploadFile = async (file: File) => {
    try {
      dispatch({ type: 'SET_UPLOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/files', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Fetch updated file list
        await fetchFiles();
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.error });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to upload file' });
    }
  };

  const deleteFile = async (fileId: string) => {
    try {
      const response = await fetch(`/api/files/${fileId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        dispatch({ type: 'REMOVE_FILE', payload: fileId });
      } else {
        dispatch({ type: 'SET_ERROR', payload: data.error });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete file' });
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const value: FileContextType = {
    state,
    fetchFiles,
    uploadFile,
    deleteFile,
  };

  return (
    <FileContext.Provider value={value}>
      {children}
    </FileContext.Provider>
  );
}

export function useFiles() {
  const context = useContext(FileContext);
  if (context === undefined) {
    throw new Error('useFiles must be used within a FileProvider');
  }
  return context;
}



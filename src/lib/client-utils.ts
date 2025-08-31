import { randomUUID } from 'crypto';

export const ALLOWED_FILE_TYPES = [
  'text/plain',
  'image/jpeg',
  'image/png',
  'image/gif',
  'application/json',
  'text/csv',
  'application/pdf'
];

export const ALLOWED_EXTENSIONS = [
  '.txt', '.jpg', '.jpeg', '.png', '.gif', '.json', '.csv', '.pdf'
];

export const MAX_FILE_SIZE = 1024 * 1024; // 1MB

export interface FileValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateFile(file: File): FileValidationResult {
  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: `File size exceeds maximum limit of ${MAX_FILE_SIZE / 1024 / 1024}MB`
    };
  }

  // Check file type
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: 'File type not supported. Allowed types: txt, jpg, png, gif, json, csv, pdf'
    };
  }

  // Check file extension
  const extension = getFileExtension(file.name).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return {
      isValid: false,
      error: 'File extension not supported'
    };
  }

  return { isValid: true };
}

export function generateUniqueFilename(originalName: string): string {
  const extension = getFileExtension(originalName);
  const baseName = getBaseName(originalName, extension);
  const timestamp = Date.now();
  const uuid = randomUUID().slice(0, 8);
  return `${baseName}_${timestamp}_${uuid}${extension}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getFileIcon(mimeType: string): string {
  if (mimeType.startsWith('image/')) {
    return '🖼️';
  } else if (mimeType === 'text/plain') {
    return '📄';
  } else if (mimeType === 'application/json') {
    return '📋';
  } else if (mimeType === 'text/csv') {
    return '📊';
  } else if (mimeType === 'application/pdf') {
    return '📕';
  } else {
    return '📁';
  }
}

export function isTextFile(mimeType: string): boolean {
  return mimeType.startsWith('text/') || mimeType === 'application/json';
}

export function isImageFile(mimeType: string): boolean {
  return mimeType.startsWith('image/');
}

// Helper functions to replace path module functionality
function getFileExtension(filename: string): string {
  const lastDotIndex = filename.lastIndexOf('.');
  return lastDotIndex !== -1 ? filename.slice(lastDotIndex) : '';
}

function getBaseName(filename: string, extension: string): string {
  if (extension && filename.endsWith(extension)) {
    return filename.slice(0, filename.length - extension.length);
  }
  return filename;
}


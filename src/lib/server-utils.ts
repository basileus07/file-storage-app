import path from 'path';
import fs from 'fs';

export function deleteFileFromDisk(filePath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

export function getFileExtension(filename: string): string {
  return path.extname(filename);
}

export function getBaseName(filename: string, extension?: string): string {
  return path.basename(filename, extension);
}


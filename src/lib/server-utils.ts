// Server-side utility functions (Node.js only)

import { randomUUID } from 'crypto';
import path from 'path';
import fs from 'fs';

export function generateUniqueFilename(originalName: string): string {
  const extension = path.extname(originalName);
  const baseName = path.basename(originalName, extension);
  const timestamp = Date.now();
  const uuid = randomUUID().slice(0, 8);
  return `${baseName}_${timestamp}_${uuid}${extension}`;
}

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
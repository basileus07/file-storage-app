import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';
import fs from 'fs';

export interface FileMetadata {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadDate: string;
  filePath: string;
}

class DatabaseManager {
  private db: Database | null = null;
  private readonly dbPath = path.join(process.cwd(), 'files.db');
  private readonly uploadsDir = path.join(process.cwd(), 'uploads');

  async initialize(): Promise<void> {
    // Ensure uploads directory exists
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }

    // Open database connection
    this.db = await open({
      filename: this.dbPath,
      driver: sqlite3.Database
    });

    // Create files table if it doesn't exist
    await this.db.exec(`
      CREATE TABLE IF NOT EXISTS files (
        id TEXT PRIMARY KEY,
        filename TEXT NOT NULL,
        originalName TEXT NOT NULL,
        mimeType TEXT NOT NULL,
        size INTEGER NOT NULL,
        uploadDate TEXT NOT NULL,
        filePath TEXT NOT NULL
      )
    `);
  }

  async getAllFiles(): Promise<FileMetadata[]> {
    if (!this.db) throw new Error('Database not initialized');
    
    const files = await this.db.all('SELECT * FROM files ORDER BY uploadDate DESC');
    return files as FileMetadata[];
  }

  async getFileById(id: string): Promise<FileMetadata | null> {
    if (!this.db) throw new Error('Database not initialized');
    
    const file = await this.db.get('SELECT * FROM files WHERE id = ?', id);
    return file as FileMetadata || null;
  }

  async saveFile(metadata: Omit<FileMetadata, 'uploadDate'>): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');
    
    const uploadDate = new Date().toISOString();
    await this.db.run(
      'INSERT INTO files (id, filename, originalName, mimeType, size, uploadDate, filePath) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [metadata.id, metadata.filename, metadata.originalName, metadata.mimeType, metadata.size, uploadDate, metadata.filePath]
    );
  }

  async deleteFile(id: string): Promise<boolean> {
    if (!this.db) throw new Error('Database not initialized');
    
    const result = await this.db.run('DELETE FROM files WHERE id = ?', id);
    return (result.changes ?? 0) > 0;
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
    }
  }
}

// Singleton instance
const dbManager = new DatabaseManager();

export default dbManager;

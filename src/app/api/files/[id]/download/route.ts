import { NextRequest, NextResponse } from 'next/server';
import dbManager from '@/lib/database';
import { readFile } from 'fs/promises';

// Initialize database on first request
let isInitialized = false;

async function ensureInitialized() {
  if (!isInitialized) {
    await dbManager.initialize();
    isInitialized = true;
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await ensureInitialized();
    
    const { id: fileId } = await params;
    const file = await dbManager.getFileById(fileId);
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'File not found' },
        { status: 404 }
      );
    }

    // Read file from disk
    const fileBuffer = await readFile(file.filePath);

    // Create response with file
    const response = new NextResponse(fileBuffer);
    
    // Set headers for file download
    response.headers.set('Content-Type', file.mimeType);
    response.headers.set('Content-Disposition', `attachment; filename="${file.originalName}"`);
    response.headers.set('Content-Length', file.size.toString());

    return response;
  } catch (error) {
    console.error('Error downloading file:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to download file' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import dbManager from '@/lib/database';
import { readFile } from 'fs/promises';
import { deleteFileFromDisk } from '@/lib/server-utils';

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

    // Check if file exists on disk
    try {
      await readFile(file.filePath);
    } catch (error) {
      return NextResponse.json(
        { success: false, error: 'File not found on disk' },
        { status: 404 }
      );
    }

    // Return file metadata
    return NextResponse.json({
      success: true,
      file
    });
  } catch (error) {
    console.error('Error fetching file:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch file' },
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    // Delete file from disk
    try {
      await deleteFileFromDisk(file.filePath);
    } catch (error) {
      console.error('Error deleting file from disk:', error);
      // Continue with database deletion even if disk deletion fails
    }

    // Delete from database
    const deleted = await dbManager.deleteFile(fileId);
    
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete file from database' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting file:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete file' },
      { status: 500 }
    );
  }
}

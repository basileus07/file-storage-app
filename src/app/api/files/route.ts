import { NextRequest, NextResponse } from 'next/server';
import dbManager from '@/lib/database';
import { validateFile } from '@/lib/client-utils';
import { generateUniqueFilename } from '@/lib/server-utils';
import { writeFile } from 'fs/promises';
import path from 'path';

// Initialize database on first request
let isInitialized = false;

async function ensureInitialized() {
  if (!isInitialized) {
    await dbManager.initialize();
    isInitialized = true;
  }
}

export async function GET() {
  try {
    await ensureInitialized();
    const files = await dbManager.getAllFiles();
    
    return NextResponse.json({ 
      success: true, 
      files  
    });
  } catch (error) {
    console.error('Error fetching files:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch files' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureInitialized();
    
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file
    const validation = validateFile(file);
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      );
    }

    // Generate unique filename and save to disk
    const uniqueFilename = generateUniqueFilename(file.name);
    const uploadsDir = path.join(process.cwd(), 'uploads');
    const filePath = path.join(uploadsDir, uniqueFilename);
    
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Save metadata to database
    const fileId = generateUniqueFilename(file.name).split('.')[0];
    await dbManager.saveFile({
      id: fileId,
      filename: uniqueFilename,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      filePath: filePath
    });

    return NextResponse.json({
      success: true,
      message: 'File uploaded successfully',
      fileId
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}

'use client';

import React, { useState, useEffect } from 'react';
import { formatFileSize, formatDate, isTextFile, isImageFile } from '@/lib/client-utils';
import Link from 'next/link';

interface FileViewerProps {
  fileId: string;
}

interface FileData {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadDate: string;
  filePath: string;
}

export default function FileViewer({ fileId }: FileViewerProps) {
  const [file, setFile] = useState<FileData | null>(null);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFile = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch file metadata
        const response = await fetch(`/api/files/${fileId}`);
        const data = await response.json();

        if (!data.success) {
          setError(data.error || 'Failed to fetch file');
          return;
        }

        setFile(data.file);

        // If it's a text file, fetch the content
        if (isTextFile(data.file.mimeType)) {
          try {
            const contentResponse = await fetch(`/api/files/${fileId}/download`);
            if (contentResponse.ok) {
              const textContent = await contentResponse.text();
              setContent(textContent);
            }
          } catch (error) {
            console.error('Error fetching file content:', error);
            setContent('Error loading file content');
          }
        }
      } catch (err) {
        setError('Failed to load file');
      } finally {
        setLoading(false);
      }
    };

    fetchFile();
  }, [fileId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2 text-gray-600">Loading file...</span>
      </div>
    );
  }

  if (error || !file) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Error</h3>
        <p className="text-gray-500 mb-4">{error || 'File not found'}</p>
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Back to Files
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* File Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-4xl">📃</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{file.originalName}</h1>
              <p className="text-sm text-gray-500">
                {formatFileSize(file.size)} • {formatDate(file.uploadDate)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Link
              href="/"
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Files
            </Link>
            <a
              href={`/api/files/${file.id}/download`}
              download={file.originalName}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Download
            </a>
          </div>
        </div>
      </div>

      {/* File Content */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {isTextFile(file.mimeType) ? (
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">File Content</h3>
            {content ? (
              <pre className="bg-gray-50 rounded-md p-4 overflow-x-auto text-sm text-gray-800 whitespace-pre-wrap max-h-96">
                {content}
              </pre>
            ) : (
              <div className="bg-gray-50 rounded-md p-4 text-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mx-auto mb-2"></div>
                <p className="text-gray-600">Loading content...</p>
              </div>
            )}
          </div>
        ) : isImageFile(file.mimeType) ? (
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Image Preview</h3>
            <div className="flex justify-center">
              <img
                src={`/api/files/${file.id}/download`}
                alt={file.originalName}
                className="max-w-full max-h-96 object-contain rounded-lg shadow-sm"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden text-center">
                <div className="text-6xl mb-4">🖼️</div>
                <p className="text-gray-500">Image preview not available</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">File Preview Not Available</h3>
            <p className="text-gray-500 mb-4">
              This file type cannot be previewed. Click the download button to save it to your device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

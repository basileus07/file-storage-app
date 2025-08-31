'use client';

import React from 'react';
import { useFiles } from '@/contexts/FileContext';
import { formatFileSize, formatDate, getFileIcon } from '@/lib/client-utils';
import Link from 'next/link';

export default function FileList() {
  const { state } = useFiles();

  if (state.loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2 text-gray-600">Loading files...</span>
      </div>
    );
  }

  if (state.files.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📁</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No files yet</h3>
        <p className="text-gray-500">Upload your first file to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Your Files</h2>
        <span className="text-sm text-gray-500">
          {state.files.length} file{state.files.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {state.files.map((file) => (
            <div
              key={file.id}
              className="flex items-center p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-shrink-0 mr-4">
                <span className="text-2xl">{getFileIcon(file.mimeType)}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <Link
                  href={`/files/${file.id}`}
                  className="block hover:text-blue-600 transition-colors"
                >
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {file.originalName}
                  </p>
                </Link>
                <p className="text-xs text-gray-500">
                  {formatFileSize(file.size)} • {formatDate(file.uploadDate)}
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <a
                  href={`/api/files/${file.id}/download`}
                  download={file.originalName}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { AlertCircle, CheckCircle, FileText, Upload, X } from 'lucide-react';
import type React from 'react';
import { useCallback, useState } from 'react';
import { Badge } from './custom/badge';
import { Button } from './ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Progress } from './ui/progress';

export interface UploadedFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
  url?: string;
  error?: string;
}

interface DocumentUploadProps {
  title?: string;
  description?: string;
  acceptedTypes?: string[];
  maxFileSize?: number; // in MB
  maxFiles?: number;
  required?: boolean;
  files?: UploadedFile[];
  onFilesChange?: (files: UploadedFile[]) => void;
  onUpload?: (files: File[]) => Promise<void>;
  className?: string;
}

export function DocumentUpload({
  title = 'Upload Documents',
  description = 'Drag and drop files here or click to browse',
  acceptedTypes = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'],
  maxFileSize = 10,
  maxFiles = 5,
  required = false,
  files = [],
  onFilesChange,
  onUpload,
  className = '',
}: DocumentUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadFiles, setUploadFiles] = useState<UploadedFile[]>(files);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const validateFile = useCallback(
    (file: File): string | null => {
      // Check file size
      if (file.size > maxFileSize * 1024 * 1024) {
        return `File size must be less than ${maxFileSize}MB`;
      }

      // Check file type
      const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`;
      if (!acceptedTypes.includes(fileExtension)) {
        return `File type not supported. Accepted types: ${acceptedTypes.join(', ')}`;
      }

      return null;
    },
    [maxFileSize, acceptedTypes],
  );

  const processFiles = useCallback(
    async (fileList: FileList) => {
      const newFiles: UploadedFile[] = [];

      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        if (!file) continue;
        const validation = validateFile(file);

        if (validation) {
          newFiles.push({
            id: `${Date.now()}-${i}`,
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            status: 'error',
            progress: 0,
            error: validation,
          });
        } else {
          newFiles.push({
            id: `${Date.now()}-${i}`,
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            status: 'uploading',
            progress: 0,
          });
        }
      }

      // Check max files limit
      if (uploadFiles.length + newFiles.length > maxFiles) {
        alert(`Maximum ${maxFiles} files allowed`);
        return;
      }

      const updatedFiles = [...uploadFiles, ...newFiles];
      setUploadFiles(updatedFiles);
      onFilesChange?.(updatedFiles);

      // Simulate upload for files without errors
      const validFiles = newFiles.filter((f) => f.status === 'uploading');
      if (validFiles.length > 0 && onUpload) {
        try {
          await onUpload(validFiles.map((f) => f.file));

          // Update status to completed
          const completedFiles = updatedFiles.map((f) => {
            if (validFiles.find((vf) => vf.id === f.id)) {
              return { ...f, status: 'completed' as const, progress: 100 };
            }
            return f;
          });

          setUploadFiles(completedFiles);
          onFilesChange?.(completedFiles);
        } catch (error) {
          // Update status to error
          const errorFiles = updatedFiles.map((f) => {
            if (validFiles.find((vf) => vf.id === f.id)) {
              return {
                ...f,
                status: 'error' as const,
                progress: 0,
                error: 'Upload failed. Please try again.',
              };
            }
            return f;
          });

          setUploadFiles(errorFiles);
          onFilesChange?.(errorFiles);
        }
      } else {
        // Simulate progress for demo purposes
        validFiles.forEach((file, index) => {
          let progress = 0;
          const interval = setInterval(
            () => {
              progress += 10;
              if (progress >= 100) {
                clearInterval(interval);
                setUploadFiles((prev) =>
                  prev.map((f) =>
                    f.id === file.id
                      ? { ...f, status: 'completed', progress: 100 }
                      : f,
                  ),
                );
              } else {
                setUploadFiles((prev) =>
                  prev.map((f) => (f.id === file.id ? { ...f, progress } : f)),
                );
              }
            },
            200 + index * 100,
          );
        });
      }
    },
    [uploadFiles, maxFiles, onFilesChange, onUpload, validateFile],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        processFiles(files);
      }
    },
    [processFiles],
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        processFiles(files);
      }
      // Clear the input so the same file can be selected again
      e.target.value = '';
    },
    [processFiles],
  );

  const removeFile = (fileId: string) => {
    const updatedFiles = uploadFiles.filter((f) => f.id !== fileId);
    setUploadFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${Number.parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <FileText className="w-4 h-4 text-blue-500" />;
    }
  };

  const getStatusBadge = (status: UploadedFile['status']) => {
    switch (status) {
      case 'completed':
        return (
          <Badge
            variant="secondary"
            className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
          >
            Completed
          </Badge>
        );
      case 'error':
        return (
          <Badge
            variant="secondary"
            className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
          >
            Error
          </Badge>
        );
      case 'uploading':
        return (
          <Badge
            variant="secondary"
            className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
          >
            Uploading
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          {title}
          {required && <span className="text-red-500">*</span>}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Upload Area */}
        <button
          type="button"
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer bg-transparent w-full ${
            isDragOver
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Drop files here or click to browse
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Accepted formats: {acceptedTypes.join(', ')} • Max size:{' '}
            {maxFileSize}MB • Max files: {maxFiles}
          </p>
          <Button variant="outline" type="button">
            Select Files
          </Button>
          <input
            id="file-input"
            type="file"
            multiple
            accept={acceptedTypes.join(',')}
            onChange={handleFileInput}
            className="hidden"
          />
        </button>

        {/* File List */}
        {uploadFiles.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900 dark:text-white">
              Uploaded Files ({uploadFiles.length}/{maxFiles})
            </h4>
            {uploadFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50"
              >
                {getStatusIcon(file.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {file.name}
                    </p>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(file.status)}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(file.id)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {formatFileSize(file.size)}
                    </p>
                    {file.status === 'uploading' && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {file.progress}%
                      </span>
                    )}
                  </div>
                  {file.status === 'uploading' && (
                    <Progress value={file.progress} className="mt-2 h-1" />
                  )}
                  {file.error && (
                    <p className="text-xs text-red-500 mt-1">{file.error}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

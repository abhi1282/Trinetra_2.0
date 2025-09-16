import React, { useState, useEffect } from 'react';
import { X, FileText, Image, Video, Music, File, Download, AlertTriangle } from 'lucide-react';
import { generatePreviewContent, downloadFile } from '../utils/fileDownloader';
import { useTranslation } from '../utils/translations';
import type { RecoverableFile } from '../types/recovery';

interface Props {
  file: RecoverableFile;
  onClose: () => void;
}

export const FilePreview: React.FC<Props> = ({ file, onClose }) => {
  const t = useTranslation();
  const [previewContent, setPreviewContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPreview = async () => {
      setIsLoading(true);
      try {
        const content = await generatePreviewContent(file);
        setPreviewContent(content);
      } catch (error) {
        console.error('Failed to load preview:', error);
        setPreviewContent('Preview failed to load');
      } finally {
        setIsLoading(false);
      }
    };

    loadPreview();
  }, [file]);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="text-blue-400" size={48} />;
      case 'video':
        return <Video className="text-purple-400" size={48} />;
      case 'audio':
        return <Music className="text-green-400" size={48} />;
      case 'document':
        return <FileText className="text-yellow-400" size={48} />;
      default:
        return <File className="text-gray-400" size={48} />;
    }
  };

  const getPreviewContent = () => {
    if (isLoading) {
      return (
        <div className="bg-gray-700 rounded-lg p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-300">Loading preview...</p>
          </div>
        </div>
      );
    }

    switch (file.type) {
      case 'image':
        return (
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="text-center mb-4">
              <Image className="text-blue-400 mx-auto mb-2" size={48} />
              <p className="text-gray-300 font-medium">Image Preview</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 flex items-center justify-center min-h-[200px]">
              {previewContent ? (
                <img 
                  src={previewContent} 
                  alt="Recovered image preview" 
                  className="max-w-full max-h-[300px] object-contain rounded"
                />
              ) : (
                <div className="text-center text-gray-400">
                  <Image size={64} className="mx-auto mb-2 opacity-50" />
                  <p>Image preview not available</p>
                </div>
              )}
            </div>
          </div>
        );
      case 'document':
        return (
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="text-center mb-4">
              <FileText className="text-yellow-400 mx-auto mb-2" size={48} />
              <p className="text-gray-300 font-medium">Document Preview</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 max-h-[300px] overflow-y-auto">
              <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
                {previewContent || 'Document content not available'}
              </pre>
            </div>
          </div>
        );
      case 'video':
        return (
          <div className="bg-gray-700 rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <Video className="text-purple-400 mx-auto mb-4" size={64} />
              <p className="text-gray-300">Video File Recovered</p>
              <p className="text-sm text-gray-400 mt-2">
                Video preview requires download to view content
              </p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <p className="text-xs text-gray-400">
                  Format: MP4 • Duration: Unknown • Resolution: Unknown
                </p>
              </div>
            </div>
          </div>
        );
      case 'audio':
        return (
          <div className="bg-gray-700 rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <Music className="text-green-400 mx-auto mb-4" size={64} />
              <p className="text-gray-300">Audio File Recovered</p>
              <p className="text-sm text-gray-400 mt-2">
                Audio preview requires download to play
              </p>
              <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                <p className="text-xs text-gray-400">
                  Format: WAV • Duration: 1s • Sample Rate: 44.1kHz
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-gray-700 rounded-lg p-8 flex items-center justify-center">
            <div className="text-center">
              <File className="text-gray-400 mx-auto mb-4" size={64} />
              <p className="text-gray-300">Binary File</p>
              <p className="text-sm text-gray-400 mt-2">
                Preview not available for this file type
              </p>
            </div>
          </div>
        );
    }
  };

  const handleDownload = async () => {
    const success = await downloadFile(file);
    if (success) {
      onClose();
    } else {
      alert('Failed to download file. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 border border-cyan-500/30 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            {getFileIcon(file.type)}
            <div>
              <h3 className="text-white font-medium">{file.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="capitalize">{file.type}</span>
                <span>•</span>
                <span>{(file.size / 1024).toFixed(2)} KB</span>
                <span>•</span>
                <span className={`capitalize flex items-center gap-1 ${
                  file.status === 'recoverable' ? 'text-green-400' :
                  file.status === 'corrupted' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {file.status === 'corrupted' && <AlertTriangle size={14} />}
                  {file.status}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Download size={16} />
              {t('download')}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {getPreviewContent()}
        </div>
        
        <div className="p-4 border-t border-gray-700 bg-gray-900/50">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Path:</span>
              <span className="text-white ml-2 font-mono">{file.path}</span>
            </div>
            <div>
              <span className="text-gray-400">Recovery Method:</span>
              <span className="text-cyan-400 ml-2">Quantum Signature Analysis</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
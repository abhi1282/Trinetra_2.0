import React from 'react';
import { FileIcon, Eye } from 'lucide-react';
import { DownloadButton } from '../DownloadButton';
import { useTranslation } from '../../utils/translations';
import type { RecoverableFile } from '../../types/recovery';

interface Props {
  files: RecoverableFile[];
  onRecover: (file: RecoverableFile) => void;
  onPreview: (file: RecoverableFile) => void;
}

export const AvailableFiles: React.FC<Props> = ({ files, onRecover, onPreview }) => {
  const t = useTranslation();
  const availableFiles = files.filter(file => file.status === 'recoverable');

  if (availableFiles.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white">{t('availableFiles')}</h3>
      {availableFiles.map((file) => (
        <div
          key={file.id}
          className="bg-gray-800 border border-green-500/30 rounded-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <FileIcon className="text-green-400" size={24} />
            <div>
              <h4 className="text-white font-medium">{file.name}</h4>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>{file.type}</span>
                <span>·</span>
                <span>{(file.size / 1024).toFixed(2)} KB</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPreview(file)}
              className="p-2 text-cyan-400 hover:bg-cyan-500/20 rounded-lg transition-colors flex items-center gap-2"
              title={`${t('preview')} ${file.name}`}
            >
              <Eye size={20} />
              <span className="text-sm">{t('preview')}</span>
            </button>
            <DownloadButton
              file={file}
              onSuccess={() => onRecover(file)}
              onError={() => alert('Failed to download file. Please try again.')}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
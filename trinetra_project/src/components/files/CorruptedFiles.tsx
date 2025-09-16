import React from 'react';
import { FileIcon, AlertTriangle } from 'lucide-react';
import { useTranslation } from '../../utils/translations';
import type { RecoverableFile } from '../../types/recovery';

interface Props {
  files: RecoverableFile[];
}

export const CorruptedFiles: React.FC<Props> = ({ files }) => {
  const t = useTranslation();
  const corruptedFiles = files.filter(file => file.status === 'corrupted');

  if (corruptedFiles.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-white">{t('corruptedFiles')}</h3>
      {corruptedFiles.map((file) => (
        <div
          key={file.id}
          className="bg-gray-800 border border-yellow-500/30 rounded-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <FileIcon className="text-yellow-400" size={24} />
            <div>
              <h4 className="text-white font-medium">{file.name}</h4>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>{file.type}</span>
                <span>·</span>
                <span>{(file.size / 1024).toFixed(2)} KB</span>
                <span className="flex items-center gap-1 text-yellow-400">
                  <AlertTriangle size={14} />
                  {t('corrupted')}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
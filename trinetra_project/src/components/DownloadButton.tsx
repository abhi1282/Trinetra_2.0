import React from 'react';
import { Download } from 'lucide-react';
import { downloadFile } from '../utils/fileDownloader';
import { useTranslation } from '../utils/translations';
import type { RecoverableFile } from '../types/recovery';

interface Props {
  file: RecoverableFile;
  onSuccess?: () => void;
  onError?: () => void;
}

export const DownloadButton: React.FC<Props> = ({ file, onSuccess, onError }) => {
  const t = useTranslation();

  const handleDownload = async () => {
    const success = await downloadFile(file);
    if (success) {
      onSuccess?.();
    } else {
      onError?.();
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="p-2 text-cyan-400 hover:bg-cyan-500/20 rounded-lg transition-colors flex items-center gap-2"
      title={`Download ${file.name}`}
    >
      <Download size={20} />
      <span className="text-sm">{t('download')}</span>
    </button>
  );
};
import React, { useCallback } from 'react';
import { Upload, HelpCircle } from 'lucide-react';
import { useRecoveryStore } from '../store/useRecoveryStore';
import { analyzeDiskImage } from '../utils/fileAnalyzer';
import { supportedImageFormats } from '../config/fileTypes';
import { useTranslation } from '../utils/translations';

export const FileUploader: React.FC = () => {
  const t = useTranslation();
  const { addDiskImage, setRecoverableFiles } = useRecoveryStore();

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    const extension = file?.name.split('.').pop()?.toLowerCase();
    
    if (!file || !extension || !supportedImageFormats[extension as keyof typeof supportedImageFormats]) {
      alert('Unsupported file format. Please use a supported disk image format.');
      return;
    }
    
    const image = {
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      status: 'analyzing' as const,
      progress: 0,
    };
    
    addDiskImage(image);
    
    try {
      const recoveredFiles = await analyzeDiskImage(file);
      setRecoverableFiles(recoveredFiles);
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze the disk image. Please try again.');
    }
  }, [addDiskImage, setRecoverableFiles]);

  return (
    <div className="space-y-8">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="cyber-card relative group rounded-lg p-12 text-center transition-all"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-cyan-500/5 rounded-lg" />
        <Upload className="mx-auto mb-6 text-cyan-500 w-20 h-20 transition-transform group-hover:scale-110" />
        <h3 className="text-2xl font-cyber text-white mb-4 tracking-wider">
          {t('dropDiskImage')}
        </h3>
        <p className="text-cyan-400/70 font-cyber tracking-wide">
          {t('supportedFormats')}
        </p>
      </div>
      
      <div className="cyber-card rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <HelpCircle size={20} className="text-cyan-400" />
          <h4 className="text-lg font-cyber text-white tracking-wide">{t('supportedFormatsTitle')}</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {Object.entries(supportedImageFormats).map(([ext, info]) => (
            <div key={ext} className="cyber-card p-4 rounded-lg">
              <span className="text-cyan-400 font-cyber block mb-1">.{ext}</span>
              <p className="text-gray-400 text-sm">{info.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { AvailableFiles } from './files/AvailableFiles';
import { CorruptedFiles } from './files/CorruptedFiles';
import { DeletedFiles } from './files/DeletedFiles';
import { FilePreview } from './FilePreview';
import type { RecoverableFile } from '../types/recovery';

interface Props {
  files: RecoverableFile[];
  onRecover: (file: RecoverableFile) => void;
}

export const RecoverableFileList: React.FC<Props> = ({ files, onRecover }) => {
  const [previewFile, setPreviewFile] = useState<RecoverableFile | null>(null);

  return (
    <>
      <div className="space-y-8">
        <AvailableFiles 
          files={files} 
          onRecover={onRecover} 
          onPreview={setPreviewFile}
        />
        <CorruptedFiles files={files} />
        <DeletedFiles files={files} />
      </div>
      
      {previewFile && (
        <FilePreview
          file={previewFile}
          onClose={() => setPreviewFile(null)}
        />
      )}
    </>
  );
};
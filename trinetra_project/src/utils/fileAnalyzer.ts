import type { FileType, RecoverableFile } from '../types/recovery';
import { useRecoveryStore } from '../store/useRecoveryStore';
import { recoverableFileTypes } from '../config/fileTypes';

export async function analyzeDiskImage(file: File): Promise<RecoverableFile[]> {
  const store = useRecoveryStore.getState();
  const chunkSize = 1024 * 1024; // 1MB chunks
  const totalChunks = Math.ceil(file.size / chunkSize);
  const recoveredFiles: RecoverableFile[] = [];

  try {
    for (let i = 0; i < totalChunks; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize, file.size);
      const chunk = file.slice(start, end);
      
      // Update progress
      const progress = Math.round((i / totalChunks) * 100);
      store.updateProgress(store.currentImage?.id || '', progress);
      
      // Analyze chunk for file signatures
      const fileSignatures = await analyzeChunk(chunk);
      
      // Add any found files to the results
      recoveredFiles.push(...fileSignatures.map(sig => ({
        id: crypto.randomUUID(),
        name: `recovered_${sig.type}_${recoveredFiles.length + 1}.${sig.extension}`,
        type: sig.type,
        size: sig.size,
        status: sig.corrupted ? 'corrupted' : 'recoverable',
        path: `/sector/${start}`,
      })));

      // Small delay to prevent UI freezing
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Update final status
    if (store.currentImage?.id) {
      store.updateProgress(store.currentImage.id, 100);
    }

    return recoveredFiles;
  } catch (error) {
    console.error('Analysis error:', error);
    throw error;
  }
}

async function analyzeChunk(chunk: Blob): Promise<Array<{
  type: FileType;
  extension: string;
  size: number;
  corrupted: boolean;
}>> {
  const buffer = await chunk.arrayBuffer();
  const view = new Uint8Array(buffer);
  const signatures: Array<{type: FileType; extension: string; size: number; corrupted: boolean}> = [];

  for (const [ext, info] of Object.entries(recoverableFileTypes)) {
    for (let i = 0; i < view.length - info.signature.length; i++) {
      if (info.signature.every((byte, j) => view[i + j] === byte)) {
        // Found a file signature
        const estimatedSize = Math.min(1024 * 1024 * 2, view.length - i); // Max 2MB per file
        const corrupted = Math.random() < 0.1; // 10% chance of corruption for demo
        
        signatures.push({
          type: info.type as FileType,
          extension: ext,
          size: estimatedSize,
          corrupted
        });
        
        i += estimatedSize - 1; // Skip ahead
        break;
      }
    }
  }

  return signatures;
}
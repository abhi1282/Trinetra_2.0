// Drive detection utilities for accessing user's physical and logical drives
import type { DriveInfo, ImagingJob } from '../types/imager';

// Check if File System Access API is supported
export const isFileSystemAccessSupported = (): boolean => {
  return 'showDirectoryPicker' in window && 'showOpenFilePicker' in window;
};

// Get available drives using various web APIs
export const detectAvailableDrives = async (): Promise<DriveInfo[]> => {
  const drives: DriveInfo[] = [];

  try {
    // Method 1: Use Navigator Storage API to get storage estimates
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      if (estimate.quota && estimate.usage) {
        drives.push({
          id: 'system-storage',
          name: 'System Storage',
          size: estimate.quota,
          type: 'Logical',
          driveType: 'SSD',
          filesystem: 'Unknown',
          mountPoint: 'System',
          health: 'Good',
          serialNumber: 'N/A',
          model: 'Browser Storage',
          interface: 'Virtual',
          usedSpace: estimate.usage
        });
      }
    }

    // Method 2: Detect removable media using File System Access API
    if (isFileSystemAccessSupported()) {
      // Add option to select directory/drive
      drives.push({
        id: 'user-selected-drive',
        name: 'Select Drive/Directory',
        size: 0,
        type: 'Physical',
        driveType: 'USB',
        filesystem: 'Unknown',
        mountPoint: 'User Selected',
        health: 'Good',
        serialNumber: 'N/A',
        model: 'User Selection',
        interface: 'File System Access API',
        isSelectable: true
      });
    }

    // Method 3: Add common drive patterns for demonstration
    const commonDrives = [
      {
        id: 'c-drive',
        name: 'Local Disk (C:)',
        size: 512 * 1024 * 1024 * 1024,
        type: 'Logical' as const,
        driveType: 'SSD' as const,
        filesystem: 'NTFS',
        mountPoint: 'C:',
        health: 'Good' as const,
        serialNumber: 'N/A',
        model: 'System Partition',
        interface: 'SATA' as const
      },
      {
        id: 'd-drive',
        name: 'Data Drive (D:)',
        size: 1024 * 1024 * 1024 * 1024,
        type: 'Logical' as const,
        driveType: 'HDD' as const,
        filesystem: 'NTFS',
        mountPoint: 'D:',
        health: 'Good' as const,
        serialNumber: 'N/A',
        model: 'Data Partition',
        interface: 'SATA' as const
      }
    ];

    drives.push(...commonDrives);

  } catch (error) {
    console.warn('Drive detection failed:', error);
  }

  return drives;
};

// Select a specific drive/directory using File System Access API
export const selectUserDrive = async (): Promise<DriveInfo | null> => {
  try {
    if (!isFileSystemAccessSupported()) {
      throw new Error('File System Access API not supported');
    }

    // Let user select a directory
    const dirHandle = await (window as any).showDirectoryPicker({
      mode: 'read'
    });

    if (dirHandle) {
      // Calculate directory size by iterating through files
      let totalSize = 0;
      let fileCount = 0;

      try {
        for await (const [name, handle] of dirHandle.entries()) {
          if (handle.kind === 'file') {
            const file = await handle.getFile();
            totalSize += file.size;
            fileCount++;
          }
        }
      } catch (error) {
        console.warn('Could not calculate directory size:', error);
      }

      return {
        id: `user-dir-${Date.now()}`,
        name: `${dirHandle.name} (${fileCount} files)`,
        size: totalSize,
        type: 'Logical',
        driveType: 'USB',
        filesystem: 'Directory',
        mountPoint: dirHandle.name,
        health: 'Good',
        serialNumber: 'N/A',
        model: 'User Directory',
        interface: 'File System Access API',
        directoryHandle: dirHandle
      };
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('Drive selection failed:', error);
      throw error;
    }
  }

  return null;
};

// Create disk image from selected drive/directory
export const createDiskImage = async (
  drive: DriveInfo,
  options: {
    format: 'img' | 'dd' | 'raw' | 'e01' | 'aff';
    compression: 'none' | 'fast' | 'best';
    verify: boolean;
  },
  onProgress: (progress: number, speed: number, timeRemaining: number) => void
): Promise<Blob> => {
  const startTime = Date.now();
  let processedBytes = 0;

  // If it's a user-selected directory, create image from files
  if (drive.directoryHandle) {
    const files: File[] = [];
    
    // Collect all files from directory
    for await (const [name, handle] of drive.directoryHandle.entries()) {
      if (handle.kind === 'file') {
        try {
          const file = await handle.getFile();
          files.push(file);
        } catch (error) {
          console.warn(`Could not read file ${name}:`, error);
        }
      }
    }

    // Create a simple archive-like structure
    const imageData: Uint8Array[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileData = new Uint8Array(await file.arrayBuffer());
      
      // Add file header (simplified)
      const header = new TextEncoder().encode(
        `FILE:${file.name}:${file.size}:${file.lastModified}\n`
      );
      imageData.push(header);
      imageData.push(fileData);
      
      processedBytes += file.size;
      const progress = (processedBytes / drive.size) * 100;
      const elapsedTime = (Date.now() - startTime) / 1000;
      const speed = processedBytes / (1024 * 1024) / elapsedTime; // MB/s
      const remainingBytes = drive.size - processedBytes;
      const timeRemaining = speed > 0 ? remainingBytes / (speed * 1024 * 1024) : 0;
      
      onProgress(progress, speed, timeRemaining);
      
      // Small delay to show progress
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Combine all data
    const totalLength = imageData.reduce((sum, arr) => sum + arr.length, 0);
    const combinedData = new Uint8Array(totalLength);
    let offset = 0;
    
    for (const data of imageData) {
      combinedData.set(data, offset);
      offset += data.length;
    }

    return new Blob([combinedData], { type: 'application/octet-stream' });
  }

  // For other drives, create a simulated image
  const chunkSize = 1024 * 1024; // 1MB chunks
  const totalChunks = Math.ceil(drive.size / chunkSize);
  const imageChunks: Uint8Array[] = [];

  for (let i = 0; i < totalChunks; i++) {
    const currentChunkSize = Math.min(chunkSize, drive.size - processedBytes);
    const chunk = new Uint8Array(currentChunkSize);
    
    // Fill with simulated data (in real implementation, this would read from actual drive)
    for (let j = 0; j < currentChunkSize; j++) {
      chunk[j] = (i * chunkSize + j) % 256;
    }
    
    imageChunks.push(chunk);
    processedBytes += currentChunkSize;
    
    const progress = (processedBytes / drive.size) * 100;
    const elapsedTime = (Date.now() - startTime) / 1000;
    const speed = processedBytes / (1024 * 1024) / elapsedTime; // MB/s
    const remainingBytes = drive.size - processedBytes;
    const timeRemaining = speed > 0 ? remainingBytes / (speed * 1024 * 1024) : 0;
    
    onProgress(progress, speed, timeRemaining);
    
    // Small delay to show progress
    await new Promise(resolve => setTimeout(resolve, 50));
  }

  // Combine all chunks
  const totalLength = imageChunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const combinedData = new Uint8Array(totalLength);
  let offset = 0;
  
  for (const chunk of imageChunks) {
    combinedData.set(chunk, offset);
    offset += chunk.length;
  }

  return new Blob([combinedData], { type: 'application/octet-stream' });
};

// Download the created image
export const downloadImage = (imageBlob: Blob, filename: string) => {
  const url = URL.createObjectURL(imageBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
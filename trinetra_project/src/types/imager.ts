export interface DriveInfo {
  id: string;
  name: string;
  size: number;
  type: 'Physical' | 'Logical';
  driveType: 'HDD' | 'SSD' | 'USB' | 'SD' | 'NVMe';
  filesystem?: string;
  mountPoint?: string;
  health: 'Good' | 'Warning' | 'Critical';
  serialNumber: string;
  model: string;
  interface: 'SATA' | 'NVMe' | 'USB 3.0' | 'USB 2.0' | 'SD' | 'Virtual' | 'File System Access API';
  usedSpace?: number;
  isSelectable?: boolean;
  directoryHandle?: any; // FileSystemDirectoryHandle
}

export interface ImagingJob {
  id: string;
  drive: DriveInfo;
  outputPath: string;
  outputFormat: 'img' | 'dd' | 'raw' | 'e01' | 'aff';
  progress: number;
  status: 'idle' | 'running' | 'paused' | 'completed' | 'error';
  speed: number; // MB/s
  timeRemaining: number; // seconds
  startTime: Date;
  bytesProcessed: number;
  compressionLevel: 'none' | 'fast' | 'best';
  verifyImage: boolean;
  errorCount: number;
  imageBlob?: Blob;
}
import React, { useState, useEffect } from 'react';
import { HardDrive, Download, Play, Pause, AlertTriangle, CheckCircle, Info, Cpu, Database, Usb, FolderOpen, RefreshCw } from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { useAppStore } from '../store/useAppStore';
import { detectAvailableDrives, selectUserDrive, createDiskImage, downloadImage, isFileSystemAccessSupported } from '../utils/driveDetector';
import type { DriveInfo, ImagingJob } from '../types/imager';

export const DiskImager: React.FC = () => {
  const t = useTranslation();
  const { theme } = useAppStore();
  const [availableDrives, setAvailableDrives] = useState<DriveInfo[]>([]);
  const [selectedDrive, setSelectedDrive] = useState<DriveInfo | null>(null);
  const [outputFormat, setOutputFormat] = useState<'img' | 'dd' | 'raw' | 'e01' | 'aff'>('img');
  const [compressionLevel, setCompressionLevel] = useState<'none' | 'fast' | 'best'>('fast');
  const [verifyImage, setVerifyImage] = useState(true);
  const [currentJob, setCurrentJob] = useState<ImagingJob | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [sectorSize, setSectorSize] = useState(512);
  const [skipBadSectors, setSkipBadSectors] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAvailableDrives();
  }, []);

  const loadAvailableDrives = async () => {
    setIsLoading(true);
    try {
      const drives = await detectAvailableDrives();
      setAvailableDrives(drives);
    } catch (error) {
      console.error('Failed to detect drives:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectUserDrive = async () => {
    try {
      const drive = await selectUserDrive();
      if (drive) {
        setAvailableDrives(prev => [...prev.filter(d => !d.isSelectable), drive]);
        setSelectedDrive(drive);
      }
    } catch (error) {
      alert('Failed to select drive. Please ensure your browser supports the File System Access API.');
    }
  };

  const formatBytes = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDriveIcon = (drive: DriveInfo) => {
    if (drive.isSelectable) {
      return <FolderOpen className="text-blue-400" size={24} />;
    }
    
    if (drive.type === 'Physical') {
      switch (drive.driveType) {
        case 'USB':
          return <Usb className="text-blue-400" size={24} />;
        case 'NVMe':
        case 'SSD':
          return <Cpu className="text-green-400" size={24} />;
        default:
          return <HardDrive className="text-cyan-400" size={24} />;
      }
    } else {
      return <Database className="text-purple-400" size={24} />;
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'Good':
        return 'text-green-400';
      case 'Warning':
        return 'text-yellow-400';
      case 'Critical':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const startImaging = async () => {
    if (!selectedDrive) return;

    const job: ImagingJob = {
      id: crypto.randomUUID(),
      drive: selectedDrive,
      outputPath: `${selectedDrive.name.replace(/[^a-zA-Z0-9]/g, '_')}.${outputFormat}`,
      outputFormat,
      progress: 0,
      status: 'running',
      speed: 0,
      timeRemaining: 0,
      startTime: new Date(),
      bytesProcessed: 0,
      compressionLevel,
      verifyImage,
      errorCount: 0
    };

    setCurrentJob(job);

    try {
      const imageBlob = await createDiskImage(
        selectedDrive,
        {
          format: outputFormat,
          compression: compressionLevel,
          verify: verifyImage
        },
        (progress, speed, timeRemaining) => {
          setCurrentJob(prev => prev ? {
            ...prev,
            progress,
            speed,
            timeRemaining,
            bytesProcessed: (progress / 100) * selectedDrive.size
          } : null);
        }
      );

      setCurrentJob(prev => prev ? {
        ...prev,
        progress: 100,
        status: 'completed',
        imageBlob,
        bytesProcessed: selectedDrive.size,
        timeRemaining: 0
      } : null);

    } catch (error) {
      console.error('Imaging failed:', error);
      setCurrentJob(prev => prev ? {
        ...prev,
        status: 'error',
        errorCount: prev.errorCount + 1
      } : null);
    }
  };

  const pauseImaging = () => {
    setCurrentJob(prev => prev ? { ...prev, status: 'paused' } : null);
  };

  const resumeImaging = () => {
    setCurrentJob(prev => prev ? { ...prev, status: 'running' } : null);
    startImaging();
  };

  const stopImaging = () => {
    setCurrentJob(null);
  };

  const handleDownloadImage = () => {
    if (currentJob?.imageBlob) {
      downloadImage(currentJob.imageBlob, currentJob.outputPath);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className={`text-3xl font-cyber mb-2 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>DISK IMAGER</h1>
          <p className={`font-cyber tracking-wider text-sm mb-4 ${
            theme === 'dark' ? 'text-cyan-400/70' : 'text-blue-600/80'
          }`}>PHYSICAL & LOGICAL DRIVE IMAGING</p>
          <p className={`max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Create forensic images of physical drives and logical partitions for data recovery, 
            forensic analysis, and backup purposes.
          </p>
          
          {!isFileSystemAccessSupported() && (
            <div className={`mt-4 p-4 rounded-lg border ${
              theme === 'dark' 
                ? 'bg-yellow-900/20 border-yellow-500/30 text-yellow-400'
                : 'bg-yellow-50 border-yellow-200 text-yellow-700'
            }`}>
              <AlertTriangle className="inline mr-2" size={16} />
              Your browser doesn't support the File System Access API. Drive selection will be limited.
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Drive Selection */}
          <div className={`cyber-card p-6 rounded-lg ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-cyber ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>SELECT DRIVE</h2>
              <button
                onClick={loadAvailableDrives}
                disabled={isLoading}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'dark'
                    ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full"></div>
                <span className={`ml-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Detecting drives...
                </span>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {availableDrives.map((drive) => (
                  <div
                    key={drive.id}
                    onClick={() => {
                      if (drive.isSelectable) {
                        handleSelectUserDrive();
                      } else {
                        setSelectedDrive(drive);
                      }
                    }}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedDrive?.id === drive.id
                        ? theme === 'dark'
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-blue-500 bg-blue-50'
                        : theme === 'dark'
                          ? 'border-gray-600 hover:border-cyan-500/50 hover:bg-gray-700/50'
                          : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {getDriveIcon(drive)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className={`font-medium ${
                            theme === 'dark' ? 'text-white' : 'text-gray-900'
                          }`}>{drive.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded ${
                            drive.type === 'Physical'
                              ? theme === 'dark'
                                ? 'bg-blue-500/20 text-blue-400'
                                : 'bg-blue-100 text-blue-700'
                              : theme === 'dark'
                                ? 'bg-purple-500/20 text-purple-400'
                                : 'bg-purple-100 text-purple-700'
                          }`}>
                            {drive.type}
                          </span>
                        </div>
                        <div className={`text-sm space-y-1 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {drive.size > 0 && (
                            <div className="flex justify-between">
                              <span>Size:</span>
                              <span>{formatBytes(drive.size)}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span>Type:</span>
                            <span>{drive.driveType} ({drive.interface})</span>
                          </div>
                          {drive.filesystem && (
                            <div className="flex justify-between">
                              <span>Filesystem:</span>
                              <span>{drive.filesystem}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span>Health:</span>
                            <span className={getHealthColor(drive.health)}>
                              {drive.health}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Model:</span>
                            <span className="truncate ml-2">{drive.model}</span>
                          </div>
                          {drive.isSelectable && (
                            <div className={`text-xs mt-2 p-2 rounded ${
                              theme === 'dark' ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                            }`}>
                              Click to select a directory from your device
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Imaging Options */}
          <div className={`cyber-card p-6 rounded-lg ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
          }`}>
            <h2 className={`text-xl font-cyber mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>IMAGING OPTIONS</h2>

            <div className="space-y-4">
              {/* Output Format */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Output Format
                </label>
                <select
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value as any)}
                  className={`w-full p-2 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="img">IMG - Raw Image</option>
                  <option value="dd">DD - Unix DD Format</option>
                  <option value="raw">RAW - Raw Binary</option>
                  <option value="e01">E01 - Expert Witness</option>
                  <option value="aff">AFF - Advanced Forensic Format</option>
                </select>
              </div>

              {/* Compression */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Compression Level
                </label>
                <select
                  value={compressionLevel}
                  onChange={(e) => setCompressionLevel(e.target.value as any)}
                  className={`w-full p-2 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="none">None (Fastest)</option>
                  <option value="fast">Fast Compression</option>
                  <option value="best">Best Compression</option>
                </select>
              </div>

              {/* Options */}
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={verifyImage}
                    onChange={(e) => setVerifyImage(e.target.checked)}
                    className="rounded"
                  />
                  <span className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Verify image after creation
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={skipBadSectors}
                    onChange={(e) => setSkipBadSectors(e.target.checked)}
                    className="rounded"
                  />
                  <span className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Skip bad sectors
                  </span>
                </label>
              </div>

              {/* Advanced Options */}
              <div>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className={`text-sm flex items-center gap-2 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  }`}
                >
                  <Info size={16} />
                  Advanced Options
                </button>
                {showAdvanced && (
                  <div className={`mt-3 space-y-3 p-3 border rounded-lg ${
                    theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
                  }`}>
                    <div>
                      <label className={`block text-sm font-medium mb-1 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        Sector Size (bytes)
                      </label>
                      <input
                        type="number"
                        value={sectorSize}
                        onChange={(e) => setSectorSize(parseInt(e.target.value))}
                        className={`w-full p-2 rounded border ${
                          theme === 'dark'
                            ? 'bg-gray-700 border-gray-600 text-white'
                            : 'bg-white border-gray-300 text-gray-900'
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Start Button */}
              <button
                onClick={startImaging}
                disabled={!selectedDrive || (currentJob && currentJob.status === 'running')}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                  !selectedDrive || (currentJob && currentJob.status === 'running')
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : theme === 'dark'
                      ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                <Play size={20} />
                START IMAGING
              </button>
            </div>
          </div>
        </div>

        {/* Imaging Progress */}
        {currentJob && (
          <div className={`cyber-card p-6 rounded-lg mt-8 ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-cyber ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>IMAGING PROGRESS</h2>
              <div className="flex items-center gap-2">
                {currentJob.status === 'running' && (
                  <button
                    onClick={pauseImaging}
                    className={`p-2 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                        : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                    }`}
                  >
                    <Pause size={20} />
                  </button>
                )}
                {currentJob.status === 'paused' && (
                  <button
                    onClick={resumeImaging}
                    className={`p-2 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    <Play size={20} />
                  </button>
                )}
                <button
                  onClick={stopImaging}
                  className={`p-2 rounded-lg ${
                    theme === 'dark'
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  ■
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {currentJob.drive.name}
                  </span>
                  <span className={theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'}>
                    {currentJob.progress.toFixed(1)}%
                  </span>
                </div>
                <div className={`w-full h-3 rounded-full ${
                  theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
                }`}>
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      currentJob.status === 'completed'
                        ? 'bg-green-500'
                        : currentJob.status === 'error'
                          ? 'bg-red-500'
                          : theme === 'dark'
                            ? 'bg-cyan-500'
                            : 'bg-blue-500'
                    }`}
                    style={{ width: `${currentJob.progress}%` }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-100'
                }`}>
                  <div className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>Speed</div>
                  <div className={`text-lg font-mono ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {currentJob.speed.toFixed(1)} MB/s
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-100'
                }`}>
                  <div className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>Time Remaining</div>
                  <div className={`text-lg font-mono ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatTime(currentJob.timeRemaining)}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-100'
                }`}>
                  <div className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>Processed</div>
                  <div className={`text-lg font-mono ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {formatBytes(currentJob.bytesProcessed)}
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${
                  theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-100'
                }`}>
                  <div className={`text-xs ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>Errors</div>
                  <div className={`text-lg font-mono ${
                    currentJob.errorCount > 0 ? 'text-red-400' : 
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {currentJob.errorCount}
                  </div>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center gap-2">
                {currentJob.status === 'completed' && (
                  <>
                    <CheckCircle className="text-green-400" size={20} />
                    <span className="text-green-400">Imaging completed successfully</span>
                    <button
                      onClick={handleDownloadImage}
                      className={`ml-auto px-4 py-2 rounded-lg flex items-center gap-2 ${
                        theme === 'dark'
                          ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      }`}
                    >
                      <Download size={16} />
                      Download Image
                    </button>
                  </>
                )}
                {currentJob.status === 'error' && (
                  <>
                    <AlertTriangle className="text-red-400" size={20} />
                    <span className="text-red-400">Imaging failed</span>
                  </>
                )}
                {currentJob.status === 'running' && (
                  <span className={theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'}>
                    Imaging in progress...
                  </span>
                )}
                {currentJob.status === 'paused' && (
                  <span className="text-yellow-400">Imaging paused</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
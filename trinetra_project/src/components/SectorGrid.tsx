import React, { useState } from 'react';
import { Scan, HardDrive, AlertTriangle } from 'lucide-react';
import type { DiskImage } from '../types/recovery';

interface Props {
  image: DiskImage;
  onSectorSelect: (sectors: number[]) => void;
}

export const SectorGrid: React.FC<Props> = ({ image, onSectorSelect }) => {
  const [selectedSectors, setSelectedSectors] = useState<number[]>([]);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);
  const sectorSize = 512 * 1024; // 512KB per sector
  const totalSectors = Math.ceil(image.size / sectorSize);

  const handleSectorClick = (sectorIndex: number) => {
    setSelectedSectors(prev => {
      const newSelection = prev.includes(sectorIndex)
        ? prev.filter(s => s !== sectorIndex)
        : [...prev, sectorIndex];
      
      onSectorSelect(newSelection);
      return newSelection;
    });
  };

  const getSectorInfo = (index: number) => {
    const startByte = index * sectorSize;
    const endByte = Math.min((index + 1) * sectorSize, image.size);
    const isCorrupted = Math.random() < 0.1; // Simulated corruption check

    return {
      startByte,
      endByte,
      isCorrupted,
      sizeKB: ((endByte - startByte) / 1024).toFixed(2)
    };
  };

  return (
    <div className="bg-gray-800/80 border border-cyan-500/30 rounded-lg p-4 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Scan className="text-cyan-400" size={20} />
          <h3 className="text-lg font-medium text-white">Disk Sectors</h3>
          <span className="text-sm text-cyan-400">
            {selectedSectors.length} selected
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <HardDrive size={16} className="text-cyan-400" />
          <span>Sector Size: 512KB</span>
        </div>
      </div>

      {hoveredSector !== null && (
        <div className="mb-4 p-3 bg-gray-900/50 border border-cyan-500/20 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <div className="space-y-1">
              <p className="text-cyan-400">Sector #{hoveredSector + 1}</p>
              <p className="text-gray-400">
                Size: {getSectorInfo(hoveredSector).sizeKB} KB
              </p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-gray-400">
                Start: {getSectorInfo(hoveredSector).startByte.toLocaleString()} bytes
              </p>
              <p className="text-gray-400">
                End: {getSectorInfo(hoveredSector).endByte.toLocaleString()} bytes
              </p>
            </div>
            {getSectorInfo(hoveredSector).isCorrupted && (
              <div className="flex items-center gap-2 text-yellow-400">
                <AlertTriangle size={16} />
                <span>Potentially Corrupted</span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="sector-grid">
        {Array.from({ length: totalSectors }, (_, i) => {
          const { isCorrupted } = getSectorInfo(i);
          return (
            <div
              key={i}
              onClick={() => handleSectorClick(i)}
              onMouseEnter={() => setHoveredSector(i)}
              onMouseLeave={() => setHoveredSector(null)}
              className={`sector-block ${
                selectedSectors.includes(i) ? 'selected' : ''
              } ${isCorrupted ? 'corrupted' : ''}`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-xs text-cyan-400">
                {i + 1}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-cyan-500/20 border border-cyan-500"></div>
          <span className="text-gray-400">Available Sector</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500/20 border border-yellow-500"></div>
          <span className="text-gray-400">Potentially Corrupted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-cyan-500 border border-cyan-500"></div>
          <span className="text-gray-400">Selected Sector</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500/20 border border-red-500"></div>
          <span className="text-gray-400">Unreadable Sector</span>
        </div>
      </div>
    </div>
  );
};
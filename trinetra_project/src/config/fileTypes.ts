export const supportedImageFormats = {
  // Disk Images
  img: { name: 'Disk Image', description: 'Raw disk image file' },
  dd: { name: 'DD Image', description: 'Unix dd utility disk image' },
  raw: { name: 'Raw Image', description: 'Raw disk or partition dump' },
  dmg: { name: 'DMG Image', description: 'Apple Disk Image' },
  iso: { name: 'ISO Image', description: 'ISO 9660 disk image' },
  bin: { name: 'Binary Image', description: 'Binary disk image' }
};

export const recoverableFileTypes = {
  // Documents
  pdf: { type: 'document', signature: [0x25, 0x50, 0x44, 0x46] },
  docx: { type: 'document', signature: [0x50, 0x4B, 0x03, 0x04] },
  
  // Images
  jpg: { type: 'image', signature: [0xFF, 0xD8, 0xFF] },
  png: { type: 'image', signature: [0x89, 0x50, 0x4E, 0x47] },
  
  // Videos
  mp4: { type: 'video', signature: [0x66, 0x74, 0x79, 0x70] },
  
  // Audio
  mp3: { type: 'audio', signature: [0x49, 0x44, 0x33] }
};
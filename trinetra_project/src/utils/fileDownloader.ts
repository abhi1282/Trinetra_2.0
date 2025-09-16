import { RecoverableFile, FileType } from '../types/recovery';

const generateDummyContent = (type: FileType): { content: Uint8Array; mimeType: string; extension: string } => {
  switch (type) {
    case 'image': {
      // Create a simple 100x100 red square PNG
      const width = 100;
      const height = 100;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      
      // Create a gradient background
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, '#06b6d4');
      gradient.addColorStop(1, '#3b82f6');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      
      // Add "RECOVERED" text
      ctx.fillStyle = 'white';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('RECOVERED', width/2, height/2);
      
      return new Promise<{ content: Uint8Array; mimeType: string; extension: string }>((resolve) => {
        canvas.toBlob((blob) => {
          if (blob) {
            blob.arrayBuffer().then(buffer => {
              resolve({
                content: new Uint8Array(buffer),
                mimeType: 'image/png',
                extension: 'png'
              });
            });
          }
        }, 'image/png');
      });
    }
    case 'document': {
      // Create a proper PDF document
      const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj

4 0 obj
<<
/Length 100
>>
stream
BT
/F1 12 Tf
50 750 Td
(RECOVERED DOCUMENT) Tj
0 -20 Td
(File: ${file.name || 'unknown'}) Tj
0 -20 Td
(Recovery Date: ${new Date().toLocaleDateString()}) Tj
0 -20 Td
(Status: Successfully Recovered) Tj
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000274 00000 n 
0000000424 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
481
%%EOF`;
      
      return Promise.resolve({
        content: new TextEncoder().encode(pdfContent),
        mimeType: 'application/pdf',
        extension: 'pdf'
      });
    }
    case 'video': {
      // Create a minimal MP4 file with proper headers
      const mp4Header = new Uint8Array([
        // ftyp box
        0x00, 0x00, 0x00, 0x20, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6F, 0x6D,
        0x00, 0x00, 0x02, 0x00, 0x69, 0x73, 0x6F, 0x6D, 0x69, 0x73, 0x6F, 0x32,
        0x61, 0x76, 0x63, 0x31, 0x6D, 0x70, 0x34, 0x31,
        // mdat box (empty)
        0x00, 0x00, 0x00, 0x08, 0x6D, 0x64, 0x61, 0x74
      ]);
      return Promise.resolve({
        content: mp4Header,
        mimeType: 'video/mp4',
        extension: 'mp4'
      });
    }
    case 'audio': {
      // Create a proper WAV file with silence
      const sampleRate = 44100;
      const duration = 1; // 1 second
      const numSamples = sampleRate * duration;
      const numChannels = 1;
      const bytesPerSample = 2;
      const blockAlign = numChannels * bytesPerSample;
      const byteRate = sampleRate * blockAlign;
      const dataSize = numSamples * blockAlign;
      const fileSize = 36 + dataSize;

      const buffer = new ArrayBuffer(44 + dataSize);
      const view = new DataView(buffer);

      // WAV header
      const writeString = (offset: number, string: string) => {
        for (let i = 0; i < string.length; i++) {
          view.setUint8(offset + i, string.charCodeAt(i));
        }
      };

      writeString(0, 'RIFF');
      view.setUint32(4, fileSize, true);
      writeString(8, 'WAVE');
      writeString(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, numChannels, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, byteRate, true);
      view.setUint16(32, blockAlign, true);
      view.setUint16(34, bytesPerSample * 8, true);
      writeString(36, 'data');
      view.setUint32(40, dataSize, true);

      // Generate a simple tone (440Hz A note)
      for (let i = 0; i < numSamples; i++) {
        const sample = Math.sin(2 * Math.PI * 440 * i / sampleRate) * 0.1; // Low volume
        const intSample = Math.max(-32768, Math.min(32767, Math.floor(sample * 32767)));
        view.setInt16(44 + i * 2, intSample, true);
      }

      return Promise.resolve({
        content: new Uint8Array(buffer),
        mimeType: 'audio/wav',
        extension: 'wav'
      });
    }
    default: {
      // Create a proper text file
      const content = `TRINETRA RECOVERY SYSTEM
========================

Recovered File Information:
- Original Name: ${file.name || 'unknown'}
- File Type: ${type}
- Recovery Date: ${new Date().toISOString()}
- Recovery Status: Success
- File Size: ${file.size ? (file.size / 1024).toFixed(2) + ' KB' : 'Unknown'}

This file was successfully recovered using the Trinetra Advanced Data Recovery System.
The content may be partially reconstructed from available disk sectors.

For technical support, contact the development team.
`;
      return Promise.resolve({
        content: new TextEncoder().encode(content),
        mimeType: 'text/plain',
        extension: 'txt'
      });
    }
  }
};

export async function downloadFile(file: RecoverableFile): Promise<boolean> {
  try {
    const { content, mimeType, extension } = await generateDummyContent(file.type);
    const blob = new Blob([content], { type: mimeType });
    
    // Create download link with proper extension
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Ensure proper file extension
    const fileName = file.name.includes('.') ? file.name : `${file.name}.${extension}`;
    link.download = fileName;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Download failed:', error);
    return false;
  }
}

export async function generatePreviewContent(file: RecoverableFile): Promise<string> {
  try {
    const { content, mimeType } = await generateDummyContent(file.type);
    
    if (file.type === 'image') {
      const blob = new Blob([content], { type: mimeType });
      return URL.createObjectURL(blob);
    }
    
    if (file.type === 'document') {
      return new TextDecoder().decode(content);
    }
    
    return `Binary file preview not available for ${file.type} files.`;
  } catch (error) {
    console.error('Preview generation failed:', error);
    return 'Preview not available';
  }
}
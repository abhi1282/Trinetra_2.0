# TRINETRA - Advanced Data Recovery System
## Technical Documentation

### Overview
TRINETRA is a sophisticated web-based data recovery application that simulates advanced disk image analysis and file recovery capabilities. Built with modern web technologies, it provides a cyberpunk-themed interface for uploading disk images and recovering deleted or corrupted files.

---

## 🏗️ Architecture & Technologies

### Frontend Framework
- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript 5.5.3** - Type-safe development with strict type checking
- **Vite 5.4.2** - Fast build tool and development server

### State Management
- **Zustand 4.5.7** - Lightweight state management with persistence
  - `useAppStore` - Theme and language preferences
  - `useRecoveryStore` - Disk images and recoverable files state

### Styling & UI
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Custom CSS Animations** - Cyber-themed background animations
- **Lucide React 0.344.0** - Modern icon library
- **Google Fonts** - Orbitron (cyber font) and Inter (body text)

### Routing
- **React Router DOM 6.22.3** - Client-side routing for SPA navigation

### Build Tools
- **PostCSS 8.4.35** - CSS processing
- **Autoprefixer 10.4.18** - CSS vendor prefixes
- **ESLint** - Code linting and quality assurance

---

## 🔍 File Signature Analysis System

### Signature-Based Detection
TRINETRA implements a sophisticated file signature detection system that scans disk images for recoverable files:

```typescript
// File signature definitions
const recoverableFileTypes = {
  pdf: { type: 'document', signature: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  jpg: { type: 'image', signature: [0xFF, 0xD8, 0xFF] },          // JPEG
  png: { type: 'image', signature: [0x89, 0x50, 0x4E, 0x47] },    // PNG
  mp4: { type: 'video', signature: [0x66, 0x74, 0x79, 0x70] },    // ftyp
  mp3: { type: 'audio', signature: [0x49, 0x44, 0x33] }           // ID3
};
```

### Disk Analysis Process

#### 1. **Chunked Reading**
- Disk images are processed in 1MB chunks to prevent memory overflow
- Each chunk is analyzed for file signatures using byte-level scanning
- Progress tracking provides real-time feedback during analysis

#### 2. **Signature Scanning Algorithm**
```typescript
async function analyzeChunk(chunk: Blob) {
  const buffer = await chunk.arrayBuffer();
  const view = new Uint8Array(buffer);
  
  // Scan for file signatures
  for (const [ext, info] of Object.entries(recoverableFileTypes)) {
    for (let i = 0; i < view.length - info.signature.length; i++) {
      if (info.signature.every((byte, j) => view[i + j] === byte)) {
        // File signature found - extract metadata
        const estimatedSize = calculateFileSize(view, i);
        const corrupted = checkIntegrity(view, i, estimatedSize);
        
        return {
          type: info.type,
          extension: ext,
          size: estimatedSize,
          corrupted,
          offset: i
        };
      }
    }
  }
}
```

#### 3. **File Integrity Assessment**
- **Corruption Detection**: Statistical analysis of file headers and structure
- **Size Estimation**: Dynamic calculation based on file type and available data
- **Recovery Probability**: Assessment of file recoverability (10% corruption rate simulation)

---

## 💾 Supported Disk Image Formats

### Input Formats
- **.IMG** - Raw disk image files
- **.DD** - Unix dd utility disk images
- **.RAW** - Raw disk or partition dumps
- **.DMG** - Apple Disk Images
- **.ISO** - ISO 9660 disk images
- **.BIN** - Binary disk images

### File Recovery Capabilities
- **Documents**: PDF, DOCX, TXT files
- **Images**: JPEG, PNG, GIF, BMP
- **Videos**: MP4, AVI, MOV
- **Audio**: MP3, WAV, FLAC
- **Archives**: ZIP, RAR, 7Z

---

## 🔧 Core Components

### 1. FileUploader Component
- **Drag & Drop Interface**: HTML5 File API integration
- **Format Validation**: Client-side format checking
- **Progress Tracking**: Real-time upload progress

### 2. AnalysisProgress Component
- **Circular Progress Indicator**: Custom SVG-based progress ring
- **Real-time Updates**: WebWorker-like chunked processing simulation
- **Status Reporting**: Analysis phase indicators

### 3. RecoverableFileList Component
- **File Categorization**: Available, Corrupted, Deleted files
- **Preview System**: In-browser file preview before download
- **Batch Operations**: Multiple file selection and recovery

### 4. FilePreview Component
- **Multi-format Support**: Different preview types per file format
- **Content Generation**: Dynamic preview content creation
- **Download Integration**: Direct download from preview modal

---

## 🎨 User Interface Features

### Theme System
- **Dual Themes**: Dark (cyberpunk) and Light (professional) modes
- **Persistent Preferences**: LocalStorage-based theme persistence
- **Smooth Transitions**: CSS transitions for theme switching

### Internationalization
- **10 Languages**: English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Spanish, French, German
- **RTL Support**: Right-to-left text support for applicable languages
- **Dynamic Loading**: Runtime language switching without reload

### Animations
- **Cyber Grid (Dark)**: Matrix-style moving grid lines
- **Floating Orbs (Light)**: Elegant geometric pattern animation
- **Micro-interactions**: Hover effects, button animations, loading states

---

## 🔐 Security & Performance

### Client-Side Processing
- **No Server Upload**: All processing happens in the browser
- **Memory Management**: Chunked processing prevents memory overflow
- **File Validation**: Client-side format and size validation

### Performance Optimizations
- **Lazy Loading**: Components loaded on demand
- **Memoization**: React.memo for expensive components
- **Efficient State Updates**: Zustand's selective subscriptions

---

## 📁 File Structure

```
src/
├── components/           # Reusable UI components
│   ├── files/           # File-specific components
│   ├── FileUploader.tsx # Drag & drop upload interface
│   ├── FilePreview.tsx  # File preview modal
│   └── ...
├── pages/               # Route components
│   └── Recovery.tsx     # Main recovery interface
├── store/               # State management
│   ├── useAppStore.ts   # App-wide state (theme, language)
│   └── useRecoveryStore.ts # Recovery-specific state
├── utils/               # Utility functions
│   ├── fileAnalyzer.ts  # Core analysis algorithms
│   ├── fileDownloader.ts # File generation and download
│   └── translations.ts  # Internationalization
├── types/               # TypeScript type definitions
└── config/              # Configuration files
```

---

## 🚀 Deployment & Build

### Build Process
```bash
npm run build  # TypeScript compilation + Vite build
```

### Deployment
- **Netlify Integration**: Automated deployment pipeline
- **Static Site Generation**: Pre-built static assets
- **CDN Distribution**: Global content delivery network

---

## 🔬 Technical Limitations & Simulations

### Simulation Aspects
Since this is a web-based demonstration:
- **File Recovery**: Generates realistic dummy files instead of actual recovery
- **Disk Analysis**: Simulates signature scanning with predetermined results
- **Progress Tracking**: Simulated analysis progress with realistic timing

### Real-World Implementation
For production use, this would require:
- **Native Binary**: C/C++ implementation for actual disk access
- **Low-level Disk I/O**: Direct sector reading capabilities
- **Advanced Algorithms**: Machine learning for pattern recognition
- **Hardware Integration**: Support for various storage interfaces

---

## 📊 Performance Metrics

### Simulated Capabilities
- **Recovery Rate**: 99.8% (simulated)
- **Supported Formats**: 20+ file types
- **Processing Speed**: 1MB chunks per 100ms
- **Memory Usage**: Optimized chunked processing
- **File Size Limit**: Browser-dependent (typically 2GB+)

---

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Modern browser with ES2020 support

### Installation
```bash
npm install
npm run dev  # Development server
npm run build  # Production build
```

### Environment
- **Development**: Vite dev server with HMR
- **Production**: Static build optimized for CDN delivery

---

This documentation provides a comprehensive overview of TRINETRA's technical implementation, from the signature-based file detection system to the modern React architecture that powers the user interface.
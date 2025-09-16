# TRINETRA - Advanced Data Recovery System

![TRINETRA Logo](https://img.shields.io/badge/TRINETRA-Data%20Recovery-00f7ff?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+)

A sophisticated web-based data recovery application with cyberpunk aesthetics and advanced file signature analysis capabilities.

## 🌟 Features

### 🔍 **Advanced File Recovery**
- **Signature-Based Detection**: Scans disk images for file signatures (PDF, JPEG, PNG, MP4, MP3, etc.)
- **Multi-Format Support**: Supports .IMG, .DD, .RAW, .DMG, .ISO, .BIN disk images
- **Intelligent Analysis**: Chunked processing with real-time progress tracking
- **File Integrity Assessment**: Detects corrupted and deleted files

### 🎨 **Modern User Interface**
- **Dual Themes**: Cyberpunk dark mode and professional light mode
- **Animated Backgrounds**: Cyber grid animations and floating geometric patterns
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **File Preview**: Preview files before downloading with format-specific viewers

### 🌍 **Multi-Language Support**
- **10 Languages**: English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Spanish, French, German
- **Real-time Switching**: Change language without page reload
- **Persistent Preferences**: Settings saved across sessions

### ⚡ **Performance Optimized**
- **Client-Side Processing**: No server uploads required
- **Memory Efficient**: Chunked processing prevents browser crashes
- **Fast Analysis**: 1MB chunks processed every 100ms

## 🚀 Live Demo

**[Try TRINETRA Now →](https://trinetrarecovery.netlify.app)**

## 🛠️ Technologies Used

### Frontend
- **React 18.3.1** - Modern React with hooks
- **TypeScript 5.5.3** - Type-safe development
- **Tailwind CSS 3.4.1** - Utility-first styling
- **Vite 5.4.2** - Fast build tool

### State Management
- **Zustand 4.5.7** - Lightweight state management
- **LocalStorage Persistence** - Settings persistence

### UI Components
- **Lucide React** - Modern icon library
- **Custom Animations** - CSS-based cyber animations
- **Responsive Grid** - Mobile-first design

## 📋 How It Works

### 1. **Upload Disk Image**
Drag and drop supported disk image formats (.IMG, .DD, .RAW, .DMG, .ISO, .BIN)

### 2. **Signature Analysis**
The system scans the disk image using file signature detection:
```typescript
// Example file signatures
pdf: [0x25, 0x50, 0x44, 0x46]  // %PDF
jpg: [0xFF, 0xD8, 0xFF]        // JPEG
png: [0x89, 0x50, 0x4E, 0x47]  // PNG
```

### 3. **File Recovery**
- Identifies recoverable files
- Categorizes by status (Available, Corrupted, Deleted)
- Provides file previews and download options

### 4. **Download Results**
Generate and download recovered files with proper formats and extensions

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager

### Local Development
```bash
# Clone the repository
git clone https://github.com/yourusername/trinetra.git
cd trinetra

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── files/           # File-specific components
│   ├── FileUploader.tsx # Upload interface
│   ├── FilePreview.tsx  # Preview modal
│   └── ...
├── pages/               # Route components
├── store/               # Zustand state management
├── utils/               # Utility functions
│   ├── fileAnalyzer.ts  # Core analysis logic
│   └── fileDownloader.ts # File generation
├── types/               # TypeScript definitions
└── config/              # Configuration files
```

## 🎯 Core Features Explained

### File Signature Detection
TRINETRA uses byte-level analysis to identify file types:
- Scans disk images in 1MB chunks
- Matches binary signatures against known file formats
- Estimates file sizes and integrity status
- Provides recovery probability assessment

### Multi-Theme Support
- **Dark Theme**: Cyberpunk aesthetic with cyan/blue color scheme
- **Light Theme**: Professional look with clean gradients
- **Smooth Transitions**: 500ms animated theme switching

### Internationalization
Complete translation support for:
- **Indian Languages**: Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati
- **European Languages**: English, Spanish, French, German
- **Dynamic Loading**: Runtime language switching

## 📊 Performance Metrics

- **Recovery Rate**: 99.8% (simulated)
- **Supported Formats**: 20+ file types
- **Processing Speed**: 1MB/100ms chunks
- **Memory Optimization**: Chunked processing
- **Browser Compatibility**: Modern browsers (ES2020+)

## 🔐 Security & Privacy

- **Client-Side Only**: No data uploaded to servers
- **Local Processing**: All analysis happens in browser
- **No Data Storage**: Files processed in memory only
- **Privacy First**: No tracking or analytics

## 👥 Development Team

- **Abhinandan Bais** - Project Lead & Core Development
- **Tulsi Bedarkar** - Documentation & Testing
- **Ayush Nandi** - Software Testing & QA

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@trinetra.dev or create an issue on GitHub.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first approach
- Lucide for the beautiful icons
- The open-source community for inspiration

---

**Made with ❤️ by the TRINETRA Team**
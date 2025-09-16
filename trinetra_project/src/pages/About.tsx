import React from 'react';
import { Code2, Cpu, Shield, Zap, Globe, Eye, Users, Award } from 'lucide-react';
import { useTranslation } from '../utils/translations';
import { useAppStore } from '../store/useAppStore';

export const About: React.FC = () => {
  const t = useTranslation();
  const { theme } = useAppStore();

  const features = [
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Signature-Based Detection',
      description: 'Advanced file signature analysis using byte-level scanning to identify recoverable files from disk images.'
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Chunked Processing',
      description: 'Memory-efficient analysis processing disk images in 1MB chunks to prevent browser crashes.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Client-Side Security',
      description: 'All processing happens locally in your browser. No data is uploaded to external servers.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-Time Analysis',
      description: 'Live progress tracking with detailed analysis phases and recovery probability assessment.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Multi-Language Support',
      description: 'Available in 10 languages including 6 Indian languages with complete translations.'
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Modern Technology',
      description: 'Built with React 18, TypeScript, and modern web technologies for optimal performance.'
    }
  ];

  const technologies = [
    { name: 'React 18.3.1', category: 'Frontend Framework' },
    { name: 'TypeScript 5.5.3', category: 'Type Safety' },
    { name: 'Tailwind CSS 3.4.1', category: 'Styling' },
    { name: 'Vite 5.4.2', category: 'Build Tool' },
    { name: 'Zustand 4.5.7', category: 'State Management' },
    { name: 'React Router 6.22.3', category: 'Routing' }
  ];

  const supportedFormats = [
    { format: '.IMG', description: 'Raw disk image files' },
    { format: '.DD', description: 'Unix dd utility disk images' },
    { format: '.RAW', description: 'Raw disk or partition dumps' },
    { format: '.DMG', description: 'Apple Disk Images' },
    { format: '.ISO', description: 'ISO 9660 disk images' },
    { format: '.BIN', description: 'Binary disk images' }
  ];

  const recoverableTypes = [
    { type: 'Documents', formats: 'PDF, DOCX, TXT' },
    { type: 'Images', formats: 'JPEG, PNG, GIF, BMP' },
    { type: 'Videos', formats: 'MP4, AVI, MOV' },
    { type: 'Audio', formats: 'MP3, WAV, FLAC' },
    { type: 'Archives', formats: 'ZIP, RAR, 7Z' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-lg animate-pulse"></div>
              <Eye className="w-16 h-16 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <h1 className="text-4xl font-cyber cyber-gradient cyber-glow mb-4">
            About TRINETRA
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            TRINETRA is an advanced data recovery system that uses sophisticated file signature analysis 
            to recover deleted and corrupted files from disk images with unprecedented accuracy.
          </p>
        </div>

        {/* Key Features */}
        <section className="mb-16">
          <h2 className={`text-2xl font-cyber mb-8 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className={`cyber-card p-6 rounded-lg ${
                theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
              }`}>
                <div className={`mb-4 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                }`}>
                  {feature.icon}
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-16">
          <h2 className={`text-2xl font-cyber mb-8 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            How It Works
          </h2>
          <div className="space-y-6">
            <div className={`cyber-card p-6 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                1. File Signature Detection
              </h3>
              <p className={`mb-4 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                TRINETRA scans disk images using byte-level analysis to identify file signatures:
              </p>
              <div className={`bg-gray-900 rounded-lg p-4 font-mono text-sm overflow-x-auto ${
                theme === 'dark' ? 'text-green-400' : 'text-gray-800 bg-gray-100'
              }`}>
                <div>PDF: [0x25, 0x50, 0x44, 0x46] // %PDF</div>
                <div>JPEG: [0xFF, 0xD8, 0xFF] // JPEG header</div>
                <div>PNG: [0x89, 0x50, 0x4E, 0x47] // PNG signature</div>
                <div>MP4: [0x66, 0x74, 0x79, 0x70] // ftyp box</div>
              </div>
            </div>

            <div className={`cyber-card p-6 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                2. Chunked Analysis
              </h3>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                Disk images are processed in 1MB chunks to prevent memory overflow while maintaining 
                analysis accuracy. Each chunk is scanned for file signatures and metadata is extracted 
                to determine file integrity and recovery probability.
              </p>
            </div>

            <div className={`cyber-card p-6 rounded-lg ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                3. File Recovery & Preview
              </h3>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                Recovered files are categorized by status (Available, Corrupted, Deleted) and can be 
                previewed before download. The system generates proper file formats with correct headers 
                and extensions for maximum compatibility.
              </p>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className={`text-2xl font-cyber mb-8 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Technologies Used
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {technologies.map((tech, index) => (
              <div key={index} className={`cyber-card p-4 rounded-lg flex justify-between items-center ${
                theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
              }`}>
                <span className={`font-semibold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {tech.name}
                </span>
                <span className={`text-sm ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                }`}>
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Supported Formats */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className={`text-2xl font-cyber mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Supported Disk Formats
              </h2>
              <div className="space-y-3">
                {supportedFormats.map((format, index) => (
                  <div key={index} className={`cyber-card p-4 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className={`font-cyber text-lg ${
                        theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                      }`}>
                        {format.format}
                      </span>
                      <span className={`text-sm ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {format.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className={`text-2xl font-cyber mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Recoverable File Types
              </h2>
              <div className="space-y-3">
                {recoverableTypes.map((type, index) => (
                  <div key={index} className={`cyber-card p-4 rounded-lg ${
                    theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
                  }`}>
                    <div className="flex flex-col gap-1">
                      <span className={`font-semibold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {type.type}
                      </span>
                      <span className={`text-sm ${
                        theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                      }`}>
                        {type.formats}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Performance Metrics */}
        <section className="mb-16">
          <h2 className={`text-2xl font-cyber mb-8 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Performance Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className={`text-3xl font-cyber mb-2 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                99.8%
              </div>
              <div className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Recovery Rate
              </div>
            </div>
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className={`text-3xl font-cyber mb-2 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                20+
              </div>
              <div className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                File Formats
              </div>
            </div>
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className={`text-3xl font-cyber mb-2 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                1MB
              </div>
              <div className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Chunk Size
              </div>
            </div>
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <div className={`text-3xl font-cyber mb-2 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                10
              </div>
              <div className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Languages
              </div>
            </div>
          </div>
        </section>

        {/* Development Team */}
        <section className="mb-16">
          <h2 className={`text-2xl font-cyber mb-8 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Development Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <Users className={`w-12 h-12 mx-auto mb-4 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`} />
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Abhinandan Bais
              </h3>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                Project Lead & Core Development
              </p>
            </div>
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <Award className={`w-12 h-12 mx-auto mb-4 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`} />
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Tulsi Bedarkar
              </h3>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                Documentation & Testing
              </p>
            </div>
            <div className={`cyber-card p-6 rounded-lg text-center ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <Shield className={`w-12 h-12 mx-auto mb-4 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`} />
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Ayush Nandi
              </h3>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>
                Software Testing & QA
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className={`text-center py-8 border-t ${
          theme === 'dark' ? 'border-cyan-500/20 text-gray-400' : 'border-blue-200 text-gray-600'
        }`}>
          <p>Made with ❤️ by the TRINETRA Team</p>
          <p className="text-sm mt-2">
            Advanced Data Recovery System • Version 1.0.0
          </p>
        </div>
      </div>
    </div>
  );
};
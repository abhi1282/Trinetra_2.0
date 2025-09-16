import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSelector } from './LanguageSelector';
import { useTranslation } from '../utils/translations';
import { useAppStore } from '../store/useAppStore';

export const Header: React.FC = () => {
  const t = useTranslation();
  const { theme } = useAppStore();
  const location = useLocation();

  return (
    <div className="py-16 mb-8 relative z-10">
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <ThemeToggle />
        <LanguageSelector />
      </div>
      
      <div className="container mx-auto px-4 flex flex-col items-center gap-4">
        <div className="relative">
          <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-lg animate-pulse"></div>
          <Link to="/">
            <Eye className="w-16 h-16 text-cyan-400 animate-pulse hover:scale-110 transition-transform cursor-pointer" />
          </Link>
        </div>
        <Link to="/">
          <h1 className="text-6xl font-bold font-cyber cyber-gradient cyber-glow text-center hover:scale-105 transition-transform cursor-pointer">
            {t('title')}
          </h1>
        </Link>
        <p className={`font-cyber tracking-wider text-sm text-center ${
          theme === 'dark' ? 'text-cyan-400/70' : 'text-blue-600/80'
        }`}>{t('subtitle')}</p>
        
        {/* Navigation */}
        <nav className="mt-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-cyber text-sm transition-all ${
                location.pathname === '/'
                  ? theme === 'dark'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              RECOVERY
            </Link>
            <Link
              to="/imager"
              className={`px-4 py-2 rounded-lg font-cyber text-sm transition-all ${
                location.pathname === '/imager'
                  ? theme === 'dark'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              IMAGER
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg font-cyber text-sm transition-all ${
                location.pathname === '/about'
                  ? theme === 'dark'
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                  : theme === 'dark'
                    ? 'text-gray-400 hover:text-cyan-400 hover:bg-gray-800/50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              ABOUT
            </Link>
          </div>
        </nav>
        
        <div className="mt-6 max-w-2xl text-center">
          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
            {t('advancedRecoveryDesc')}
          </p>
        </div>
      </div>
    </div>
  );
};
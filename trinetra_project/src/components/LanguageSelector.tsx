import React from 'react';
import { Languages } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
];

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useAppStore();
  const { theme } = useAppStore();

  return (
    <div className="relative group">
      <button className={`p-2 rounded-lg border transition-colors flex items-center gap-2 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-cyan-500/30 text-cyan-400 hover:bg-gray-700' 
          : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50'
      }`}>
        <Languages size={20} />
        <span className="text-sm">
          {languages.find(lang => lang.code === language)?.flag}
        </span>
      </button>
      
      <div className={`absolute top-full right-0 mt-2 border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 ${
        theme === 'dark' 
          ? 'bg-gray-800 border-cyan-500/30' 
          : 'bg-white border-blue-200'
      }`}>
        <div className="p-2 space-y-1 min-w-[150px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as any)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                language === lang.code
                  ? theme === 'dark' 
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-blue-100 text-blue-700'
                  : theme === 'dark'
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
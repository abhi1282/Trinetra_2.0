import React from 'react';
import { Code2, Github } from 'lucide-react';
import { useTranslation } from '../utils/translations';

const DEVELOPERS = [
  {
    name: 'Abhinandan Bais',
    role: 'Project Lead',
    github: 'abhinandanbais',
  },
  {
    name: 'Tulsi Bedarkar',
    role: 'Documentation and Testing',
    github: 'tulsibedarkar',
  },
  {
    name: 'Ayush Nandi',
    role: 'Software Tester',
    github: 'ayushnandi',
  },
];

export const Footer: React.FC = () => {
  const t = useTranslation();
  return (
    <footer className="mt-16 border-t border-cyan-500/20 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <Code2 size={20} />
            <span className="font-cyber">{t('developers')}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {DEVELOPERS.map((dev) => (
              <div
                key={dev.name}
                className="bg-gray-800/50 border border-cyan-500/30 rounded-lg p-4 hover:bg-gray-800 transition-all group"
              >
                <p className="text-white font-medium">{dev.name}</p>
                <p className="text-cyan-400/70 text-sm mt-1">{dev.role}</p>
                <div className="flex items-center justify-center gap-2 mt-2 text-cyan-400">
                  <Github size={16} />
                  <span className="text-sm">@{dev.github}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
import React from 'react';
import { FileUploader } from '../components/FileUploader';
import { AnalysisProgress } from '../components/AnalysisProgress';
import { RecoverableFileList } from '../components/RecoverableFileList';
import { useRecoveryStore } from '../store/useRecoveryStore';
import { useTranslation } from '../utils/translations';
import { Footer } from '../components/Footer';
import { useAppStore } from '../store/useAppStore';

export const Recovery: React.FC = () => {
  const t = useTranslation();
  const { currentImage, recoverableFiles } = useRecoveryStore();
  const { theme } = useAppStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className={`text-3xl font-cyber mb-2 ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>{t('dataRecovery')}</h1>
      <p className={`font-cyber tracking-wider text-sm mb-8 ${
        theme === 'dark' ? 'text-cyan-400/70' : 'text-blue-600/80'
      }`}>{t('secureFileRecovery')}</p>
      
      {!currentImage && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className={`cyber-card backdrop-blur-sm rounded-lg overflow-hidden ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <img 
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcQ/3oKIPEqDGUULpEU0aQ/giphy.gif" 
                alt="Cyberpunk Data Visualization" 
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className={`text-lg font-cyber mb-2 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                }`}>{t('advancedRecovery')}</h3>
                <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{t('advancedRecoveryDesc')}</p>
              </div>
            </div>
            
            <div className={`cyber-card backdrop-blur-sm rounded-lg overflow-hidden ${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
            }`}>
              <img 
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcQ/l0IykI5OLMhjtnmH6/giphy.gif" 
                alt="Digital Security" 
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className={`text-lg font-cyber mb-2 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                }`}>{t('secureExtraction')}</h3>
                <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>{t('secureExtractionDesc')}</p>
              </div>
            </div>
          </div>
          
          <div className={`cyber-card backdrop-blur-sm rounded-lg overflow-hidden mb-12 ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/80'
          }`}>
            <img 
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcWJtZnRqcQ/26tn33aiTi1jkl6H6/giphy.gif" 
              alt="Data Matrix" 
              className="w-full h-80 object-cover"
            />
            <div className="p-6">
              <h3 className={`text-xl font-cyber mb-3 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
              }`}>{t('trintraSystem')}</h3>
              <p className={`mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{t('trintraSystemDesc')}</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className={`p-3 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-900/70 border-cyan-500/30' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <p className={`font-cyber text-2xl mb-1 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  }`}>99.8%</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t('recoveryRate')}</p>
                </div>
                <div className={`p-3 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-900/70 border-cyan-500/30' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <p className={`font-cyber text-2xl mb-1 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  }`}>256-bit</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t('encryption')}</p>
                </div>
                <div className={`p-3 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-gray-900/70 border-cyan-500/30' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <p className={`font-cyber text-2xl mb-1 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
                  }`}>24/7</p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{t('systemUptime')}</p>
                </div>
              </div>
            </div>
          </div>
          
          <FileUploader />
        </>
      )}
      
      {currentImage && (
        <div className="space-y-8">
          <AnalysisProgress image={currentImage} />
          
          {recoverableFiles.length > 0 && (
            <div>
              <h2 className={`text-xl font-cyber mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                {t('recoverableFiles')}
              </h2>
              <RecoverableFileList
                files={recoverableFiles}
                onRecover={(file) => console.log('Recovering file:', file)}
              />
            </div>
          )}
        </div>
      )}
      
      <Footer />
    </div>
  );
};
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppStore {
  theme: 'light' | 'dark';
  language: 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu' | 'es' | 'fr' | 'de';
  toggleTheme: () => void;
  setLanguage: (language: 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr' | 'gu' | 'es' | 'fr' | 'de') => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      language: 'en',
      
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
        
      setLanguage: (language) =>
        set({ language })
    }),
    {
      name: 'app-settings'
    }
  )
);
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Recovery } from './pages/Recovery';
import { About } from './pages/About';
import { DiskImager } from './pages/DiskImager';
import { Header } from './components/Header';
import { useAppStore } from './store/useAppStore';

function App() {
  const { theme } = useAppStore();

  return (
    <BrowserRouter>
      <div className={`min-h-screen relative transition-colors duration-500 ${
        theme === 'dark' 
          ? 'dark bg-gray-900 text-white' 
          : 'light bg-white text-gray-900'
      }`}>
        <div className="cyber-background"></div>
        <Header />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Recovery />} />
            <Route path="/about" element={<About />} />
            <Route path="/imager" element={<DiskImager />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
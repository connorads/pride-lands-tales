import React, { useEffect, useState } from 'react';
import { Sun } from 'lucide-react';

interface LoadingScreenProps {
  stage: 'story' | 'images';
  progress: number; // 0 to 100
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ stage, progress }) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-64 md:h-96 w-full max-w-2xl mx-auto text-center p-8">
      <div className="relative mb-8">
        {/* Sun Animation */}
        <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
           <Sun className="w-32 h-32 text-orange-200 opacity-50" />
        </div>
        <div className="relative z-10 bg-gradient-to-br from-orange-400 to-amber-500 w-24 h-24 rounded-full flex items-center justify-center shadow-lg animate-bounce">
            <span className="text-4xl">🦁</span>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-amber-900 mb-2">
        {stage === 'story' ? 'Weaving the tale' : 'Painting the pictures'}
        {dots}
      </h2>
      <p className="text-amber-700 text-lg mb-6">
        {stage === 'story' 
          ? "Consulting the wise baboons..." 
          : "Asking the colorful birds for help..."}
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-amber-200 rounded-full h-4 overflow-hidden shadow-inner">
        <div 
          className="bg-orange-500 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default LoadingScreen;
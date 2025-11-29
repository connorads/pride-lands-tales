import React, { useState } from 'react';
import { Story } from '../types';
import { ChevronLeft, ChevronRight, BookOpen, RotateCcw } from 'lucide-react';

interface StoryBookProps {
  story: Story;
  onReset: () => void;
}

const StoryBook: React.FC<StoryBookProps> = ({ story, onReset }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < story.pages.length - 1) {
      setCurrentPage(p => p + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(p => p - 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto h-[90vh] p-4">
      {/* Book Container */}
      <div className="relative w-full h-full bg-[#fdf8e8] rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden border-8 border-[#8b5a2b]">
        
        {/* Decoration - Spine (Visible on Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-8 -ml-4 bg-[#6d451f] z-10 shadow-inner"></div>

        {/* Title Page (Index -1 technically, but we handle it as start) 
            Actually let's just show pages 1 by 1 for simplicity on mobile 
        */}

        {/* Content Area */}
        <div className="flex-1 flex flex-col md:flex-row h-full relative z-0">
          
          {/* Left Side - Image */}
          <div className="md:w-1/2 h-1/2 md:h-full bg-amber-100 relative overflow-hidden flex items-center justify-center border-b-4 md:border-b-0 md:border-r-4 border-[#e0c9a6]">
            {story.pages[currentPage].imageUrl ? (
              <img 
                src={story.pages[currentPage].imageUrl} 
                alt={`Page ${currentPage + 1} illustration`}
                className="w-full h-full object-cover animate-fade-in"
              />
            ) : (
              <div className="flex flex-col items-center text-amber-800/50 animate-pulse">
                <BookOpen className="w-16 h-16 mb-4" />
                <p>Drawing the magic...</p>
              </div>
            )}
            
            {/* Page Number Badge */}
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-amber-900 font-bold shadow-sm">
              Page {currentPage + 1} of {story.pages.length}
            </div>
          </div>

          {/* Right Side - Text */}
          <div className="md:w-1/2 h-1/2 md:h-full p-8 md:p-12 flex flex-col justify-center items-center bg-[#fdf8e8] relative">
             {/* Decorative Corner */}
             <div className="absolute top-0 right-0 w-24 h-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <h2 className="text-xl md:text-2xl font-bold text-amber-800 mb-6 font-serif-story text-center opacity-50 uppercase tracking-widest text-xs">
              {story.title}
            </h2>
            
            <div className="prose prose-amber prose-lg text-center font-serif-story text-gray-800 leading-loose">
              <p className="text-xl md:text-2xl">
                {story.pages[currentPage].text}
              </p>
            </div>

            {/* Navigation Controls */}
            <div className="mt-12 flex items-center gap-6">
              <button 
                onClick={prevPage}
                disabled={currentPage === 0}
                className="p-3 rounded-full hover:bg-amber-100 text-amber-800 disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <div className="flex gap-2">
                {story.pages.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all ${idx === currentPage ? 'bg-amber-600 w-4' : 'bg-amber-300'}`}
                  />
                ))}
              </div>

              <button 
                onClick={nextPage}
                disabled={currentPage === story.pages.length - 1}
                className="p-3 rounded-full hover:bg-amber-100 text-amber-800 disabled:opacity-30 transition-colors"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {currentPage === story.pages.length - 1 && (
              <button 
                onClick={onReset}
                className="mt-8 flex items-center gap-2 text-amber-700 hover:text-amber-900 font-semibold px-4 py-2 hover:bg-amber-100 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Read Another Story
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryBook;
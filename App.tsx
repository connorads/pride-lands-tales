import React, { useState } from 'react';
import { AppState, Story, StoryParams, StoryPage } from './types';
import { generateStoryStructure, generateIllustration } from './services/geminiService';
import InputForm from './components/InputForm';
import StoryBook from './components/StoryBook';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [story, setStory] = useState<Story | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handleCreateStory = async (params: StoryParams) => {
    try {
      setAppState(AppState.GENERATING_STORY);
      setLoadingProgress(10);

      // 1. Generate Text Structure
      const generatedStory = await generateStoryStructure(params);
      setStory(generatedStory);
      setLoadingProgress(30);

      setAppState(AppState.GENERATING_IMAGES);
      
      // 2. Generate Images Sequentially to avoid rate limits and update progress
      const pagesWithImages: StoryPage[] = [];
      const totalPages = generatedStory.pages.length;

      for (let i = 0; i < totalPages; i++) {
        const page = generatedStory.pages[i];
        try {
          // Add protagonist context to every image prompt to ensure consistency
          const consistencyContext = `Character: cute ${params.protagonist}. Setting: ${params.setting}.`;
          const fullPrompt = `${consistencyContext} ${page.imagePrompt}`;
          
          const imageUrl = await generateIllustration(fullPrompt);
          pagesWithImages.push({ ...page, imageUrl });
        } catch (err) {
          console.error(`Failed to generate image for page ${i}`, err);
          // Fallback if image fails, push page without image or placeholder
          pagesWithImages.push({ ...page, imageUrl: 'https://picsum.photos/800/800?blur=2' });
        }
        
        // Update progress: 30% start + (70% range * fraction complete)
        const currentProgress = 30 + Math.round(((i + 1) / totalPages) * 70);
        setLoadingProgress(currentProgress);
      }

      setStory({ ...generatedStory, pages: pagesWithImages });
      setAppState(AppState.READING);

    } catch (error) {
      console.error("Story generation failed", error);
      setAppState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setAppState(AppState.INPUT);
    setStory(null);
    setLoadingProgress(0);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Sun */}
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        {/* Grass/Hills */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-amber-200/40 to-transparent"></div>
      </div>

      <main className="flex-1 w-full flex flex-col items-center justify-center p-4 relative z-10">
        
        {appState === AppState.INPUT && (
          <div className="animate-fade-in-up w-full flex justify-center">
            <InputForm onSubmit={handleCreateStory} isGenerating={false} />
          </div>
        )}

        {(appState === AppState.GENERATING_STORY || appState === AppState.GENERATING_IMAGES) && (
          <LoadingScreen 
            stage={appState === AppState.GENERATING_STORY ? 'story' : 'images'} 
            progress={loadingProgress} 
          />
        )}

        {appState === AppState.READING && story && (
          <StoryBook story={story} onReset={resetApp} />
        )}

        {appState === AppState.ERROR && (
           <div className="text-center bg-white p-8 rounded-2xl shadow-xl border-l-4 border-red-500 max-w-md">
             <h3 className="text-2xl font-bold text-red-600 mb-2">Oh no!</h3>
             <p className="text-gray-600 mb-6">The hyenas disrupted the connection. We couldn't finish the story.</p>
             <button 
               onClick={resetApp}
               className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-colors"
             >
               Try Again
             </button>
           </div>
        )}

      </main>

      {/* Simple Footer */}
      <footer className="w-full p-4 text-center text-amber-800/40 text-sm z-10">
        <p>Made with Gemini • Inspired by the Savanna</p>
      </footer>
    </div>
  );
}

export default App;
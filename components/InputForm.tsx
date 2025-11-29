import React, { useState } from 'react';
import { StoryParams } from '../types';
import { PawPrint, Star, Trees, Sparkles } from 'lucide-react';

interface InputFormProps {
  onSubmit: (params: StoryParams) => void;
  isGenerating: boolean;
}

const animals = ['Lion Cub', 'Meerkat', 'Warthog', 'Hornbill', 'Baboon', 'Cheetah'];
const themes = ['Bravery', 'Friendship', 'Exploring Unknown', 'Finding Home', 'Circle of Life'];
const settings = ['Pride Rock', 'The Watering Hole', 'Elephant Graveyard', 'Jungle Oasis', 'Savanna Grasslands'];

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isGenerating }) => {
  const [childName, setChildName] = useState('');
  const [protagonist, setProtagonist] = useState(animals[0]);
  const [theme, setTheme] = useState(themes[0]);
  const [setting, setSetting] = useState(settings[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (childName.trim()) {
      onSubmit({ childName, protagonist, theme, setting });
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border-4 border-amber-200 overflow-hidden">
      <div className="bg-amber-400 p-6 text-center">
        <h1 className="text-3xl font-bold text-amber-900 flex items-center justify-center gap-3">
          <PawPrint className="w-8 h-8" />
          Pride Lands Tales
        </h1>
        <p className="text-amber-800 opacity-90 mt-2">Create a magical bedtime story</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        
        {/* Child Name */}
        <div className="space-y-2">
          <label className="block text-amber-900 font-semibold text-lg ml-1">Hero's Name</label>
          <input
            type="text"
            required
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
            placeholder="e.g. Simba, Nala, or your name!"
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 outline-none transition-all bg-amber-50 text-amber-900 placeholder-amber-300 font-medium"
          />
        </div>

        {/* Protagonist Selection */}
        <div className="space-y-2">
          <label className="block text-amber-900 font-semibold text-lg ml-1 flex items-center gap-2">
            <PawPrint className="w-4 h-4 text-amber-600" /> Choose a Character
          </label>
          <div className="grid grid-cols-2 gap-3">
            {animals.map((animal) => (
              <button
                key={animal}
                type="button"
                onClick={() => setProtagonist(animal)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  protagonist === animal
                    ? 'bg-amber-500 text-white shadow-md transform scale-105'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {animal}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Selection */}
        <div className="space-y-2">
          <label className="block text-amber-900 font-semibold text-lg ml-1 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" /> Story Theme
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 outline-none bg-white text-amber-900 appearance-none cursor-pointer"
          >
            {themes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Setting Selection */}
        <div className="space-y-2">
          <label className="block text-amber-900 font-semibold text-lg ml-1 flex items-center gap-2">
            <Trees className="w-4 h-4 text-amber-600" /> Adventure Location
          </label>
          <select
            value={setting}
            onChange={(e) => setSetting(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 outline-none bg-white text-amber-900 appearance-none cursor-pointer"
          >
            {settings.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <button
          type="submit"
          disabled={isGenerating || !childName}
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2 text-xl"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              Dreaming...
            </>
          ) : (
            <>
              <Star className="w-6 h-6 fill-current" />
              Start Adventure
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
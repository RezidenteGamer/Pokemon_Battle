import React, { useState } from 'react';
import { VolumeX, Volume2, ArrowLeft, Zap } from 'lucide-react';
import { GameState } from '../types';

interface OptionsMenuProps {
  options: GameState['options'];
  onUpdateOptions: (options: GameState['options']) => void;
  onBack: () => void;
}

const OptionsMenu: React.FC<OptionsMenuProps> = ({ options, onUpdateOptions, onBack }) => {
  const [localOptions, setLocalOptions] = useState(options);
  
  const handleOptionChange = (key: keyof GameState['options'], value: any) => {
    const updatedOptions = { ...localOptions, [key]: value };
    setLocalOptions(updatedOptions);
    onUpdateOptions(updatedOptions);
  };
  
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-500 to-blue-700 text-white p-4">
      <div className="bg-white text-gray-800 p-8 rounded-lg shadow-lg max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-blue-600">Options</h2>
          <button 
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft size={24} />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Sound Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {localOptions.soundEnabled ? (
                <Volume2 className="mr-3 text-blue-500" size={24} />
              ) : (
                <VolumeX className="mr-3 text-gray-400" size={24} />
              )}
              <div>
                <h3 className="font-bold">Sound Effects</h3>
                <p className="text-sm text-gray-500">Enable battle sounds</p>
              </div>
            </div>
            
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localOptions.soundEnabled}
                onChange={(e) => handleOptionChange('soundEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          
          {/* Music Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {localOptions.musicEnabled ? (
                <Volume2 className="mr-3 text-blue-500" size={24} />
              ) : (
                <VolumeX className="mr-3 text-gray-400" size={24} />
              )}
              <div>
                <h3 className="font-bold">Background Music</h3>
                <p className="text-sm text-gray-500">Enable music during battles</p>
              </div>
            </div>
            
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={localOptions.musicEnabled}
                onChange={(e) => handleOptionChange('musicEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          
          {/* Animation Speed */}
          <div>
            <div className="flex items-center mb-2">
              <Zap className="mr-3 text-yellow-500" size={24} />
              <h3 className="font-bold">Animation Speed</h3>
            </div>
            <p className="text-sm text-gray-500 mb-3">Control the speed of battle animations</p>
            
            <div className="flex justify-between gap-3">
              <button
                onClick={() => handleOptionChange('animationSpeed', 'slow')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                  localOptions.animationSpeed === 'slow'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Slow
              </button>
              <button
                onClick={() => handleOptionChange('animationSpeed', 'normal')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                  localOptions.animationSpeed === 'normal'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => handleOptionChange('animationSpeed', 'fast')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                  localOptions.animationSpeed === 'fast'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Fast
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={onBack}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-bold transition-colors"
          >
            Save & Return
          </button>
        </div>
      </div>
    </div>
  );
};

export default OptionsMenu;
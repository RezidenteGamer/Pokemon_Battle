import React from 'react';
import { Gamepad2, Settings, X } from 'lucide-react';
import { GameState } from '../types';

interface MainMenuProps {
  onNewGame: () => void;
  onOptions: () => void;
  onExit: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNewGame, onOptions, onExit }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-500 to-blue-700 text-white">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-bold mb-2 animate-pulse">Pokémon Battle</h1>
        <p className="text-xl mb-8">Kanto Region Challenge</p>
        
        <div className="flex justify-center mb-4">
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" 
            alt="Pikachu" 
            className="w-24 h-24 transform hover:scale-110 transition-transform"
          />
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" 
            alt="Charmander" 
            className="w-24 h-24 transform hover:scale-110 transition-transform"
          />
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png" 
            alt="Squirtle" 
            className="w-24 h-24 transform hover:scale-110 transition-transform"
          />
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" 
            alt="Bulbasaur" 
            className="w-24 h-24 transform hover:scale-110 transition-transform"
          />
        </div>
      </div>

      <div className="flex flex-col w-64 space-y-4">
        <button 
          onClick={onNewGame} 
          className="flex items-center justify-center bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-full font-bold transition-colors shadow-lg"
        >
          <Gamepad2 className="mr-2" size={20} />
          New Game
        </button>
        
        <button 
          onClick={onOptions} 
          className="flex items-center justify-center bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-6 rounded-full font-bold transition-colors shadow-lg"
        >
          <Settings className="mr-2" size={20} />
          Options
        </button>
        
        <button 
          onClick={onExit} 
          className="flex items-center justify-center bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-full font-bold transition-colors shadow-lg"
        >
          <X className="mr-2" size={20} />
          Exit Game
        </button>
      </div>
      
      <div className="mt-12 text-sm opacity-70">
        © 2025 Pokémon Battle | Kanto Region
      </div>
    </div>
  );
};

export default MainMenu;
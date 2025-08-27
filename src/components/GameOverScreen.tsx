import React from 'react';
import { Player } from '../types';
import { Trophy, Home, RotateCcw } from 'lucide-react';

interface GameOverScreenProps {
  winner: Player;
  onRestart: () => void;
  onMainMenu: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ winner, onRestart, onMainMenu }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-800 to-purple-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
        <h2 className="text-4xl font-bold mb-6 text-blue-600">Game Over!</h2>
        
        <div className="mb-8">
          <div className="flex justify-center mb-2">
            <Trophy className="text-yellow-500" size={48} />
          </div>
          <h3 className="text-2xl font-bold mb-2">{winner.nickname} Wins!</h3>
          <p className="text-gray-600">
            Congratulations to {winner.nickname} for becoming the Pokémon Champion!
          </p>
        </div>
        
        <div className="flex justify-center space-x-4 mb-6">
          {winner.team.map((pokemon, index) => (
            <div key={index} className="relative">
              <img 
                src={pokemon.sprite.front} 
                alt={pokemon.name}
                className="w-16 h-16"
              />
              <span className="text-xs font-bold">{pokemon.name}</span>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col space-y-3">
          <button 
            onClick={onRestart}
            className="flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-bold transition-colors"
          >
            <RotateCcw className="mr-2" size={18} />
            New Battle
          </button>
          
          <button 
            onClick={onMainMenu}
            className="flex items-center justify-center bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg font-bold transition-colors"
          >
            <Home className="mr-2" size={18} />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;
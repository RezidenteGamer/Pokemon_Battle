import React, { useState } from 'react';
import { User, ArrowRight } from 'lucide-react';
import { Player } from '../types';

interface PlayerSetupProps {
  playerNumber: 1 | 2;
  onComplete: (playerData: { nickname: string }) => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ playerNumber, onComplete }) => {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (nickname.trim().length < 2) {
      setError('Nickname must be at least 2 characters');
      return;
    }
    
    if (nickname.trim().length > 10) {
      setError('Nickname must be 10 characters or less');
      return;
    }
    
    onComplete({ nickname });
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-500 to-blue-700 text-white">
      <div className="bg-white text-gray-800 p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Player {playerNumber} Setup
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="nickname" className="block text-sm font-medium text-gray-700">
              Enter Your Nickname:
            </label>
            <div className="flex items-center border-2 rounded-md border-gray-300 focus-within:border-blue-500">
              <User className="ml-3 text-gray-400" size={18} />
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  setError('');
                }}
                className="w-full px-3 py-2 border-none focus:outline-none"
                placeholder={`Trainer ${playerNumber}`}
                maxLength={10}
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Next <ArrowRight className="ml-2" size={18} />
          </button>
        </form>
        
        <div className="mt-8 flex justify-center">
          <img 
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${playerNumber === 1 ? 25 : 133}.png`}
            alt="Pokemon Trainer"
            className="w-24 h-24 animate-bounce"
          />
        </div>
      </div>
    </div>
  );
};

export default PlayerSetup;
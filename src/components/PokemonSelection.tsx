import React, { useState } from 'react';
import { Pokemon, Player } from '../types';
import { pokemonDatabase, getNewPokemon } from '../data/pokemonData';
import { CheckCircle, Info, ChevronRight, ArrowRight } from 'lucide-react';

interface PokemonSelectionProps {
  playerNumber: 1 | 2;
  playerNickname: string;
  onComplete: (pokemonTeam: Pokemon[]) => void;
}

const PokemonSelection: React.FC<PokemonSelectionProps> = ({ 
  playerNumber, 
  playerNickname,
  onComplete 
}) => {
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon[]>([]);
  const [viewingPokemon, setViewingPokemon] = useState<Pokemon | null>(null);
  const MAX_TEAM_SIZE = 3;

  const handleSelectPokemon = (pokemon: Pokemon) => {
    if (selectedPokemon.find(p => p.id === pokemon.id)) {
      // If already selected, remove it
      setSelectedPokemon(selectedPokemon.filter(p => p.id !== pokemon.id));
    } else if (selectedPokemon.length < MAX_TEAM_SIZE) {
      // If not at max team size, add it
      setSelectedPokemon([...selectedPokemon, getNewPokemon(pokemon.id)]);
    }
  };

  const handleViewPokemon = (pokemon: Pokemon) => {
    setViewingPokemon(pokemon);
  };

  const handleCompleteSelection = () => {
    if (selectedPokemon.length === MAX_TEAM_SIZE) {
      onComplete(selectedPokemon);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-blue-700 p-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-white text-center">
          {playerNickname}, Choose Your Pokémon Team!
        </h2>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold mb-4 text-blue-600">
            Your Team ({selectedPokemon.length}/{MAX_TEAM_SIZE})
          </h3>
          
          <div className="flex justify-center gap-4 mb-4">
            {Array.from({ length: MAX_TEAM_SIZE }).map((_, index) => (
              <div 
                key={`team-slot-${index}`}
                className="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300"
              >
                {selectedPokemon[index] ? (
                  <div className="relative">
                    <img 
                      src={selectedPokemon[index].sprite.front} 
                      alt={selectedPokemon[index].name}
                      className="w-20 h-20"
                    />
                    <span className="absolute bottom-0 left-0 right-0 text-center text-xs font-bold">
                      {selectedPokemon[index].name}
                    </span>
                  </div>
                ) : (
                  <span className="text-gray-400 text-sm">Empty</span>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={handleCompleteSelection}
              disabled={selectedPokemon.length !== MAX_TEAM_SIZE}
              className={`flex items-center py-2 px-6 rounded-full font-bold 
                ${selectedPokemon.length === MAX_TEAM_SIZE 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
            >
              Confirm Team <ArrowRight className="ml-2" size={18} />
            </button>
          </div>
        </div>
        
        {viewingPokemon && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-blue-600">{viewingPokemon.name}</h3>
                <button 
                  onClick={() => setViewingPokemon(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="flex justify-center my-4">
                <img 
                  src={viewingPokemon.sprite.front} 
                  alt={viewingPokemon.name}
                  className="w-32 h-32"
                />
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600 mb-2">{viewingPokemon.description}</p>
                <div className="flex gap-2 mb-2">
                  {viewingPokemon.types.map(type => (
                    <span 
                      key={type} 
                      className={`px-2 py-1 rounded text-xs font-bold text-white 
                      ${type === 'Fire' ? 'bg-red-500' : 
                        type === 'Water' ? 'bg-blue-500' : 
                        type === 'Grass' ? 'bg-green-500' :
                        type === 'Electric' ? 'bg-yellow-500' :
                        type === 'Psychic' ? 'bg-purple-500' :
                        type === 'Normal' ? 'bg-gray-500' :
                        type === 'Poison' ? 'bg-purple-700' :
                        'bg-gray-500'}`}
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="text-sm">
                  <p><span className="font-bold">HP:</span> {viewingPokemon.hp}</p>
                  <p><span className="font-bold">Attack:</span> {viewingPokemon.attack}</p>
                  <p><span className="font-bold">Defense:</span> {viewingPokemon.defense}</p>
                </div>
                <div className="text-sm">
                  <p><span className="font-bold">Sp. Atk:</span> {viewingPokemon.specialAttack}</p>
                  <p><span className="font-bold">Sp. Def:</span> {viewingPokemon.specialDefense}</p>
                  <p><span className="font-bold">Speed:</span> {viewingPokemon.speed}</p>
                </div>
              </div>
              
              <h4 className="font-bold mb-2">Moves:</h4>
              <ul className="text-sm">
                {viewingPokemon.moves.map(move => (
                  <li key={move.name} className="mb-1">
                    <span className="font-bold">{move.name}</span> - {move.type} ({move.power > 0 ? `${move.power} power` : 'Status'})
                  </li>
                ))}
              </ul>
              
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => {
                    handleSelectPokemon(viewingPokemon);
                    setViewingPokemon(null);
                  }}
                  className={`py-2 px-4 rounded font-bold ${
                    selectedPokemon.find(p => p.id === viewingPokemon.id)
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : selectedPokemon.length < MAX_TEAM_SIZE
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {selectedPokemon.find(p => p.id === viewingPokemon.id)
                    ? 'Remove from Team'
                    : selectedPokemon.length < MAX_TEAM_SIZE
                      ? 'Add to Team'
                      : 'Team Full'}
                </button>
              </div>
            </div>
          </div>
        )}
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-blue-600">Available Pokémon</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {pokemonDatabase.map(pokemon => (
              <div 
                key={pokemon.id}
                className={`relative rounded-lg border-2 p-2 cursor-pointer transition-all transform hover:scale-105
                  ${selectedPokemon.find(p => p.id === pokemon.id) 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-200 hover:border-blue-300'}`}
              >
                {selectedPokemon.find(p => p.id === pokemon.id) && (
                  <CheckCircle className="absolute top-2 right-2 text-green-500" size={20} />
                )}
                
                <div className="flex flex-col items-center">
                  <img 
                    src={pokemon.sprite.front} 
                    alt={pokemon.name}
                    className="w-20 h-20"
                  />
                  <p className="font-bold text-center">{pokemon.name}</p>
                  <div className="flex gap-1 my-1">
                    {pokemon.types.map(type => (
                      <span 
                        key={type} 
                        className={`px-2 py-0.5 rounded text-xs font-bold text-white
                        ${type === 'Fire' ? 'bg-red-500' : 
                          type === 'Water' ? 'bg-blue-500' : 
                          type === 'Grass' ? 'bg-green-500' :
                          type === 'Electric' ? 'bg-yellow-500' :
                          type === 'Psychic' ? 'bg-purple-500' :
                          type === 'Normal' ? 'bg-gray-500' :
                          type === 'Poison' ? 'bg-purple-700' :
                          'bg-gray-500'}`}
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex mt-2 gap-2">
                    <button
                      onClick={() => handleViewPokemon(pokemon)}
                      className="p-1 text-blue-500 hover:text-blue-700"
                      title="View Details"
                    >
                      <Info size={18} />
                    </button>
                    
                    <button
                      onClick={() => handleSelectPokemon(pokemon)}
                      disabled={selectedPokemon.length >= MAX_TEAM_SIZE && !selectedPokemon.find(p => p.id === pokemon.id)}
                      className={`p-1 ${
                        selectedPokemon.find(p => p.id === pokemon.id)
                          ? 'text-red-500 hover:text-red-700'
                          : selectedPokemon.length < MAX_TEAM_SIZE
                            ? 'text-green-500 hover:text-green-700'
                            : 'text-gray-300 cursor-not-allowed'
                      }`}
                      title={
                        selectedPokemon.find(p => p.id === pokemon.id)
                          ? 'Remove from Team'
                          : selectedPokemon.length < MAX_TEAM_SIZE
                            ? 'Add to Team'
                            : 'Team Full'
                      }
                    >
                      {selectedPokemon.find(p => p.id === pokemon.id) ? '−' : '+'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonSelection;
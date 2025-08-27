import React, { useState, useEffect } from 'react';
import { BattleState, Move, Pokemon } from '../types';
import { calculateDamage, doesMoveHit, determineAttackOrder, hasUsablePokemon, getNextAvailablePokemon } from '../utils/battleUtils';
import { ChevronRight, Zap, Swords, Shield, RefreshCcw } from 'lucide-react';

interface BattleScreenProps {
  battleState: BattleState;
  onBattleUpdate: (updatedBattleState: BattleState) => void;
  onBattleEnd: (winner: 'playerOne' | 'playerTwo') => void;
  onReturnToMainMenu: () => void;
}

const BattleScreen: React.FC<BattleScreenProps> = ({ 
  battleState, 
  onBattleUpdate, 
  onBattleEnd,
  onReturnToMainMenu
}) => {
  const [selectedMove, setSelectedMove] = useState<Move | null>(null);
  const [showPokemonSelection, setShowPokemonSelection] = useState(false);
  const [animatingAttack, setAnimatingAttack] = useState(false);
  const [battleMessage, setBattleMessage] = useState('');
  const [showGameOver, setShowGameOver] = useState(false);
  
  const currentPlayer = battleState.isPlayerOneTurn ? battleState.playerOne : battleState.playerTwo;
  const opposingPlayer = battleState.isPlayerOneTurn ? battleState.playerTwo : battleState.playerOne;
  
  const currentPokemon = currentPlayer.team[currentPlayer.activePokemonIndex];
  const opposingPokemon = opposingPlayer.team[opposingPlayer.activePokemonIndex];
  
  // Effect to check for battle end conditions
  useEffect(() => {
    const checkBattleEnd = () => {
      const playerOneHasUsablePokemon = hasUsablePokemon(battleState.playerOne);
      const playerTwoHasUsablePokemon = hasUsablePokemon(battleState.playerTwo);
      
      if (!playerOneHasUsablePokemon) {
        const updatedBattleState = { 
          ...battleState,
          battleStatus: 'gameOver' as const,
          winner: 'playerTwo' as const
        };
        onBattleUpdate(updatedBattleState);
        setShowGameOver(true);
        return true;
      }
      
      if (!playerTwoHasUsablePokemon) {
        const updatedBattleState = { 
          ...battleState,
          battleStatus: 'gameOver' as const,
          winner: 'playerOne' as const
        };
        onBattleUpdate(updatedBattleState);
        setShowGameOver(true);
        return true;
      }
      
      return false;
    };
    
    const checkFaintedPokemon = () => {
      let updatedBattleState = { ...battleState };
      
      // Check if active Pokemon fainted
      if (updatedBattleState.playerOne.team[updatedBattleState.playerOne.activePokemonIndex].currentHp <= 0) {
        setBattleMessage(`${updatedBattleState.playerOne.team[updatedBattleState.playerOne.activePokemonIndex].name} fainted!`);
        
        // Check if any Pokemon remains
        const nextPokemonIndex = getNextAvailablePokemon(updatedBattleState.playerOne);
        
        if (nextPokemonIndex !== null) {
          setTimeout(() => {
            setBattleMessage(`${updatedBattleState.playerOne.nickname}, choose your next Pokémon!`);
            // Force player one to switch Pokemon
            if (updatedBattleState.isPlayerOneTurn) {
              setShowPokemonSelection(true);
            } else {
              // Switch to player one for Pokemon selection
              updatedBattleState = {
                ...updatedBattleState,
                isPlayerOneTurn: true,
                battleStatus: 'switching' as const
              };
              onBattleUpdate(updatedBattleState);
              setShowPokemonSelection(true);
            }
          }, 1500);
        }
      }
      
      if (updatedBattleState.playerTwo.team[updatedBattleState.playerTwo.activePokemonIndex].currentHp <= 0) {
        setBattleMessage(`${updatedBattleState.playerTwo.team[updatedBattleState.playerTwo.activePokemonIndex].name} fainted!`);
        
        // Check if any Pokemon remains
        const nextPokemonIndex = getNextAvailablePokemon(updatedBattleState.playerTwo);
        
        if (nextPokemonIndex !== null) {
          setTimeout(() => {
            setBattleMessage(`${updatedBattleState.playerTwo.nickname}, choose your next Pokémon!`);
            // Force player two to switch Pokemon
            if (!updatedBattleState.isPlayerOneTurn) {
              setShowPokemonSelection(true);
            } else {
              // Switch to player two for Pokemon selection
              updatedBattleState = {
                ...updatedBattleState,
                isPlayerOneTurn: false,
                battleStatus: 'switching' as const
              };
              onBattleUpdate(updatedBattleState);
              setShowPokemonSelection(true);
            }
          }, 1500);
        }
      }
      
      return updatedBattleState;
    };
    
    // If a battle was just completed, check for fainted Pokemon
    if (battleState.battleStatus === 'attacking' && !animatingAttack) {
      const battleEnded = checkBattleEnd();
      
      if (!battleEnded) {
        const updatedState = checkFaintedPokemon();
        if (updatedState !== battleState) {
          onBattleUpdate(updatedState);
        }
      }
    }
  }, [battleState, animatingAttack]);
  
  // Handle move selection
  const handleMoveSelect = (move: Move) => {
    if (battleState.battleStatus !== 'selecting' || animatingAttack) return;
    
    setSelectedMove(move);
    let updatedBattleState = { ...battleState };
    setBattleMessage(`${currentPokemon.name} used ${move.name}!`);
    
    // Set to attacking state
    updatedBattleState = {
      ...updatedBattleState,
      battleStatus: 'attacking' as const
    };
    
    setAnimatingAttack(true);
    
    // Process the attack
    setTimeout(() => {
      // Check if move hits
      const moveHits = doesMoveHit(move);
      let damageDealt = 0;
      
      if (moveHits && move.power > 0) {
        // Calculate and apply damage
        damageDealt = calculateDamage(currentPokemon, opposingPokemon, move);
        
        // Update the opposing Pokemon's HP
        if (updatedBattleState.isPlayerOneTurn) {
          updatedBattleState.playerTwo.team[updatedBattleState.playerTwo.activePokemonIndex].currentHp =
            Math.max(0, opposingPokemon.currentHp - damageDealt);
        } else {
          updatedBattleState.playerOne.team[updatedBattleState.playerOne.activePokemonIndex].currentHp =
            Math.max(0, opposingPokemon.currentHp - damageDealt);
        }
        
        // Add battle log
        const effectivenessMessage = damageDealt === 0 ? "It had no effect..." :
                                  damageDealt < 10 ? "It's not very effective..." :
                                  damageDealt > 20 ? "It's super effective!" : "";
        
        setBattleMessage(
          moveHits
            ? `${currentPokemon.name} used ${move.name}! ${effectivenessMessage} ${damageDealt > 0 ? `Dealt ${damageDealt} damage!` : ''}`
            : `${currentPokemon.name}'s ${move.name} missed!`
        );
        
        updatedBattleState.battleLog.push(
          moveHits
            ? `${currentPokemon.name} used ${move.name}! ${effectivenessMessage} ${damageDealt > 0 ? `Dealt ${damageDealt} damage!` : ''}`
            : `${currentPokemon.name}'s ${move.name} missed!`
        );
      } else if (moveHits && move.category === 'Status') {
        // Handle status moves
        setBattleMessage(`${currentPokemon.name} used ${move.name}! ${move.effect || ''}`);
        updatedBattleState.battleLog.push(`${currentPokemon.name} used ${move.name}! ${move.effect || ''}`);
      } else {
        // Move missed
        setBattleMessage(`${currentPokemon.name}'s ${move.name} missed!`);
        updatedBattleState.battleLog.push(`${currentPokemon.name}'s ${move.name} missed!`);
      }
      
      // Decrement PP
      if (updatedBattleState.isPlayerOneTurn) {
        const moveIndex = updatedBattleState.playerOne.team[updatedBattleState.playerOne.activePokemonIndex].moves.findIndex(
          m => m.name === move.name
        );
        if (moveIndex !== -1) {
          updatedBattleState.playerOne.team[updatedBattleState.playerOne.activePokemonIndex].moves[moveIndex].currentPp--;
        }
      } else {
        const moveIndex = updatedBattleState.playerTwo.team[updatedBattleState.playerTwo.activePokemonIndex].moves.findIndex(
          m => m.name === move.name
        );
        if (moveIndex !== -1) {
          updatedBattleState.playerTwo.team[updatedBattleState.playerTwo.activePokemonIndex].moves[moveIndex].currentPp--;
        }
      }
      
      // Switch turns
      updatedBattleState = {
        ...updatedBattleState,
        isPlayerOneTurn: !updatedBattleState.isPlayerOneTurn,
        battleStatus: 'selecting' as const,
        turn: updatedBattleState.turn + 1
      };
      
      setAnimatingAttack(false);
      setSelectedMove(null);
      
      // Update battle state
      onBattleUpdate(updatedBattleState);
    }, 1500);
  };
  
  // Handle Pokemon switching
  const handleSwitchPokemon = (pokemonIndex: number) => {
    if (battleState.battleStatus !== 'selecting' && battleState.battleStatus !== 'switching') return;
    
    let updatedBattleState = { ...battleState };
    const player = battleState.isPlayerOneTurn ? 'playerOne' : 'playerTwo';
    
    // Update the active Pokemon
    if (player === 'playerOne') {
      updatedBattleState.playerOne.activePokemonIndex = pokemonIndex;
    } else {
      updatedBattleState.playerTwo.activePokemonIndex = pokemonIndex;
    }
    
    // Close Pokemon selection and update battle state
    setShowPokemonSelection(false);
    
    // If it was a forced switch due to fainted Pokemon, switch turns if needed
    if (battleState.battleStatus === 'switching') {
      updatedBattleState = {
        ...updatedBattleState,
        battleStatus: 'selecting' as const
      };
    } else {
      // If it was a voluntary switch, switch turns
      updatedBattleState = {
        ...updatedBattleState,
        isPlayerOneTurn: !updatedBattleState.isPlayerOneTurn,
        battleStatus: 'selecting' as const,
        turn: updatedBattleState.turn + 1
      };
      updatedBattleState.battleLog.push(
        `${currentPlayer.nickname} switched to ${currentPlayer.team[pokemonIndex].name}!`
      );
    }
    
    setBattleMessage(`Go, ${currentPlayer.team[pokemonIndex].name}!`);
    onBattleUpdate(updatedBattleState);
  };
  
  // Calculate HP percentage for the health bar
  const getHpPercentage = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    return Math.max(0, Math.min(100, percentage));
  };
  
  // Get the appropriate color for the health bar based on HP percentage
  const getHpColor = (percentage: number) => {
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  if (showGameOver) {
    const winner = battleState.winner === 'playerOne' ? battleState.playerOne : battleState.playerTwo;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <h2 className="text-3xl font-bold mb-4 text-blue-600">Game Over!</h2>
          <p className="text-xl mb-6">
            {winner.nickname} has won the battle!
          </p>
          
          <div className="flex justify-center mb-6">
            <img 
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" 
              alt="Victory Pokemon"
              className="w-24 h-24 animate-bounce"
            />
          </div>
          
          <div className="flex flex-col gap-4">
            <button
              onClick={onReturnToMainMenu}
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-full font-bold"
            >
              Return to Main Menu
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-800 to-blue-950 text-white p-4">
      <div className="max-w-4xl mx-auto relative">
        {/* Battle UI */}
        <div className="relative mb-4">
          {/* Opposing Pokemon (Top) */}
          <div className="bg-gray-800 rounded-lg p-4 mb-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">{opposingPlayer.nickname}'s {opposingPokemon.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  {opposingPokemon.types.map(type => (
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
              </div>
              
              <div className="w-1/2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">HP:</span>
                  <span className="text-sm">{opposingPokemon.currentHp}/{opposingPokemon.hp}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded">
                  <div 
                    className={`h-2 rounded ${getHpColor(getHpPercentage(opposingPokemon.currentHp, opposingPokemon.hp))}`}
                    style={{ width: `${getHpPercentage(opposingPokemon.currentHp, opposingPokemon.hp)}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-2">
              <img 
                src={opposingPokemon.sprite.front} 
                alt={opposingPokemon.name}
                className={`w-32 h-32 ${animatingAttack && !battleState.isPlayerOneTurn ? 'animate-shake' : ''}`}
              />
            </div>
          </div>
          
          {/* Current Pokemon (Bottom) */}
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-start mb-2">
              <img 
                src={currentPokemon.sprite.back} 
                alt={currentPokemon.name}
                className={`w-32 h-32 ${animatingAttack && battleState.isPlayerOneTurn ? 'animate-shake' : ''}`}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="w-1/2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">HP:</span>
                  <span className="text-sm">{currentPokemon.currentHp}/{currentPokemon.hp}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded">
                  <div 
                    className={`h-2 rounded ${getHpColor(getHpPercentage(currentPokemon.currentHp, currentPokemon.hp))}`}
                    style={{ width: `${getHpPercentage(currentPokemon.currentHp, currentPokemon.hp)}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold">{currentPlayer.nickname}'s {currentPokemon.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  {currentPokemon.types.map(type => (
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
              </div>
            </div>
          </div>
          
          {/* Battle message */}
          <div className="bg-white text-gray-800 p-3 rounded-lg mt-2 min-h-12 flex items-center">
            <p className="font-medium">
              {battleMessage || 
                (battleState.battleStatus === 'selecting' 
                  ? `${currentPlayer.nickname}, select your move!` 
                  : "Waiting...")}
            </p>
          </div>
        </div>
        
        {/* Action Selection */}
        <div className="grid grid-cols-2 gap-2">
          {/* Moves */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="font-bold mb-2 flex items-center">
              <Swords size={18} className="mr-1" /> Moves
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {currentPokemon.moves.map((move) => (
                <button
                  key={move.name}
                  onClick={() => handleMoveSelect(move)}
                  disabled={
                    battleState.battleStatus !== 'selecting' || 
                    animatingAttack || 
                    !battleState.isPlayerOneTurn === currentPlayer === battleState.playerOne ||
                    move.currentPp <= 0
                  }
                  className={`p-2 rounded text-left transition-colors ${
                    move.currentPp <= 0
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                      : `${
                          move.type === 'Fire' ? 'bg-red-700 hover:bg-red-600' : 
                          move.type === 'Water' ? 'bg-blue-700 hover:bg-blue-600' : 
                          move.type === 'Grass' ? 'bg-green-700 hover:bg-green-600' :
                          move.type === 'Electric' ? 'bg-yellow-700 hover:bg-yellow-600' :
                          move.type === 'Psychic' ? 'bg-purple-700 hover:bg-purple-600' :
                          'bg-gray-700 hover:bg-gray-600'
                        }`
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="font-bold">{move.name}</span>
                    <span className="text-xs text-gray-300">PP: {move.currentPp}/{move.pp}</span>
                  </div>
                  <div className="flex items-center text-xs mt-1">
                    <span 
                      className={`px-1.5 py-0.5 rounded mr-1
                        ${move.type === 'Fire' ? 'bg-red-500' : 
                          move.type === 'Water' ? 'bg-blue-500' : 
                          move.type === 'Grass' ? 'bg-green-500' :
                          move.type === 'Electric' ? 'bg-yellow-500' :
                          move.type === 'Psychic' ? 'bg-purple-500' :
                          move.type === 'Normal' ? 'bg-gray-500' :
                          move.type === 'Poison' ? 'bg-purple-700' :
                          'bg-gray-500'}`}
                    >
                      {move.type}
                    </span>
                    <span className="text-gray-300">
                      {move.power > 0 ? `Pow: ${move.power}` : "Status"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Pokemon/Options */}
          <div className="bg-gray-800 rounded-lg p-4">
            <h3 className="font-bold mb-2 flex items-center">
              <RefreshCcw size={18} className="mr-1" /> Pokémon
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setShowPokemonSelection(true)}
                disabled={
                  battleState.battleStatus !== 'selecting' || 
                  animatingAttack || 
                  !battleState.isPlayerOneTurn === currentPlayer === battleState.playerOne
                }
                className="p-2 rounded bg-blue-700 hover:bg-blue-600 text-left transition-colors flex items-center"
              >
                <img 
                  src={currentPokemon.sprite.front} 
                  alt={currentPokemon.name}
                  className="w-12 h-12 mr-2"
                />
                <div>
                  <span className="font-bold">{currentPokemon.name}</span>
                  <div className="h-2 bg-gray-700 rounded mt-1 w-24">
                    <div 
                      className={`h-2 rounded ${getHpColor(getHpPercentage(currentPokemon.currentHp, currentPokemon.hp))}`}
                      style={{ width: `${getHpPercentage(currentPokemon.currentHp, currentPokemon.hp)}%` }}
                    ></div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
        
        {/* Pokemon Selection Modal */}
        {showPokemonSelection && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-10">
            <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4 text-center">
                Switch to which Pokémon?
              </h3>
              
              <div className="space-y-2">
                {currentPlayer.team.map((pokemon, index) => (
                  <button
                    key={pokemon.id}
                    onClick={() => handleSwitchPokemon(index)}
                    disabled={
                      pokemon.currentHp <= 0 ||
                      index === currentPlayer.activePokemonIndex
                    }
                    className={`w-full p-3 rounded text-left flex items-center ${
                      pokemon.currentHp <= 0
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : index === currentPlayer.activePokemonIndex
                          ? 'bg-blue-900 border border-blue-500'
                          : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    <img 
                      src={pokemon.sprite.front} 
                      alt={pokemon.name}
                      className="w-16 h-16 mr-3"
                    />
                    
                    <div className="flex-grow">
                      <div className="flex justify-between items-center">
                        <span className="font-bold">{pokemon.name}</span>
                        <span className="text-sm">{pokemon.currentHp}/{pokemon.hp} HP</span>
                      </div>
                      
                      <div className="h-2 bg-gray-900 rounded mt-1">
                        <div 
                          className={`h-2 rounded ${getHpColor(getHpPercentage(pokemon.currentHp, pokemon.hp))}`}
                          style={{ width: `${getHpPercentage(pokemon.currentHp, pokemon.hp)}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex gap-1 mt-2">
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
                    </div>
                    
                    {pokemon.currentHp <= 0 && (
                      <span className="absolute top-1 right-3 bg-red-500 text-white px-2 py-0.5 rounded text-xs">
                        Fainted
                      </span>
                    )}
                    
                    {index === currentPlayer.activePokemonIndex && (
                      <span className="absolute top-1 right-3 bg-blue-500 text-white px-2 py-0.5 rounded text-xs">
                        Active
                      </span>
                    )}
                  </button>
                ))}
              </div>
              
              {battleState.battleStatus === 'selecting' && (
                <button
                  onClick={() => setShowPokemonSelection(false)}
                  className="mt-4 w-full p-2 rounded bg-gray-600 hover:bg-gray-500 font-bold"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BattleScreen;
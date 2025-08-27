import React, { useEffect } from 'react';
import { GameProvider, useGameContext } from './context/GameContext';
import MainMenu from './components/MainMenu';
import PlayerSetup from './components/PlayerSetup';
import PokemonSelection from './components/PokemonSelection';
import BattleScreen from './components/BattleScreen';
import OptionsMenu from './components/OptionsMenu';
import GameOverScreen from './components/GameOverScreen';
import { Pokemon } from './types';

const Game: React.FC = () => {
  const { state, dispatch } = useGameContext();
  
  // Set page title based on current screen
  useEffect(() => {
    let title = 'Pokémon Battle';
    
    switch (state.screen) {
      case 'mainMenu':
        title = 'Pokémon Battle - Main Menu';
        break;
      case 'playerSetup':
        title = 'Pokémon Battle - Player Setup';
        break;
      case 'pokemonSelection':
        title = 'Pokémon Battle - Choose Your Team';
        break;
      case 'battle':
        title = 'Pokémon Battle - Battle';
        break;
      case 'gameOver':
        title = 'Pokémon Battle - Game Over';
        break;
    }
    
    document.title = title;
  }, [state.screen]);
  
  const handleStartNewGame = () => {
    dispatch({ type: 'RESTART_GAME' });
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'playerSetup' });
  };
  
  const handleSetupPlayerOne = (data: { nickname: string }) => {
    if (state.battleState) {
      // Update player one's nickname in battle state
      const updatedBattleState = {
        ...state.battleState,
        playerOne: {
          ...state.battleState.playerOne,
          nickname: data.nickname,
        },
      };
      dispatch({ type: 'UPDATE_BATTLE_STATE', payload: updatedBattleState });
    }
    
    dispatch({ type: 'SETUP_PLAYER_ONE', payload: data });
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'pokemonSelection' });
  };
  
  const handleSetupPlayerTwo = (data: { nickname: string }) => {
    if (state.battleState) {
      // Update player two's nickname in battle state
      const updatedBattleState = {
        ...state.battleState,
        playerTwo: {
          ...state.battleState.playerTwo,
          nickname: data.nickname,
        },
      };
      dispatch({ type: 'UPDATE_BATTLE_STATE', payload: updatedBattleState });
    }
    
    dispatch({ type: 'SETUP_PLAYER_TWO', payload: data });
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'pokemonSelection' });
  };
  
  const handleSelectPlayerOneTeam = (team: Pokemon[]) => {
    dispatch({ type: 'SELECT_PLAYER_ONE_TEAM', payload: team });
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'playerSetup' });
  };
  
  const handleSelectPlayerTwoTeam = (team: Pokemon[]) => {
    dispatch({ type: 'SELECT_PLAYER_TWO_TEAM', payload: team });
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'battle' });
  };
  
  const handleUpdateBattleState = (battleState: typeof state.battleState) => {
    if (battleState) {
      dispatch({ type: 'UPDATE_BATTLE_STATE', payload: battleState });
      
      // Check for game over
      if (battleState.battleStatus === 'gameOver' && battleState.winner) {
        dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'gameOver' });
      }
    }
  };
  
  const handleBattleEnd = (winner: 'playerOne' | 'playerTwo') => {
    if (state.battleState) {
      const updatedBattleState = {
        ...state.battleState,
        battleStatus: 'gameOver' as const,
        winner,
      };
      dispatch({ type: 'UPDATE_BATTLE_STATE', payload: updatedBattleState });
    }
    
    dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'gameOver' });
  };
  
  const handleUpdateOptions = (options: typeof state.options) => {
    dispatch({ type: 'UPDATE_OPTIONS', payload: options });
  };
  
  // Add global CSS for animations
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes shake {
        0% { transform: translateX(0); }
        10% { transform: translateX(-5px); }
        20% { transform: translateX(5px); }
        30% { transform: translateX(-3px); }
        40% { transform: translateX(3px); }
        50% { transform: translateX(-2px); }
        60% { transform: translateX(2px); }
        70% { transform: translateX(-1px); }
        80% { transform: translateX(1px); }
        90% { transform: translateX(-1px); }
        100% { transform: translateX(0); }
      }
      
      .animate-shake {
        animation: shake 0.5s ease-in-out;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);
  
  // Render current screen
  const renderScreen = () => {
    switch (state.screen) {
      case 'mainMenu':
        return (
          <MainMenu 
            onNewGame={handleStartNewGame}
            onOptions={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'options' })}
            onExit={() => window.close()}
          />
        );
      
      case 'options':
        return (
          <OptionsMenu 
            options={state.options}
            onUpdateOptions={handleUpdateOptions}
            onBack={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'mainMenu' })}
          />
        );
      
      case 'playerSetup':
        // If player one is set up, show player two setup
        if (state.playerOneSetup) {
          return (
            <PlayerSetup 
              playerNumber={2} 
              onComplete={handleSetupPlayerTwo} 
            />
          );
        }
        // Otherwise show player one setup
        return (
          <PlayerSetup 
            playerNumber={1} 
            onComplete={handleSetupPlayerOne} 
          />
        );
      
      case 'pokemonSelection':
        // If we have battle state with player one nickname but no team, show player one selection
        if (state.battleState && 
            state.battleState.playerOne.team.length === 0) {
          return (
            <PokemonSelection 
              playerNumber={1}
              playerNickname={state.battleState.playerOne.nickname}
              onComplete={handleSelectPlayerOneTeam}
            />
          );
        }
        // If we have battle state with player one team but no player two team, show player two selection
        else if (state.battleState && 
                state.battleState.playerOne.team.length > 0 && 
                state.battleState.playerTwo.team.length === 0) {
          return (
            <PokemonSelection 
              playerNumber={2}
              playerNickname={state.battleState.playerTwo.nickname}
              onComplete={handleSelectPlayerTwoTeam}
            />
          );
        }
        // Fallback - should not reach here normally
        return (
          <div>Loading Pokémon selection...</div>
        );
      
      case 'battle':
        if (state.battleState) {
          return (
            <BattleScreen 
              battleState={state.battleState}
              onBattleUpdate={handleUpdateBattleState}
              onBattleEnd={handleBattleEnd}
              onReturnToMainMenu={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'mainMenu' })}
            />
          );
        }
        // Fallback - should not reach here normally
        return (
          <div>Loading battle...</div>
        );
      
      case 'gameOver':
        if (state.battleState && state.battleState.winner) {
          const winner = state.battleState.winner === 'playerOne' 
            ? state.battleState.playerOne 
            : state.battleState.playerTwo;
          
          return (
            <GameOverScreen 
              winner={winner}
              onRestart={handleStartNewGame}
              onMainMenu={() => dispatch({ type: 'NAVIGATE_TO_SCREEN', payload: 'mainMenu' })}
            />
          );
        }
        // Fallback - should not reach here normally
        return (
          <div>Loading game over screen...</div>
        );
      
      default:
        return (
          <div>Something went wrong</div>
        );
    }
  };
  
  return (
    <div className="h-screen w-screen overflow-auto">
      {renderScreen()}
    </div>
  );
};

function App() {
  return (
    <GameProvider>
      <Game />
    </GameProvider>
  );
}

export default App;
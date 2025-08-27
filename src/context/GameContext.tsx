import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, BattleState, Player, Pokemon } from '../types';

// Initial game state
const initialGameState: GameState = {
  screen: 'mainMenu',
  playerOneSetup: false,
  playerTwoSetup: false,
  battleState: null,
  options: {
    soundEnabled: true,
    musicEnabled: true,
    animationSpeed: 'normal',
  },
};

// Action types
type GameAction =
  | { type: 'NAVIGATE_TO_SCREEN'; payload: GameState['screen'] }
  | { type: 'SETUP_PLAYER_ONE'; payload: { nickname: string } }
  | { type: 'SETUP_PLAYER_TWO'; payload: { nickname: string } }
  | { type: 'SELECT_PLAYER_ONE_TEAM'; payload: Pokemon[] }
  | { type: 'SELECT_PLAYER_TWO_TEAM'; payload: Pokemon[] }
  | { type: 'UPDATE_BATTLE_STATE'; payload: BattleState }
  | { type: 'RESTART_GAME' }
  | { type: 'UPDATE_OPTIONS'; payload: GameState['options'] };

// Game reducer
const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'NAVIGATE_TO_SCREEN':
      return {
        ...state,
        screen: action.payload,
      };
      
    case 'SETUP_PLAYER_ONE':
      return {
        ...state,
        playerOneSetup: true,
      };
      
    case 'SETUP_PLAYER_TWO':
      return {
        ...state,
        playerTwoSetup: true,
      };
      
    case 'SELECT_PLAYER_ONE_TEAM':
      // Create or update battleState with player one's team
      const playerOne: Player = {
        nickname: state.battleState?.playerOne?.nickname || 'Player 1',
        team: action.payload,
        activePokemonIndex: 0,
      };
      
      return {
        ...state,
        battleState: {
          ...state.battleState || {
            turn: 1,
            isPlayerOneTurn: true,
            playerTwo: {
              nickname: 'Player 2',
              team: [],
              activePokemonIndex: 0,
            },
            battleLog: [],
            battleStatus: 'selecting',
            winner: null,
          },
          playerOne,
        },
      };
      
    case 'SELECT_PLAYER_TWO_TEAM':
      // Update battleState with player two's team
      if (!state.battleState) {
        return state;
      }
      
      const playerTwo: Player = {
        nickname: state.battleState?.playerTwo?.nickname || 'Player 2',
        team: action.payload,
        activePokemonIndex: 0,
      };
      
      return {
        ...state,
        battleState: {
          ...state.battleState,
          playerTwo,
        },
      };
      
    case 'UPDATE_BATTLE_STATE':
      return {
        ...state,
        battleState: action.payload,
      };
      
    case 'RESTART_GAME':
      return {
        ...initialGameState,
        options: state.options, // Keep the options
      };
      
    case 'UPDATE_OPTIONS':
      return {
        ...state,
        options: action.payload,
      };
      
    default:
      return state;
  }
};

// Create context
interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

// Context provider
interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

// Custom hook for using the GameContext
export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};
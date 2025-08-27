export type PokemonType = 
  | 'Normal' 
  | 'Fire' 
  | 'Water' 
  | 'Electric' 
  | 'Grass' 
  | 'Ice' 
  | 'Fighting' 
  | 'Poison' 
  | 'Ground' 
  | 'Flying' 
  | 'Psychic' 
  | 'Bug' 
  | 'Rock' 
  | 'Ghost' 
  | 'Dragon';

export type Move = {
  name: string;
  type: PokemonType;
  power: number;
  accuracy: number;
  pp: number; // Power points - how many times the move can be used
  currentPp: number;
  category: 'Physical' | 'Special' | 'Status';
  effect?: string; // Special effect description
};

export type Pokemon = {
  id: number;
  name: string;
  types: PokemonType[];
  hp: number;
  currentHp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  moves: Move[];
  sprite: {
    front: string;
    back: string;
  };
  description: string;
};

export type Player = {
  nickname: string;
  team: Pokemon[];
  activePokemonIndex: number;
};

export type BattleState = {
  turn: number;
  isPlayerOneTurn: boolean;
  playerOne: Player;
  playerTwo: Player;
  battleLog: string[];
  battleStatus: 'selecting' | 'attacking' | 'switching' | 'gameOver';
  winner: 'playerOne' | 'playerTwo' | null;
};

export type GameState = {
  screen: 'mainMenu' | 'playerSetup' | 'pokemonSelection' | 'battle' | 'gameOver';
  playerOneSetup: boolean;
  playerTwoSetup: boolean;
  battleState: BattleState | null;
  options: {
    soundEnabled: boolean;
    musicEnabled: boolean;
    animationSpeed: 'slow' | 'normal' | 'fast';
  };
};
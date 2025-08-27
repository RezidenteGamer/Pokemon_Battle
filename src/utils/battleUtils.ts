import { Pokemon, Move, PokemonType, Player } from '../types';
import { typeEffectiveness } from '../data/pokemonData';

// Calculate damage using the Pokemon damage formula (simplified)
export const calculateDamage = (
  attacker: Pokemon,
  defender: Pokemon,
  move: Move
): number => {
  // If it's a status move with no power, return 0 damage
  if (move.power === 0) {
    return 0;
  }

  // Base damage formula
  const level = 50; // Assume all Pokemon are level 50 for simplicity
  
  // Determine if we use Attack/Defense or Special Attack/Special Defense
  const attackStat = move.category === 'Physical' ? attacker.attack : attacker.specialAttack;
  const defenseStat = move.category === 'Physical' ? defender.defense : defender.specialDefense;
  
  // Calculate base damage: ((2 * Level / 5 + 2) * Power * (Attack / Defense)) / 50 + 2
  let damage = Math.floor(((2 * level / 5 + 2) * move.power * (attackStat / defenseStat)) / 50 + 2);
  
  // Apply STAB (Same Type Attack Bonus)
  const stab = attacker.types.includes(move.type) ? 1.5 : 1;
  damage = Math.floor(damage * stab);
  
  // Apply type effectiveness
  let effectiveness = 1;
  defender.types.forEach(defenderType => {
    effectiveness *= typeEffectiveness[move.type][defenderType];
  });
  damage = Math.floor(damage * effectiveness);
  
  // Apply random factor (85-100%)
  const randomFactor = Math.floor(Math.random() * 16) + 85;
  damage = Math.floor(damage * (randomFactor / 100));
  
  // Ensure minimum 1 damage if hit is not ineffective
  return effectiveness === 0 ? 0 : Math.max(1, damage);
};

// Check if a move hits based on accuracy
export const doesMoveHit = (move: Move): boolean => {
  // If the move never misses (like Swift)
  if (move.effect?.includes('Never misses')) {
    return true;
  }
  
  // Regular accuracy check
  const random = Math.floor(Math.random() * 100) + 1;
  return random <= move.accuracy;
};

// Determine which Pokemon attacks first based on speed and move priority
export const determineAttackOrder = (
  playerOne: Player,
  playerTwo: Player,
  playerOneMove?: Move,
  playerTwoMove?: Move
): 'playerOne' | 'playerTwo' => {
  const pokemonOne = playerOne.team[playerOne.activePokemonIndex];
  const pokemonTwo = playerTwo.team[playerTwo.activePokemonIndex];
  
  // Handle priority moves like Quick Attack
  const oneHasPriority = playerOneMove?.effect?.includes('User attacks first') || false;
  const twoHasPriority = playerTwoMove?.effect?.includes('User attacks first') || false;
  
  if (oneHasPriority && !twoHasPriority) {
    return 'playerOne';
  } else if (!oneHasPriority && twoHasPriority) {
    return 'playerTwo';
  }
  
  // If no priority moves or both have priority, compare speed
  if (pokemonOne.speed > pokemonTwo.speed) {
    return 'playerOne';
  } else if (pokemonTwo.speed > pokemonOne.speed) {
    return 'playerTwo';
  } else {
    // If speeds are equal, randomly decide
    return Math.random() < 0.5 ? 'playerOne' : 'playerTwo';
  }
};

// Check if a player has any Pokemon that can still battle
export const hasUsablePokemon = (player: Player): boolean => {
  return player.team.some(pokemon => pokemon.currentHp > 0);
};

// Get a description of the attack effectiveness
export const getEffectivenessMessage = (effectiveness: number): string => {
  if (effectiveness === 0) {
    return "It had no effect...";
  } else if (effectiveness < 1) {
    return "It's not very effective...";
  } else if (effectiveness > 1) {
    return "It's super effective!";
  }
  return "";
};

// Format the battle log message for an attack
export const formatAttackMessage = (
  attackerName: string,
  defenderName: string,
  move: Move,
  damage: number,
  effectiveness: number,
  didHit: boolean
): string => {
  if (!didHit) {
    return `${attackerName}'s ${move.name} missed!`;
  }
  
  let message = `${attackerName} used ${move.name}!`;
  
  // Add effectiveness message
  const effectivenessMsg = getEffectivenessMessage(effectiveness);
  if (effectivenessMsg) {
    message += ` ${effectivenessMsg}`;
  }
  
  // Add damage message if not a status move
  if (damage > 0) {
    message += ` ${defenderName} took ${damage} damage!`;
  }
  
  // Add status effect message if applicable
  if (move.category === 'Status' && move.effect) {
    message += ` ${move.effect}!`;
  }
  
  return message;
};

// Get the next available Pokemon index for a player
export const getNextAvailablePokemon = (player: Player): number | null => {
  const index = player.team.findIndex((pokemon, idx) => 
    pokemon.currentHp > 0 && idx !== player.activePokemonIndex
  );
  
  return index !== -1 ? index : null;
};

// Deep clone a player object to avoid reference issues
export const clonePlayer = (player: Player): Player => {
  return JSON.parse(JSON.stringify(player));
};
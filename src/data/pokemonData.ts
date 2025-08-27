import { Pokemon, PokemonType, Move } from '../types';

// Define move database
const moveDatabase: Record<string, Move> = {
  tackle: {
    name: 'Tackle',
    type: 'Normal',
    power: 40,
    accuracy: 100,
    pp: 35,
    currentPp: 35,
    category: 'Physical',
  },
  growl: {
    name: 'Growl',
    type: 'Normal',
    power: 0,
    accuracy: 100,
    pp: 40,
    currentPp: 40,
    category: 'Status',
    effect: 'Lowers opponent\'s Attack',
  },
  vineWhip: {
    name: 'Vine Whip',
    type: 'Grass',
    power: 45,
    accuracy: 100,
    pp: 25,
    currentPp: 25,
    category: 'Physical',
  },
  ember: {
    name: 'Ember',
    type: 'Fire',
    power: 40,
    accuracy: 100,
    pp: 25,
    currentPp: 25,
    category: 'Special',
    effect: 'May burn opponent',
  },
  waterGun: {
    name: 'Water Gun',
    type: 'Water',
    power: 40,
    accuracy: 100,
    pp: 25,
    currentPp: 25,
    category: 'Special',
  },
  thunderShock: {
    name: 'Thunder Shock',
    type: 'Electric',
    power: 40,
    accuracy: 100,
    pp: 30,
    currentPp: 30,
    category: 'Special',
    effect: 'May paralyze opponent',
  },
  scratch: {
    name: 'Scratch',
    type: 'Normal',
    power: 40,
    accuracy: 100,
    pp: 35,
    currentPp: 35,
    category: 'Physical',
  },
  quickAttack: {
    name: 'Quick Attack',
    type: 'Normal',
    power: 40,
    accuracy: 100,
    pp: 30,
    currentPp: 30,
    category: 'Physical',
    effect: 'User attacks first',
  },
  razorLeaf: {
    name: 'Razor Leaf',
    type: 'Grass',
    power: 55,
    accuracy: 95,
    pp: 25,
    currentPp: 25,
    category: 'Physical',
    effect: 'High critical hit ratio',
  },
  flamethrower: {
    name: 'Flamethrower',
    type: 'Fire',
    power: 90,
    accuracy: 100,
    pp: 15,
    currentPp: 15,
    category: 'Special',
    effect: 'May burn opponent',
  },
  hydroPump: {
    name: 'Hydro Pump',
    type: 'Water',
    power: 110,
    accuracy: 80,
    pp: 5,
    currentPp: 5,
    category: 'Special',
  },
  thunderbolt: {
    name: 'Thunderbolt',
    type: 'Electric',
    power: 90,
    accuracy: 100,
    pp: 15,
    currentPp: 15,
    category: 'Special',
    effect: 'May paralyze opponent',
  },
  psychic: {
    name: 'Psychic',
    type: 'Psychic',
    power: 90,
    accuracy: 100,
    pp: 10,
    currentPp: 10,
    category: 'Special',
    effect: 'May lower opponent\'s Special Defense',
  },
  confusion: {
    name: 'Confusion',
    type: 'Psychic',
    power: 50,
    accuracy: 100,
    pp: 25,
    currentPp: 25,
    category: 'Special',
    effect: 'May confuse opponent',
  },
  swift: {
    name: 'Swift',
    type: 'Normal',
    power: 60,
    accuracy: 100,
    pp: 20,
    currentPp: 20,
    category: 'Special',
    effect: 'Never misses',
  },
  hyperBeam: {
    name: 'Hyper Beam',
    type: 'Normal',
    power: 150,
    accuracy: 90,
    pp: 5,
    currentPp: 5,
    category: 'Special',
    effect: 'User must recharge next turn',
  },
};

// Create Pokemon database
export const pokemonDatabase: Pokemon[] = [
  {
    id: 1,
    name: 'Bulbasaur',
    types: ['Grass', 'Poison'],
    hp: 45,
    currentHp: 45,
    attack: 49,
    defense: 49,
    specialAttack: 65,
    specialDefense: 65,
    speed: 45,
    moves: [
      moveDatabase.tackle,
      moveDatabase.growl,
      moveDatabase.vineWhip,
      moveDatabase.razorLeaf,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png',
    },
    description: 'A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.',
  },
  {
    id: 2,
    name: 'Ivysaur',
    types: ['Grass', 'Poison'],
    hp: 60,
    currentHp: 60,
    attack: 62,
    defense: 63,
    specialAttack: 80,
    specialDefense: 80,
    speed: 60,
    moves: [
      moveDatabase.tackle,
      moveDatabase.vineWhip,
      moveDatabase.razorLeaf,
      moveDatabase.growl,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/2.png',
    },
    description: 'When the bulb on its back grows large, it appears to lose the ability to stand on its hind legs.',
  },
  {
    id: 4,
    name: 'Charmander',
    types: ['Fire'],
    hp: 39,
    currentHp: 39,
    attack: 52,
    defense: 43,
    specialAttack: 60,
    specialDefense: 50,
    speed: 65,
    moves: [
      moveDatabase.scratch,
      moveDatabase.growl,
      moveDatabase.ember,
      moveDatabase.flamethrower,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/4.png',
    },
    description: 'Obviously prefers hot places. When it rains, steam is said to spout from the tip of its tail.',
  },
  {
    id: 5,
    name: 'Charmeleon',
    types: ['Fire'],
    hp: 58,
    currentHp: 58,
    attack: 64,
    defense: 58,
    specialAttack: 80,
    specialDefense: 65,
    speed: 80,
    moves: [
      moveDatabase.scratch,
      moveDatabase.ember,
      moveDatabase.flamethrower,
      moveDatabase.quickAttack,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/5.png',
    },
    description: 'When it swings its burning tail, it elevates the temperature to unbearably high levels.',
  },
  {
    id: 7,
    name: 'Squirtle',
    types: ['Water'],
    hp: 44,
    currentHp: 44,
    attack: 48,
    defense: 65,
    specialAttack: 50,
    specialDefense: 64,
    speed: 43,
    moves: [
      moveDatabase.tackle,
      moveDatabase.waterGun,
      moveDatabase.hydroPump,
      moveDatabase.growl,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/7.png',
    },
    description: 'After birth, its back swells and hardens into a shell. Powerfully sprays foam from its mouth.',
  },
  {
    id: 8,
    name: 'Wartortle',
    types: ['Water'],
    hp: 59,
    currentHp: 59,
    attack: 63,
    defense: 80,
    specialAttack: 65,
    specialDefense: 80,
    speed: 58,
    moves: [
      moveDatabase.tackle,
      moveDatabase.waterGun,
      moveDatabase.hydroPump,
      moveDatabase.quickAttack,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/8.png',
    },
    description: 'Often hides in water to stalk unwary prey. For swimming fast, it moves its ears to maintain balance.',
  },
  {
    id: 25,
    name: 'Pikachu',
    types: ['Electric'],
    hp: 35,
    currentHp: 35,
    attack: 55,
    defense: 40,
    specialAttack: 50,
    specialDefense: 50,
    speed: 90,
    moves: [
      moveDatabase.thunderShock,
      moveDatabase.quickAttack,
      moveDatabase.thunderbolt,
      moveDatabase.swift,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/25.png',
    },
    description: 'When several of these POKéMON gather, their electricity could build and cause lightning storms.',
  },
  {
    id: 63,
    name: 'Abra',
    types: ['Psychic'],
    hp: 25,
    currentHp: 25,
    attack: 20,
    defense: 15,
    specialAttack: 105,
    specialDefense: 55,
    speed: 90,
    moves: [
      moveDatabase.confusion,
      moveDatabase.psychic,
      moveDatabase.quickAttack,
      moveDatabase.swift,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/63.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/63.png',
    },
    description: 'Using its ability to read minds, it will identify impending danger and TELEPORT to safety.',
  },
  {
    id: 64,
    name: 'Kadabra',
    types: ['Psychic'],
    hp: 40,
    currentHp: 40,
    attack: 35,
    defense: 30,
    specialAttack: 120,
    specialDefense: 70,
    speed: 105,
    moves: [
      moveDatabase.confusion,
      moveDatabase.psychic,
      moveDatabase.quickAttack,
      moveDatabase.swift,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/64.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/64.png',
    },
    description: 'It emits special alpha waves from its body that induce headaches just by being close by.',
  },
  {
    id: 143,
    name: 'Snorlax',
    types: ['Normal'],
    hp: 160,
    currentHp: 160,
    attack: 110,
    defense: 65,
    specialAttack: 65,
    specialDefense: 110,
    speed: 30,
    moves: [
      moveDatabase.tackle,
      moveDatabase.hyperBeam,
      moveDatabase.quickAttack,
      moveDatabase.psychic,
    ],
    sprite: {
      front: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png',
      back: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/143.png',
    },
    description: 'Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful.',
  },
];

// Function to get a fresh copy of a Pokemon with reset stats
export const getNewPokemon = (id: number): Pokemon => {
  const pokemon = pokemonDatabase.find(p => p.id === id);
  if (!pokemon) {
    throw new Error(`Pokemon with id ${id} not found`);
  }
  
  // Create a deep copy to avoid modifying the original
  const newPokemon: Pokemon = JSON.parse(JSON.stringify(pokemon));
  newPokemon.currentHp = newPokemon.hp; // Reset HP to full
  newPokemon.moves.forEach(move => {
    move.currentPp = move.pp; // Reset PP
  });
  
  return newPokemon;
};

// Type effectiveness chart
export const typeEffectiveness: Record<PokemonType, Record<PokemonType, number>> = {
  Normal: {
    Normal: 1, Fire: 1, Water: 1, Electric: 1, Grass: 1, Ice: 1, Fighting: 1, 
    Poison: 1, Ground: 1, Flying: 1, Psychic: 1, Bug: 1, Rock: 0.5, Ghost: 0, Dragon: 1
  },
  Fire: {
    Normal: 1, Fire: 0.5, Water: 0.5, Electric: 1, Grass: 2, Ice: 2, Fighting: 1, 
    Poison: 1, Ground: 1, Flying: 1, Psychic: 1, Bug: 2, Rock: 0.5, Ghost: 1, Dragon: 0.5
  },
  Water: {
    Normal: 1, Fire: 2, Water: 0.5, Electric: 1, Grass: 0.5, Ice: 1, Fighting: 1, 
    Poison: 1, Ground: 2, Flying: 1, Psychic: 1, Bug: 1, Rock: 2, Ghost: 1, Dragon: 0.5
  },
  Electric: {
    Normal: 1, Fire: 1, Water: 2, Electric: 0.5, Grass: 0.5, Ice: 1, Fighting: 1, 
    Poison: 1, Ground: 0, Flying: 2, Psychic: 1, Bug: 1, Rock: 1, Ghost: 1, Dragon: 0.5
  },
  Grass: {
    Normal: 1, Fire: 0.5, Water: 2, Electric: 1, Grass: 0.5, Ice: 1, Fighting: 1, 
    Poison: 0.5, Ground: 2, Flying: 0.5, Psychic: 1, Bug: 0.5, Rock: 2, Ghost: 1, Dragon: 0.5
  },
  Ice: {
    Normal: 1, Fire: 0.5, Water: 0.5, Electric: 1, Grass: 2, Ice: 0.5, Fighting: 1, 
    Poison: 1, Ground: 2, Flying: 2, Psychic: 1, Bug: 1, Rock: 1, Ghost: 1, Dragon: 2
  },
  Fighting: {
    Normal: 2, Fire: 1, Water: 1, Electric: 1, Grass: 1, Ice: 2, Fighting: 1, 
    Poison: 0.5, Ground: 1, Flying: 0.5, Psychic: 0.5, Bug: 0.5, Rock: 2, Ghost: 0, Dragon: 1
  },
  Poison: {
    Normal: 1, Fire: 1, Water: 1, Electric: 1, Grass: 2, Ice: 1, Fighting: 1, 
    Poison: 0.5, Ground: 0.5, Flying: 1, Psychic: 1, Bug: 1, Rock: 0.5, Ghost: 0.5, Dragon: 1
  },
  Ground: {
    Normal: 1, Fire: 2, Water: 1, Electric: 2, Grass: 0.5, Ice: 1, Fighting: 1, 
    Poison: 2, Ground: 1, Flying: 0, Psychic: 1, Bug: 0.5, Rock: 2, Ghost: 1, Dragon: 1
  },
  Flying: {
    Normal: 1, Fire: 1, Water: 1, Electric: 0.5, Grass: 2, Ice: 1, Fighting: 2, 
    Poison: 1, Ground: 1, Flying: 1, Psychic: 1, Bug: 2, Rock: 0.5, Ghost: 1, Dragon: 1
  },
  Psychic: {
    Normal: 1, Fire: 1, Water: 1, Electric: 1, Grass: 1, Ice: 1, Fighting: 2, 
    Poison: 2, Ground: 1, Flying: 1, Psychic: 0.5, Bug: 1, Rock: 1, Ghost: 1, Dragon: 1
  },
  Bug: {
    Normal: 1, Fire: 0.5, Water: 1, Electric: 1, Grass: 2, Ice: 1, Fighting: 0.5, 
    Poison: 0.5, Ground: 1, Flying: 0.5, Psychic: 2, Bug: 1, Rock: 1, Ghost: 0.5, Dragon: 1
  },
  Rock: {
    Normal: 1, Fire: 2, Water: 1, Electric: 1, Grass: 1, Ice: 2, Fighting: 0.5, 
    Poison: 1, Ground: 0.5, Flying: 2, Psychic: 1, Bug: 2, Rock: 1, Ghost: 1, Dragon: 1
  },
  Ghost: {
    Normal: 0, Fire: 1, Water: 1, Electric: 1, Grass: 1, Ice: 1, Fighting: 1, 
    Poison: 1, Ground: 1, Flying: 1, Psychic: 2, Bug: 1, Rock: 1, Ghost: 2, Dragon: 1
  },
  Dragon: {
    Normal: 1, Fire: 1, Water: 1, Electric: 1, Grass: 1, Ice: 1, Fighting: 1, 
    Poison: 1, Ground: 1, Flying: 1, Psychic: 1, Bug: 1, Rock: 1, Ghost: 1, Dragon: 2
  }
};
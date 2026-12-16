/** View model consumed by the UI. Built from PokéAPI responses by the service layer. */

export interface PokemonStat {
  name: string;
  value: number;
}

export interface Evolution {
  id: number;
  name: string;
  sprite: string | null;
}

export interface Pokemon {
  id: number;
  name: string;
  /** National Pokédex number of the species (differs from `id` for alternate forms). */
  number: number;
  genus: string;
  description: string;
  isLegendary: boolean;
  isMythical: boolean;
  shape: string | null;
  types: string[];
  abilities: string[];
  heldItems: string[];
  /** Height in decimetres, as returned by the API. */
  height: number;
  /** Weight in hectograms, as returned by the API. */
  weight: number;
  stats: PokemonStat[];
  moves: string[];
  games: string[];
  artwork: { normal: string | null; shiny: string | null };
  sprites: string[];
  evolutions: Evolution[];
}

/** Minimal data persisted for a favorite. */
export interface FavoritePokemon {
  id: number;
  name: string;
  sprite: string | null;
}

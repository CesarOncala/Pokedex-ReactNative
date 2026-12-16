/**
 * Subset of the PokéAPI v2 response models used by the app.
 * Only the fields we actually read are typed.
 */

export interface NamedApiResource {
  name: string;
  url: string;
}

export interface NamedApiResourceList {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedApiResource[];
}

/** Sprite trees are deeply nested and vary by generation, so leaves are typed loosely. */
export interface SpriteTree {
  [key: string]: string | null | SpriteTree;
}

export interface PokemonSprites extends SpriteTree {
  front_default: string | null;
  other: SpriteTree & {
    home?: { front_default: string | null; front_shiny?: string | null };
    dream_world?: { front_default: string | null };
  };
}

export interface ApiPokemon {
  id: number;
  name: string;
  is_default: boolean;
  height: number;
  weight: number;
  order: number;
  species: NamedApiResource;
  types: { slot: number; type: NamedApiResource }[];
  abilities: { ability: NamedApiResource; is_hidden: boolean; slot: number }[];
  game_indices: { game_index: number; version: NamedApiResource }[];
  moves: { move: NamedApiResource }[];
  stats: { base_stat: number; effort: number; stat: NamedApiResource }[];
  held_items: { item: NamedApiResource }[];
  sprites: PokemonSprites;
}

export interface Genus {
  genus: string;
  language: NamedApiResource;
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: NamedApiResource;
  version?: NamedApiResource;
}

export interface ApiPokemonSpecies {
  id: number;
  name: string;
  order: number;
  is_legendary: boolean;
  is_mythical: boolean;
  shape: NamedApiResource | null;
  genera: Genus[];
  flavor_text_entries: FlavorTextEntry[];
  evolution_chain: { url: string } | null;
}

export interface ChainLink {
  species: NamedApiResource;
  evolves_to: ChainLink[];
}

export interface ApiEvolutionChain {
  id: number;
  chain: ChainLink;
}

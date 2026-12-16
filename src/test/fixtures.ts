import type {
  ApiEvolutionChain,
  ApiPokemon,
  ApiPokemonSpecies,
  ChainLink,
  NamedApiResource,
} from '../api/types';
import type { Pokemon } from '../domain/pokemon';

const API = 'https://pokeapi.co/api/v2';

const resource = (name: string, url = `${API}/x/${name}/`): NamedApiResource => ({ name, url });
const speciesResource = (name: string, id: number) =>
  resource(name, `${API}/pokemon-species/${id}/`);

const sprite = (path: string) => `https://sprites.test/${path}.png`;

export function apiPokemon(overrides: Partial<ApiPokemon> & { id: number; name: string }) {
  const { id, name } = overrides;
  const pokemon: ApiPokemon = {
    is_default: true,
    height: 15,
    weight: 680,
    order: id,
    species: speciesResource(name, id),
    types: [{ slot: 1, type: resource('fire') }],
    abilities: [
      { ability: resource('flame-body'), is_hidden: false, slot: 1 },
      { ability: resource('vital-spirit'), is_hidden: true, slot: 3 },
    ],
    game_indices: [
      { game_index: 1, version: resource('platinum') },
      { game_index: 1, version: resource('diamond') },
    ],
    moves: [{ move: resource('thunder-punch') }, { move: resource('fire-punch') }],
    stats: [
      { base_stat: 75, effort: 0, stat: resource('hp') },
      { base_stat: 95, effort: 0, stat: resource('attack') },
    ],
    held_items: [{ item: resource('magmarizer') }],
    sprites: {
      front_default: sprite(`${id}`),
      back_default: sprite(`back/${id}`),
      front_shiny: sprite(`shiny/${id}`),
      back_shiny: sprite(`back/shiny/${id}`),
      other: {
        home: { front_default: sprite(`home/${id}`), front_shiny: sprite(`home/shiny/${id}`) },
        dream_world: { front_default: null },
      },
    },
    ...overrides,
  };
  return pokemon;
}

export function apiSpecies(
  overrides: Partial<ApiPokemonSpecies> & { id: number; name: string },
): ApiPokemonSpecies {
  return {
    order: overrides.id,
    is_legendary: false,
    is_mythical: false,
    shape: resource('upright'),
    genera: [
      { genus: 'Pokémon Explosion', language: resource('fr') },
      { genus: 'Blast Pokémon', language: resource('en') },
    ],
    flavor_text_entries: [
      { flavor_text: 'Il projette des boules de feu.', language: resource('fr') },
      {
        flavor_text: 'It blasts fireballs\nof over 3,600 degrees\fF from its arms.',
        language: resource('en'),
      },
    ],
    evolution_chain: { url: `${API}/evolution-chain/1/` },
    ...overrides,
  };
}

export function apiEvolutionChain(...line: [string, number][]): ApiEvolutionChain {
  const [first, ...rest] = line;
  if (!first) {
    throw new Error('An evolution chain needs at least one species');
  }
  const build = ([name, id]: [string, number], next: [string, number][]): ChainLink => ({
    species: speciesResource(name, id),
    evolves_to: next.length ? [build(next[0]!, next.slice(1))] : [],
  });
  return { id: 1, chain: build(first, rest) };
}

/** A fully built view model, for component tests. */
export function pokemonViewModel(overrides: Partial<Pokemon> = {}): Pokemon {
  return {
    id: 467,
    name: 'magmortar',
    number: 467,
    genus: 'Blast Pokémon',
    description: 'It blasts fireballs of over 3,600 degrees F from its arms.',
    isLegendary: false,
    isMythical: false,
    shape: 'upright',
    types: ['fire'],
    abilities: ['flame-body', 'vital-spirit'],
    heldItems: ['magmarizer'],
    height: 16,
    weight: 680,
    stats: [
      { name: 'hp', value: 75 },
      { name: 'attack', value: 95 },
    ],
    moves: ['fire-punch', 'thunder-punch'],
    games: ['diamond', 'platinum'],
    artwork: { normal: sprite('home/467'), shiny: sprite('home/shiny/467') },
    sprites: [sprite('467'), sprite('back/467')],
    evolutions: [
      { id: 126, name: 'magmar', sprite: sprite('home/126') },
      { id: 467, name: 'magmortar', sprite: sprite('home/467') },
    ],
    ...overrides,
  };
}

/** Builds a `fetch` mock that serves the given url -> body map and 404s everything else. */
export function mockFetch(routes: Record<string, unknown>) {
  return jest.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url in routes) {
      return { ok: true, status: 200, json: async () => routes[url] } as Response;
    }
    return { ok: false, status: 404, json: async () => ({}) } as Response;
  });
}

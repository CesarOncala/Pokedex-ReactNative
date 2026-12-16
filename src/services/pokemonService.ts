import { createCachedFetchJson, type FetchJson } from '../api/httpClient';
import type {
  ApiEvolutionChain,
  ApiPokemon,
  ApiPokemonSpecies,
  NamedApiResourceList,
} from '../api/types';
import {
  collectSpriteUrls,
  flattenEvolutionChain,
  idFromResourceUrl,
  selectArtwork,
  selectDescription,
  selectGenus,
  sortFrontSpritesFirst,
  toResourceKey,
} from '../domain/helpers';
import type { Evolution, Pokemon } from '../domain/pokemon';

export const POKE_API_URL = 'https://pokeapi.co/api/v2';

/** Large enough to return every Pokémon in a single page. */
const ALL_POKEMON_LIMIT = 100000;

const byName = (a: string, b: string) => a.localeCompare(b);

export interface PokemonService {
  getPokemon: (query: string | number) => Promise<Pokemon>;
  getPokemonNames: () => Promise<string[]>;
}

export function createPokemonService(fetchJson: FetchJson): PokemonService {
  const getEvolutions = async (species: ApiPokemonSpecies): Promise<Evolution[]> => {
    if (!species.evolution_chain) {
      return [];
    }
    const { chain } = await fetchJson<ApiEvolutionChain>(species.evolution_chain.url);

    return Promise.all(
      flattenEvolutionChain(chain).map(async ({ name, url }) => {
        // The species id is also the id of its default Pokémon form.
        const id = idFromResourceUrl(url);
        try {
          const pokemon = await fetchJson<ApiPokemon>(`${POKE_API_URL}/pokemon/${id}`);
          return { id, name, sprite: selectArtwork(pokemon.sprites).normal };
        } catch {
          // A missing sprite should not hide the whole evolution line.
          return { id, name, sprite: null };
        }
      }),
    );
  };

  const getPokemon = async (query: string | number): Promise<Pokemon> => {
    const pokemon = await fetchJson<ApiPokemon>(`${POKE_API_URL}/pokemon/${toResourceKey(query)}`);
    const species = await fetchJson<ApiPokemonSpecies>(pokemon.species.url);
    // Alternate forms (megas, regional variants...) share the species chain but are not part of it.
    const evolutions = pokemon.is_default ? await getEvolutions(species) : [];

    return {
      id: pokemon.id,
      name: pokemon.name,
      number: species.id,
      genus: selectGenus(species.genera),
      description: selectDescription(species.flavor_text_entries),
      isLegendary: species.is_legendary,
      isMythical: species.is_mythical,
      shape: species.shape?.name ?? null,
      types: pokemon.types.map(({ type }) => type.name),
      abilities: pokemon.abilities.map(({ ability }) => ability.name),
      heldItems: pokemon.held_items.map(({ item }) => item.name),
      height: pokemon.height,
      weight: pokemon.weight,
      stats: pokemon.stats.map(({ stat, base_stat }) => ({ name: stat.name, value: base_stat })),
      moves: pokemon.moves.map(({ move }) => move.name).sort(byName),
      games: pokemon.game_indices.map(({ version }) => version.name).sort(byName),
      artwork: selectArtwork(pokemon.sprites),
      sprites: sortFrontSpritesFirst(collectSpriteUrls(pokemon.sprites)),
      evolutions,
    };
  };

  const getPokemonNames = async (): Promise<string[]> => {
    const list = await fetchJson<NamedApiResourceList>(
      `${POKE_API_URL}/pokemon?limit=${ALL_POKEMON_LIMIT}`,
    );
    return list.results.map(({ name }) => name);
  };

  return { getPokemon, getPokemonNames };
}

/** Default app-wide instance backed by `fetch` with an in-memory cache. */
export const pokemonService = createPokemonService(createCachedFetchJson().fetchJson);

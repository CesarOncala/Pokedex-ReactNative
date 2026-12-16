import { createCachedFetchJson, HttpError } from '../../api/httpClient';
import { apiEvolutionChain, apiPokemon, apiSpecies, mockFetch } from '../../test/fixtures';
import { createPokemonService, POKE_API_URL } from '../pokemonService';

const pokemonUrl = (key: string | number) => `${POKE_API_URL}/pokemon/${key}`;
const speciesUrl = (id: number) => `${POKE_API_URL}/pokemon-species/${id}/`;
const chainUrl = `${POKE_API_URL}/evolution-chain/1/`;

function setup(routes: Record<string, unknown>) {
  const fetchImpl = mockFetch(routes);
  const service = createPokemonService(createCachedFetchJson(fetchImpl).fetchJson);
  return { fetchImpl, service };
}

const magmar = apiPokemon({ id: 126, name: 'magmar' });
const magmortar = apiPokemon({ id: 467, name: 'magmortar' });
const magmortarRoutes = {
  [pokemonUrl('magmortar')]: magmortar,
  [speciesUrl(467)]: apiSpecies({ id: 467, name: 'magmortar' }),
  [chainUrl]: apiEvolutionChain(['magby', 240], ['magmar', 126], ['magmortar', 467]),
  [pokemonUrl(126)]: magmar,
  [pokemonUrl(467)]: magmortar,
  // magby (240) is intentionally missing to exercise the sprite fallback.
};

describe('pokemonService.getPokemon', () => {
  it('maps the API responses into the view model', async () => {
    const { service } = setup(magmortarRoutes);

    const pokemon = await service.getPokemon('  Magmortar ');

    expect(pokemon).toMatchObject({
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
      height: 15,
      weight: 680,
      stats: [
        { name: 'hp', value: 75 },
        { name: 'attack', value: 95 },
      ],
      moves: ['fire-punch', 'thunder-punch'],
      games: ['diamond', 'platinum'],
      artwork: {
        normal: 'https://sprites.test/home/467.png',
        shiny: 'https://sprites.test/home/shiny/467.png',
      },
    });
    expect(pokemon.sprites.at(-1)).toContain('back');
    expect(pokemon.sprites[0]).not.toContain('back');
  });

  it('builds the evolution line, tolerating evolutions that fail to load', async () => {
    const { service } = setup(magmortarRoutes);

    const { evolutions } = await service.getPokemon('magmortar');

    expect(evolutions).toEqual([
      { id: 240, name: 'magby', sprite: null },
      { id: 126, name: 'magmar', sprite: 'https://sprites.test/home/126.png' },
      { id: 467, name: 'magmortar', sprite: 'https://sprites.test/home/467.png' },
    ]);
  });

  it('skips evolutions for alternate forms and species without a chain', async () => {
    const mega = apiPokemon({
      id: 10034,
      name: 'charizard-mega-x',
      is_default: false,
      species: { name: 'charizard', url: speciesUrl(6) },
    });
    const { service, fetchImpl } = setup({
      [pokemonUrl('charizard-mega-x')]: mega,
      [speciesUrl(6)]: apiSpecies({ id: 6, name: 'charizard' }),
      [pokemonUrl('unown')]: apiPokemon({ id: 201, name: 'unown' }),
      [speciesUrl(201)]: apiSpecies({ id: 201, name: 'unown', evolution_chain: null }),
    });

    await expect(service.getPokemon('charizard-mega-x')).resolves.toMatchObject({
      number: 6,
      evolutions: [],
    });
    await expect(service.getPokemon('unown')).resolves.toMatchObject({ evolutions: [] });
    expect(fetchImpl).not.toHaveBeenCalledWith(chainUrl, expect.anything());
  });

  it('caches responses, retrying only requests that failed', async () => {
    const { service, fetchImpl } = setup(magmortarRoutes);

    await service.getPokemon('magmortar');
    await service.getPokemon('magmortar');

    const urls = fetchImpl.mock.calls.map(([url]) => String(url));
    const repeated = urls.filter((url, index) => urls.indexOf(url) !== index);
    expect(urls.filter((url) => url === speciesUrl(467))).toHaveLength(1);
    expect(repeated).toEqual([pokemonUrl(240)]);
  });

  it('rejects with an HttpError for unknown Pokémon', async () => {
    const { service } = setup({});

    await expect(service.getPokemon('missingno')).rejects.toBeInstanceOf(HttpError);
  });
});

describe('pokemonService.getPokemonNames', () => {
  it('loads every name with a single request', async () => {
    const { service, fetchImpl } = setup({
      [`${POKE_API_URL}/pokemon?limit=100000`]: {
        count: 2,
        next: null,
        previous: null,
        results: [
          { name: 'bulbasaur', url: pokemonUrl(1) },
          { name: 'ivysaur', url: pokemonUrl(2) },
        ],
      },
    });

    await expect(service.getPokemonNames()).resolves.toEqual(['bulbasaur', 'ivysaur']);
    await service.getPokemonNames();
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});

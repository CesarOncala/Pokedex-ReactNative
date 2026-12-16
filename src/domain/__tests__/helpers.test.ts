import type { PokemonSprites } from '../../api/types';
import { apiEvolutionChain } from '../../test/fixtures';
import {
  capitalize,
  cleanFlavorText,
  collectSpriteUrls,
  filterSuggestions,
  findExactMatch,
  flattenEvolutionChain,
  formatHeight,
  formatWeight,
  idFromResourceUrl,
  selectArtwork,
  selectDescription,
  selectGenus,
  sortFrontSpritesFirst,
  toResourceKey,
} from '../helpers';

const lang = (name: string) => ({ name, url: `https://pokeapi.co/api/v2/language/${name}/` });

describe('capitalize', () => {
  it('uppercases only the first letter', () => {
    expect(capitalize('special-attack')).toBe('Special-attack');
    expect(capitalize('')).toBe('');
  });
});

describe('toResourceKey', () => {
  it('normalizes names and ids for the API', () => {
    expect(toResourceKey('  Mr Mime ')).toBe('mr-mime');
    expect(toResourceKey('Pikachu')).toBe('pikachu');
    expect(toResourceKey(467)).toBe('467');
  });
});

describe('idFromResourceUrl', () => {
  it('reads the trailing id with or without slash', () => {
    expect(idFromResourceUrl('https://pokeapi.co/api/v2/pokemon-species/25/')).toBe(25);
    expect(idFromResourceUrl('https://pokeapi.co/api/v2/pokemon-species/133')).toBe(133);
  });

  it('throws for urls without an id', () => {
    expect(() => idFromResourceUrl('https://pokeapi.co/api/v2/pokemon/')).toThrow();
  });
});

describe('collectSpriteUrls', () => {
  const tree = {
    front_default: 'a/front.png',
    back_default: null,
    other: { home: { front_default: 'home/front.png', front_shiny: 'home/shiny/front.png' } },
    versions: { 'generation-i': { 'red-blue': { front_default: 'gen1/front.png' } } },
  };

  it('walks nested objects in key order and skips nulls', () => {
    expect(collectSpriteUrls(tree)).toEqual([
      'a/front.png',
      'home/front.png',
      'home/shiny/front.png',
      'gen1/front.png',
    ]);
  });

  it('filters by fragment', () => {
    expect(collectSpriteUrls(tree, 'shiny')).toEqual(['home/shiny/front.png']);
  });
});

describe('sortFrontSpritesFirst', () => {
  it('moves back sprites to the end keeping relative order', () => {
    expect(sortFrontSpritesFirst(['back/1', 'f1', 'back/2', 'f2'])).toEqual([
      'f1',
      'f2',
      'back/1',
      'back/2',
    ]);
  });
});

describe('selectArtwork', () => {
  const base = (other: PokemonSprites['other'], extra: Partial<PokemonSprites> = {}) =>
    ({ front_default: 'default.png', other, ...extra }) as PokemonSprites;

  it('prefers the HOME render and the HOME shiny', () => {
    const sprites = base(
      { home: { front_default: 'home/1.png', front_shiny: 'home/shiny/1.png' } },
      { front_shiny: 'shiny/1.png' },
    );
    expect(selectArtwork(sprites)).toEqual({ normal: 'home/1.png', shiny: 'home/shiny/1.png' });
  });

  it('falls back to Dream World, then the default sprite', () => {
    expect(selectArtwork(base({ dream_world: { front_default: 'dw.svg' } })).normal).toBe('dw.svg');
    expect(selectArtwork(base({ home: { front_default: null } })).normal).toBe('default.png');
  });

  it('uses any sprite when the usual ones are missing', () => {
    const sprites = base({ showdown: { front_default: 'showdown.gif' } }, { front_default: null });
    expect(selectArtwork(sprites).normal).toBe('showdown.gif');
  });

  it('picks a front shiny when there is no HOME shiny, and null when none exists', () => {
    const sprites = base({}, { back_shiny: 'back/shiny/1.png', front_shiny: 'shiny/1.png' });
    expect(selectArtwork(sprites).shiny).toBe('shiny/1.png');
    expect(selectArtwork(base({})).shiny).toBeNull();
  });
});

describe('flattenEvolutionChain', () => {
  it('flattens a linear chain', () => {
    const { chain } = apiEvolutionChain(['charmander', 4], ['charmeleon', 5], ['charizard', 6]);
    expect(flattenEvolutionChain(chain).map(({ name }) => name)).toEqual([
      'charmander',
      'charmeleon',
      'charizard',
    ]);
  });

  it('flattens branches depth-first', () => {
    const species = (name: string) => ({ name, url: `x/${name}/` });
    const chain = {
      species: species('eevee'),
      evolves_to: [
        { species: species('vaporeon'), evolves_to: [] },
        {
          species: species('gloom'),
          evolves_to: [{ species: species('vileplume'), evolves_to: [] }],
        },
        { species: species('jolteon'), evolves_to: [] },
      ],
    };
    expect(flattenEvolutionChain(chain).map(({ name }) => name)).toEqual([
      'eevee',
      'vaporeon',
      'gloom',
      'vileplume',
      'jolteon',
    ]);
  });
});

describe('selectGenus', () => {
  const genera = [
    { genus: 'Pokémon Souris', language: lang('fr') },
    { genus: 'Mouse Pokémon', language: lang('en') },
  ];

  it('selects by language name instead of index', () => {
    expect(selectGenus(genera)).toBe('Mouse Pokémon');
    expect(selectGenus(genera, 'fr')).toBe('Pokémon Souris');
  });

  it('falls back to the first entry, then to an empty string', () => {
    expect(selectGenus(genera, 'ja')).toBe('Pokémon Souris');
    expect(selectGenus([])).toBe('');
  });
});

describe('cleanFlavorText / selectDescription', () => {
  it('removes game line breaks, form feeds and soft hyphens', () => {
    expect(cleanFlavorText('When several\nof these\fPOKéMON  gather,­\nthey')).toBe(
      'When several of these POKéMON gather,they',
    );
  });

  it('selects the English entry', () => {
    const entries = [
      { flavor_text: 'Quand plusieurs', language: lang('fr') },
      { flavor_text: 'It stores\nelectricity.', language: lang('en') },
    ];
    expect(selectDescription(entries)).toBe('It stores electricity.');
    expect(selectDescription([])).toBe('');
  });
});

describe('formatHeight / formatWeight', () => {
  it('converts API units to metric', () => {
    expect(formatHeight(16)).toBe('1.6 m');
    expect(formatWeight(680)).toBe('68.0 kg');
  });
});

describe('filterSuggestions', () => {
  const names = ['Charmander', 'Charmeleon', 'Charizard', 'Chimchar', 'Charjabug', 'Charcadet'];

  it('matches anywhere in the name, ignoring case', () => {
    expect(filterSuggestions(names, 'CHAR', 10)).toEqual(names);
    expect(filterSuggestions(names, 'mchar', 10)).toEqual(['Chimchar']);
  });

  it('limits the number of results', () => {
    expect(filterSuggestions(names, 'char', 5)).toHaveLength(5);
  });

  it('returns nothing for blank input', () => {
    expect(filterSuggestions(names, '   ', 5)).toEqual([]);
  });
});

describe('findExactMatch', () => {
  it('finds the option equal to the query ignoring case and spaces', () => {
    expect(findExactMatch(['Mew', 'Mewtwo'], ' mew ')).toBe('Mew');
    expect(findExactMatch(['Mew', 'Mewtwo'], 'me')).toBeUndefined();
    expect(findExactMatch(['Mew'], '')).toBeUndefined();
  });
});

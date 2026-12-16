import type {
  ChainLink,
  FlavorTextEntry,
  Genus,
  NamedApiResource,
  PokemonSprites,
  SpriteTree,
} from '../api/types';

export const DEFAULT_LANGUAGE = 'en';

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Normalizes user input into a PokéAPI resource identifier ("Mr. Mime " -> "mr.-mime"). */
export function toResourceKey(query: string | number): string {
  return String(query).trim().toLowerCase().replace(/\s+/g, '-');
}

/** Extracts the numeric id from a resource url such as `.../pokemon-species/25/`. */
export function idFromResourceUrl(url: string): number {
  const match = /\/(\d+)\/?$/.exec(url);
  if (!match) {
    throw new Error(`Could not extract an id from "${url}"`);
  }
  return Number(match[1]);
}

/**
 * Walks a (nested) sprite tree and returns every non-null url, in key order.
 * When `contains` is given, only urls including that fragment are returned.
 */
export function collectSpriteUrls(tree: SpriteTree, contains = ''): string[] {
  const urls: string[] = [];
  const visit = (node: SpriteTree) => {
    for (const value of Object.values(node)) {
      if (typeof value === 'string') {
        urls.push(value);
      } else if (value !== null && typeof value === 'object') {
        visit(value);
      }
    }
  };
  visit(tree);
  return contains ? urls.filter((url) => url.includes(contains)) : urls;
}

const isBackSprite = (url: string) => url.includes('back');

/** Front-facing sprites first, back sprites last; relative order is preserved. */
export function sortFrontSpritesFirst(urls: string[]): string[] {
  return [...urls.filter((url) => !isBackSprite(url)), ...urls.filter(isBackSprite)];
}

/**
 * Picks the main artwork: HOME render, then Dream World, then the default sprite,
 * then any sprite. The shiny variant prefers the HOME render, then any front shiny.
 */
export function selectArtwork(sprites: PokemonSprites): {
  normal: string | null;
  shiny: string | null;
} {
  const normal =
    sprites.other?.home?.front_default ??
    sprites.other?.dream_world?.front_default ??
    sprites.front_default ??
    collectSpriteUrls(sprites)[0] ??
    null;

  const shinies = collectSpriteUrls(sprites, 'shiny');
  const shiny =
    shinies.find((url) => url.includes('home/')) ??
    shinies.find((url) => !isBackSprite(url)) ??
    null;

  return { normal, shiny };
}

/** Flattens an evolution chain depth-first, starting with the base species. */
export function flattenEvolutionChain(chain: ChainLink): NamedApiResource[] {
  return [chain.species, ...chain.evolves_to.flatMap(flattenEvolutionChain)];
}

function byLanguage<T extends { language: NamedApiResource }>(
  entries: readonly T[],
  language: string,
): T | undefined {
  return entries.find((entry) => entry.language.name === language) ?? entries[0];
}

export function selectGenus(genera: readonly Genus[], language = DEFAULT_LANGUAGE): string {
  return byLanguage(genera, language)?.genus ?? '';
}

/** Flavor texts come with hard line breaks, form feeds and soft hyphens from the games. */
export function cleanFlavorText(text: string): string {
  return text
    .replace(/­\n/g, '')
    .replace(/[\n\f\r­]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function selectDescription(
  entries: readonly FlavorTextEntry[],
  language = DEFAULT_LANGUAGE,
): string {
  const entry = byLanguage(entries, language);
  return entry ? cleanFlavorText(entry.flavor_text) : '';
}

/** Decimetres -> "1.5 m" */
export function formatHeight(decimetres: number): string {
  return `${(decimetres / 10).toFixed(1)} m`;
}

/** Hectograms -> "68.0 kg" */
export function formatWeight(hectograms: number): string {
  return `${(hectograms / 10).toFixed(1)} kg`;
}

/** Case-insensitive "contains" match, limited to `max` results. */
export function filterSuggestions(
  options: readonly string[],
  query: string,
  max: number,
): string[] {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return [];
  }
  const matches: string[] = [];
  for (const option of options) {
    if (option.toLowerCase().includes(needle)) {
      matches.push(option);
      if (matches.length === max) {
        break;
      }
    }
  }
  return matches;
}

/** Returns the option equal to `query` (ignoring case/surrounding spaces), if any. */
export function findExactMatch(options: readonly string[], query: string): string | undefined {
  const needle = query.trim().toLowerCase();
  return needle ? options.find((option) => option.toLowerCase() === needle) : undefined;
}

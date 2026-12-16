import { useEffect, useState } from 'react';

import { capitalize } from '../domain/helpers';
import { pokemonService, type PokemonService } from '../services/pokemonService';

/** Loads (once, cached by the service) the display names used by the search autocomplete. */
export function usePokemonNames(
  service: Pick<PokemonService, 'getPokemonNames'> = pokemonService,
): { names: string[]; error: string | null } {
  const [names, setNames] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const result = await service.getPokemonNames();
        if (!ignore) {
          setNames(result.map(capitalize));
        }
      } catch {
        if (!ignore) {
          setError('Could not load the Pokémon list for suggestions.');
        }
      }
    };

    void load();
    return () => {
      ignore = true;
    };
  }, [service]);

  return { names, error };
}

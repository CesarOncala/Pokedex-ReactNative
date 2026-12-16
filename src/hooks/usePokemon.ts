import { useCallback, useEffect, useRef, useState } from 'react';

import { HttpError } from '../api/httpClient';
import type { Pokemon } from '../domain/pokemon';
import { pokemonService, type PokemonService } from '../services/pokemonService';

export interface PokemonState {
  pokemon: Pokemon | undefined;
  isLoading: boolean;
  error: string | null;
}

export function describeLoadError(query: string | number, error: unknown): string {
  if (error instanceof HttpError && error.status === 404) {
    return `Pokémon "${query}" not found.`;
  }
  return 'Could not load the Pokémon. Check your connection and try again.';
}

/**
 * Loads a Pokémon by name or id. Only the latest request wins: responses that arrive
 * after a newer selection (or after unmount) are ignored. On failure the previously
 * loaded Pokémon is kept and `error` is set.
 *
 * `service` must be referentially stable (module constant or memoized).
 */
export function usePokemon(
  initialQuery: string | number,
  service: Pick<PokemonService, 'getPokemon'> = pokemonService,
): PokemonState & { selectPokemon: (query: string | number) => Promise<void> } {
  const [state, setState] = useState<PokemonState>({
    pokemon: undefined,
    isLoading: true,
    error: null,
  });
  const latestRequest = useRef(0);

  const selectPokemon = useCallback(
    async (query: string | number) => {
      const requestId = ++latestRequest.current;
      setState((previous) => ({ ...previous, isLoading: true, error: null }));
      try {
        const pokemon = await service.getPokemon(query);
        if (requestId === latestRequest.current) {
          setState({ pokemon, isLoading: false, error: null });
        }
      } catch (error) {
        if (requestId === latestRequest.current) {
          setState((previous) => ({
            ...previous,
            isLoading: false,
            error: describeLoadError(query, error),
          }));
        }
      }
    },
    [service],
  );

  useEffect(() => {
    void selectPokemon(initialQuery);
    return () => {
      // Invalidate whatever is still in flight.
      latestRequest.current += 1;
    };
  }, [initialQuery, selectPokemon]);

  return { ...state, selectPokemon };
}

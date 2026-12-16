import { act, renderHook, waitFor } from '@testing-library/react-native';

import { HttpError } from '../../api/httpClient';
import type { Pokemon } from '../../domain/pokemon';
import { pokemonViewModel } from '../../test/fixtures';
import { describeLoadError, usePokemon } from '../usePokemon';

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('usePokemon', () => {
  it('ignores responses that arrive after a newer selection', async () => {
    const slow = deferred<Pokemon>();
    const initial = pokemonViewModel();
    const fast = pokemonViewModel({ id: 25, name: 'pikachu' });
    const getPokemon = jest.fn((query: string | number) =>
      query === 'slow' ? slow.promise : Promise.resolve(query === 467 ? initial : fast),
    );
    const service = { getPokemon };

    const { result } = await renderHook(() => usePokemon(467, service));
    await waitFor(() => expect(result.current.pokemon?.name).toBe('magmortar'));

    let slowRequest!: Promise<void>;
    await act(async () => {
      slowRequest = result.current.selectPokemon('slow');
    });
    await act(() => result.current.selectPokemon('pikachu'));
    await act(async () => {
      slow.resolve(pokemonViewModel({ id: 1, name: 'bulbasaur' }));
      await slowRequest;
    });

    expect(result.current.pokemon?.name).toBe('pikachu');
    expect(result.current.isLoading).toBe(false);
  });

  it('keeps the previous Pokémon and exposes an error on failure', async () => {
    const getPokemon = jest.fn(async (query: string | number) => {
      if (query === 467) return pokemonViewModel();
      throw new HttpError(404, 'x');
    });
    const service = { getPokemon };

    const { result } = await renderHook(() => usePokemon(467, service));
    await waitFor(() => expect(result.current.pokemon).toBeDefined());

    await act(() => result.current.selectPokemon('missingno'));

    expect(result.current.pokemon?.name).toBe('magmortar');
    expect(result.current.error).toBe('Pokémon "missingno" not found.');
  });
});

describe('describeLoadError', () => {
  it('distinguishes not found from other failures', () => {
    expect(describeLoadError('x', new HttpError(404, 'u'))).toMatch(/not found/);
    expect(describeLoadError('x', new HttpError(500, 'u'))).toMatch(/Could not load/);
    expect(describeLoadError('x', new TypeError('Network request failed'))).toMatch(
      /Could not load/,
    );
  });
});

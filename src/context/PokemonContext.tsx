import { createContext, useContext, type PropsWithChildren } from 'react';

import { usePokemon } from '../hooks/usePokemon';

export const INITIAL_POKEMON = 467;

type PokemonContextValue = ReturnType<typeof usePokemon>;

const PokemonContext = createContext<PokemonContextValue | null>(null);

export function PokemonProvider({
  children,
  initialQuery = INITIAL_POKEMON,
}: PropsWithChildren<{ initialQuery?: string | number }>) {
  const value = usePokemon(initialQuery);
  return <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>;
}

export function usePokemonContext(): PokemonContextValue {
  const context = useContext(PokemonContext);
  if (!context) {
    throw new Error('usePokemonContext must be used inside <PokemonProvider>');
  }
  return context;
}

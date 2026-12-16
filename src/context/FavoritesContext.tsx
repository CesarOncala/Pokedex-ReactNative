import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import type { FavoritePokemon } from '../domain/pokemon';

export const FAVORITES_STORAGE_KEY = '@pokedex/favorites';

interface FavoritesContextValue {
  favorites: FavoritePokemon[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (pokemon: FavoritePokemon) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function parseFavorites(raw: string | null): FavoritePokemon[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FavoritePokemon[]) : [];
  } catch {
    return [];
  }
}

/** Favorites persisted on the device with AsyncStorage (localStorage on web). */
export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favorites, setFavorites] = useState<FavoritePokemon[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let ignore = false;
    AsyncStorage.getItem(FAVORITES_STORAGE_KEY)
      .then((raw) => {
        if (!ignore) {
          setFavorites(parseFavorites(raw));
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (!ignore) {
          setIsHydrated(true);
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (isHydrated) {
      AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites)).catch(() => undefined);
    }
  }, [favorites, isHydrated]);

  const isFavorite = useCallback(
    (id: number) => favorites.some((favorite) => favorite.id === id),
    [favorites],
  );

  const toggleFavorite = useCallback((pokemon: FavoritePokemon) => {
    setFavorites((current) =>
      current.some((favorite) => favorite.id === pokemon.id)
        ? current.filter((favorite) => favorite.id !== pokemon.id)
        : [...current, pokemon],
    );
  }, []);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite }),
    [favorites, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return context;
}

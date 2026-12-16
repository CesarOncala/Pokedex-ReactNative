import { StyleSheet, Text } from 'react-native';

import { usePokemonContext } from '../../context/PokemonContext';
import { usePokemonNames } from '../../hooks/usePokemonNames';
import { palette } from '../../theme';
import { Autocomplete } from '../Autocomplete/Autocomplete';

export function SearchPokemon() {
  const { selectPokemon, error } = usePokemonContext();
  const { names, error: namesError } = usePokemonNames();
  const message = error ?? namesError;

  return (
    <>
      <Autocomplete
        options={names}
        icon="pokeball"
        onSelect={(name) => void selectPokemon(name)}
        placeholder="Search Pokémon"
      />
      {message && (
        <Text accessibilityRole="alert" style={styles.error}>
          {message}
        </Text>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  error: {
    color: palette.error,
    backgroundColor: palette.card,
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});

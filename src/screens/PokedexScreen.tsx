import { ScrollView, StyleSheet, View } from 'react-native';

import { PokeCard } from '../components/PokeCard/PokeCard';
import { SearchPokemon } from '../components/SearchPokemon/SearchPokemon';
import { palette } from '../theme';

export function PokedexScreen() {
  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <View style={styles.background}>
        <SearchPokemon />
        <PokeCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: palette.background,
  },
  background: {
    backgroundColor: palette.background,
    position: 'relative',
  },
});

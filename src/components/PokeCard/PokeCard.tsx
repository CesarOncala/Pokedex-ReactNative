import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Card } from 'react-native-paper';

import { usePokemonContext } from '../../context/PokemonContext';
import { palette } from '../../theme';
import { Body } from './Body/Body';
import { Footer } from './Footer/Footer';
import { Header } from './Header/Header';

export function PokeCard() {
  const { pokemon, selectPokemon } = usePokemonContext();

  if (!pokemon) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={palette.white} accessibilityLabel="Loading Pokémon" />
      </View>
    );
  }

  return (
    <View>
      <Card style={styles.layout}>
        <Header pokemon={pokemon} />
        <Card.Content>
          <Body pokemon={pokemon} />
          <Footer pokemon={pokemon} onSelectEvolution={(id) => void selectPokemon(id)} />
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  layout: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: palette.card,
  },
  loading: {
    paddingVertical: 48,
  },
});

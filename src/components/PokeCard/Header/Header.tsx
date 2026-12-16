import { useState } from 'react';
import { Alert, Image, Platform, Pressable, Text, View } from 'react-native';
import { Avatar, Card, Checkbox, RadioButton } from 'react-native-paper';

import { useFavorites } from '../../../context/FavoritesContext';
import type { Pokemon } from '../../../domain/pokemon';
import { palette } from '../../../theme';
import { styles } from './styles';

type Variant = 'normal' | 'shiny';

const AUTHOR_MESSAGE = 'César Henrique Alves Oncala \nEu vou vencer! 😄';

function showAuthor() {
  // Alert.alert is a no-op on react-native-web.
  if (Platform.OS === 'web') {
    window.alert(AUTHOR_MESSAGE);
  } else {
    Alert.alert(AUTHOR_MESSAGE);
  }
}

const radioTheme = { colors: { text: palette.white } };

export function Header({ pokemon }: { pokemon: Pokemon }) {
  const [variant, setVariant] = useState<Variant>('normal');
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);

  const artwork = pokemon.artwork[variant] ?? pokemon.artwork.normal;

  return (
    <>
      <Card.Title
        title={pokemon.name.toUpperCase()}
        subtitle={pokemon.genus}
        titleStyle={styles.value}
        subtitleStyle={styles.value}
        right={() => <Text style={styles.number}> #{pokemon.number} </Text>}
        left={() => (
          <Pressable onPress={showAuthor} accessibilityLabel="About the author">
            <Avatar.Icon icon="pokeball" size={40} color={palette.white} style={styles.avatar} />
          </Pressable>
        )}
      />

      <View style={styles.favorite}>
        <Text style={styles.value}>Mark as Favorite</Text>
        <Checkbox
          status={favorite ? 'checked' : 'indeterminate'}
          uncheckedColor={palette.muted}
          testID="favorite-checkbox"
          onPress={() =>
            toggleFavorite({ id: pokemon.id, name: pokemon.name, sprite: pokemon.artwork.normal })
          }
        />
      </View>

      {artwork && (
        <Image style={styles.sprite} source={{ uri: artwork }} accessibilityLabel={pokemon.name} />
      )}

      <View style={styles.variants}>
        {(['normal', 'shiny'] as const).map((option) => (
          <View key={option} style={styles.radioBtn}>
            <Text style={styles.value}> {option === 'normal' ? 'Normal' : 'Shiny'} </Text>
            <RadioButton
              theme={radioTheme}
              value={option}
              status={variant === option ? 'checked' : 'unchecked'}
              onPress={() => setVariant(option)}
            />
          </View>
        ))}
      </View>
    </>
  );
}

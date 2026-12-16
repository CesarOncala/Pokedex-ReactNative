import { FlatList, StyleSheet } from 'react-native';
import { Avatar, IconButton, List } from 'react-native-paper';

import { EmptyState } from '../components/EmptyState/EmptyState';
import { useFavorites } from '../context/FavoritesContext';
import { usePokemonContext } from '../context/PokemonContext';
import { capitalize } from '../domain/helpers';
import { palette } from '../theme';

const listTheme = { colors: { text: palette.white } };

/** Lists the favorite Pokémon; tapping one opens it in the Pokédex tab. */
export function FavoritesScreen({ onOpenPokemon }: { onOpenPokemon: () => void }) {
  const { favorites, toggleFavorite } = useFavorites();
  const { selectPokemon } = usePokemonContext();

  if (favorites.length === 0) {
    return (
      <EmptyState
        icon="star"
        title="Favorites"
        message={'No favorites yet.\nUse "Mark as Favorite" on a Pokémon card.'}
      />
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={favorites}
      keyExtractor={(favorite) => String(favorite.id)}
      renderItem={({ item }) => (
        <List.Item
          theme={listTheme}
          style={styles.item}
          title={capitalize(item.name)}
          description={`#${item.id}`}
          onPress={() => {
            void selectPokemon(item.id);
            onOpenPokemon();
          }}
          left={(props) =>
            item.sprite ? (
              <Avatar.Image
                {...props}
                size={56}
                source={{ uri: item.sprite }}
                style={styles.avatar}
              />
            ) : (
              <List.Icon {...props} icon="pokeball" />
            )
          }
          right={() => (
            <IconButton
              icon="star"
              iconColor={palette.white}
              containerColor="transparent"
              accessibilityLabel={`Remove ${capitalize(item.name)} from favorites`}
              onPress={() => toggleFavorite(item)}
            />
          )}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: palette.background },
  item: {
    backgroundColor: palette.card,
    borderRadius: 15,
    marginHorizontal: 12,
    marginTop: 12,
  },
  avatar: { backgroundColor: palette.background },
});

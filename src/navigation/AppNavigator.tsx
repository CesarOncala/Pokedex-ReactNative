import { useState } from 'react';
import { BottomNavigation } from 'react-native-paper';

import { ComingSoonScreen } from '../screens/ComingSoonScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { PokedexScreen } from '../screens/PokedexScreen';
import { navigationBarTheme } from '../theme';

const routes = [
  { key: 'pokedex', testID: 'tab-pokedex', title: 'Pokédex', focusedIcon: 'pokeball' },
  { key: 'favorites', testID: 'tab-favorites', title: 'Favorites', focusedIcon: 'star' },
  { key: 'teams', testID: 'tab-teams', title: 'Teams', focusedIcon: 'account-group' },
  { key: 'trainer', testID: 'tab-trainer', title: 'Trainer', focusedIcon: 'account' },
];

type RouteKey = 'pokedex' | 'favorites' | 'teams' | 'trainer';

export function AppNavigator() {
  const [index, setIndex] = useState(0);

  const renderScene = ({
    route,
    jumpTo,
  }: {
    route: { key: string };
    jumpTo: (key: string) => void;
  }) => {
    switch (route.key as RouteKey) {
      case 'pokedex':
        return <PokedexScreen />;
      case 'favorites':
        return <FavoritesScreen onOpenPokemon={() => jumpTo('pokedex')} />;
      case 'teams':
        return <ComingSoonScreen title="Teams" icon="account-group" />;
      case 'trainer':
        return <ComingSoonScreen title="Trainer" icon="account" />;
      default:
        return null;
    }
  };

  return (
    <BottomNavigation
      theme={navigationBarTheme}
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
}

import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { FavoritesProvider } from './src/context/FavoritesContext';
import { PokemonProvider } from './src/context/PokemonContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { appTheme, palette } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={appTheme}>
        <FavoritesProvider>
          <PokemonProvider>
            {/* Only the top edge: the bottom navigation bar handles the bottom inset itself. */}
            <SafeAreaView style={styles.root} edges={['top']}>
              <AppNavigator />
            </SafeAreaView>
          </PokemonProvider>
        </FavoritesProvider>
        <StatusBar style="light" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.card },
});

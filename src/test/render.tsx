import { render } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { PaperProvider } from 'react-native-paper';

import { FavoritesProvider } from '../context/FavoritesContext';
import { PokemonProvider } from '../context/PokemonContext';
import { appTheme } from '../theme';

export function renderWithPaper(ui: ReactElement) {
  return render(<PaperProvider theme={appTheme}>{ui}</PaperProvider>);
}

/** Renders `ui` with the same providers as the app. */
export function renderWithProviders(ui: ReactElement) {
  return renderWithPaper(
    <FavoritesProvider>
      <PokemonProvider>{ui}</PokemonProvider>
    </FavoritesProvider>,
  );
}

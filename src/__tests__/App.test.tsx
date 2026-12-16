import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import App from '../../App';
import { FAVORITES_STORAGE_KEY } from '../context/FavoritesContext';
import { pokemonService } from '../services/pokemonService';
import { pokemonViewModel } from '../test/fixtures';

jest.mock('../services/pokemonService', () => ({
  pokemonService: { getPokemon: jest.fn(), getPokemonNames: jest.fn() },
}));

const service = jest.mocked(pokemonService);
const magmortar = pokemonViewModel();

/** The tab bar ignores touches until it has been measured, which never happens in Jest. */
async function pressTab(key: string) {
  await fireEvent(screen.getByTestId('bottom-navigation-bar-content'), 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: 390, height: 56 } },
  });
  await fireEvent.press(screen.getByTestId(`tab-${key}`));
}

beforeEach(async () => {
  await AsyncStorage.clear();
  service.getPokemonNames.mockResolvedValue(['magmortar']);
  service.getPokemon.mockResolvedValue(magmortar);
});

describe('App', () => {
  it('renders the four tabs and the coming soon screens', async () => {
    await render(<App />);
    await screen.findByText('MAGMORTAR');

    for (const tab of ['Pokédex', 'Favorites', 'Teams', 'Trainer']) {
      expect(screen.getAllByText(tab).length).toBeGreaterThan(0);
    }

    await pressTab('teams');
    expect(await screen.findByText('Coming soon')).toBeOnTheScreen();
  });

  it('marks a favorite, persists it and lists it in the Favorites tab', async () => {
    await render(<App />);
    await screen.findByText('MAGMORTAR');

    await fireEvent.press(screen.getByTestId('favorite-checkbox'));

    await waitFor(async () => {
      const stored = JSON.parse((await AsyncStorage.getItem(FAVORITES_STORAGE_KEY)) ?? '[]');
      expect(stored).toEqual([{ id: 467, name: 'magmortar', sprite: magmortar.artwork.normal }]);
    });

    await pressTab('favorites');
    expect(await screen.findByText('Magmortar')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Remove Magmortar from favorites'));
    expect(await screen.findByText(/No favorites yet/)).toBeOnTheScreen();
  });

  it('restores favorites saved on a previous run', async () => {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify([{ id: 25, name: 'pikachu', sprite: null }]),
    );
    await render(<App />);
    await screen.findByText('MAGMORTAR');

    await pressTab('favorites');
    await fireEvent.press(await screen.findByText('Pikachu'));

    await waitFor(() => expect(service.getPokemon).toHaveBeenLastCalledWith(25));
  });
});

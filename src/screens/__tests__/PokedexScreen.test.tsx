import { fireEvent, screen } from '@testing-library/react-native';

import { HttpError } from '../../api/httpClient';
import { pokemonService } from '../../services/pokemonService';
import { pokemonViewModel } from '../../test/fixtures';
import { renderWithProviders } from '../../test/render';
import { PokedexScreen } from '../PokedexScreen';

jest.mock('../../services/pokemonService', () => ({
  pokemonService: { getPokemon: jest.fn(), getPokemonNames: jest.fn() },
}));

const service = jest.mocked(pokemonService);

const magmortar = pokemonViewModel();
const magmar = pokemonViewModel({
  id: 126,
  name: 'magmar',
  number: 126,
  genus: 'Spitfire Pokémon',
  evolutions: magmortar.evolutions,
});

beforeEach(() => {
  service.getPokemonNames.mockResolvedValue(['magmar', 'magmortar', 'magby']);
  service.getPokemon.mockImplementation(async (query) => {
    if (query === 467 || query === 'Magmortar') return magmortar;
    if (query === 126 || query === 'Magmar') return magmar;
    throw new HttpError(404, `pokemon/${query}`);
  });
});

describe('PokedexScreen', () => {
  it('loads Pokémon #467 on start and renders the card', async () => {
    await renderWithProviders(<PokedexScreen />);

    expect(await screen.findByText('MAGMORTAR')).toBeOnTheScreen();
    expect(service.getPokemon).toHaveBeenCalledWith(467);
    expect(screen.getByText('Blast Pokémon')).toBeOnTheScreen();
    expect(screen.getByText(/#467/)).toBeOnTheScreen();
    expect(screen.getByText('Fire')).toBeOnTheScreen();
    expect(screen.getByText(/Abilities: flame-body, vital-spirit/)).toBeOnTheScreen();
    expect(screen.getByText(/Height: 1\.6 m/)).toBeOnTheScreen();
    expect(screen.getByText(magmortar.description)).toBeOnTheScreen();
  });

  it('loads the Pokémon chosen in the autocomplete', async () => {
    await renderWithProviders(<PokedexScreen />);
    await screen.findByText('MAGMORTAR');

    await fireEvent.changeText(screen.getByPlaceholderText('Search Pokémon'), 'magm');
    await fireEvent.press(await screen.findByText('Magmar'));

    expect(await screen.findByText('MAGMAR')).toBeOnTheScreen();
    expect(screen.getByText('Spitfire Pokémon')).toBeOnTheScreen();
  });

  it('opens an evolution from the Evolutions section', async () => {
    await renderWithProviders(<PokedexScreen />);
    await screen.findByText('MAGMORTAR');

    await fireEvent.press(screen.getByText('Evolutions'));
    await fireEvent.press(screen.getByLabelText('Open Magmar'));

    expect(await screen.findByText('MAGMAR')).toBeOnTheScreen();
    expect(service.getPokemon).toHaveBeenLastCalledWith(126);
  });

  it('expands moves and games', async () => {
    await renderWithProviders(<PokedexScreen />);
    await screen.findByText('MAGMORTAR');

    await fireEvent.press(screen.getByText('Moves'));
    await fireEvent.press(screen.getByText('Games'));

    expect(screen.getByText(/fire-punch/)).toBeOnTheScreen();
    expect(screen.getByText(/platinum/)).toBeOnTheScreen();
  });

  it('shows an error and keeps the current Pokémon when loading fails', async () => {
    service.getPokemonNames.mockResolvedValue(['magmortar', 'missingno']);
    await renderWithProviders(<PokedexScreen />);
    await screen.findByText('MAGMORTAR');

    await fireEvent.changeText(screen.getByPlaceholderText('Search Pokémon'), 'missingno');

    expect(await screen.findByRole('alert')).toHaveTextContent('Pokémon "Missingno" not found.');
    expect(screen.getByText('MAGMORTAR')).toBeOnTheScreen();
  });

  it('shows a message when the name list cannot be loaded', async () => {
    service.getPokemonNames.mockRejectedValue(new Error('offline'));
    await renderWithProviders(<PokedexScreen />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/Pokémon list/);
  });
});

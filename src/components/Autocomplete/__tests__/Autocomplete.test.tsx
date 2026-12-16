import { fireEvent, screen } from '@testing-library/react-native';

import { renderWithPaper } from '../../../test/render';
import { Autocomplete } from '../Autocomplete';

const names = [
  'Charmander',
  'Charmeleon',
  'Charizard',
  'Chimchar',
  'Charjabug',
  'Charcadet',
  'Mew',
];

async function setup() {
  const onSelect = jest.fn();
  await renderWithPaper(
    <Autocomplete options={names} onSelect={onSelect} icon="pokeball" placeholder="Search" />,
  );
  const input = screen.getByPlaceholderText('Search');
  return { onSelect, input };
}

describe('Autocomplete', () => {
  it('shows no suggestions before typing', async () => {
    await setup();
    expect(screen.queryByText('Charmander')).toBeNull();
  });

  it('filters case-insensitively and shows at most 5 suggestions', async () => {
    const { input } = await setup();

    await fireEvent.changeText(input, 'CHAR');

    expect(screen.getByText('Charmander')).toBeOnTheScreen();
    expect(screen.getByText('Chimchar')).toBeOnTheScreen();
    expect(screen.queryByText('Charcadet')).toBeNull();
    expect(screen.queryByText('Mew')).toBeNull();
    expect(screen.getAllByText(/char/i)).toHaveLength(5);
  });

  it('selects a suggestion, fills the input and closes the list', async () => {
    const { input, onSelect } = await setup();

    await fireEvent.changeText(input, 'zard');
    await fireEvent.press(screen.getByText('Charizard'));

    expect(onSelect).toHaveBeenCalledWith('Charizard');
    expect(input).toHaveDisplayValue('Charizard');
    expect(screen.queryByText('Charizard')).toBeNull();
  });

  it('does not select partial names while typing', async () => {
    const { input, onSelect } = await setup();

    await fireEvent.changeText(input, 'cha');
    await fireEvent.changeText(input, 'char');

    expect(onSelect).not.toHaveBeenCalled();
  });

  it('selects when the text matches an option exactly', async () => {
    const { input, onSelect } = await setup();

    await fireEvent.changeText(input, 'mew');

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('Mew');
  });

  it('hides suggestions when the text is cleared', async () => {
    const { input } = await setup();

    await fireEvent.changeText(input, 'char');
    await fireEvent.changeText(input, '');

    expect(screen.queryByText('Charmander')).toBeNull();
  });
});

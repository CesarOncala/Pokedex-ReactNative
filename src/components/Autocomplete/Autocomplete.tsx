import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { List, TextInput } from 'react-native-paper';

import { filterSuggestions, findExactMatch } from '../../domain/helpers';
import { palette } from '../../theme';
import { styles } from './styles';

export const DEFAULT_MAX_SUGGESTIONS = 5;

const inputTheme = {
  colors: { text: palette.text, background: palette.background, placeholder: palette.text },
};

export interface AutocompleteProps {
  options: readonly string[];
  /** Called with the chosen option when a suggestion is pressed or the text matches an option exactly. */
  onSelect: (option: string) => void;
  icon: string;
  placeholder: string;
  maxSuggestions?: number;
}

export function Autocomplete({
  options,
  onSelect,
  icon,
  placeholder,
  maxSuggestions = DEFAULT_MAX_SUGGESTIONS,
}: AutocompleteProps) {
  const [text, setText] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(
    () => (showSuggestions ? filterSuggestions(options, text, maxSuggestions) : []),
    [options, text, maxSuggestions, showSuggestions],
  );

  const select = (option: string) => {
    setText(option);
    setShowSuggestions(false);
    onSelect(option);
  };

  const handleChangeText = (value: string) => {
    setText(value);
    setShowSuggestions(true);
    const match = findExactMatch(options, value);
    if (match) {
      onSelect(match);
    }
  };

  return (
    <View style={styles.background}>
      <TextInput
        theme={inputTheme}
        left={
          <TextInput.Icon
            icon="feature-search-outline"
            color={palette.white}
            containerColor="transparent"
          />
        }
        placeholder={placeholder}
        value={text}
        onChangeText={handleChangeText}
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel={placeholder}
      />

      {suggestions.map((option) => (
        <List.Item
          key={option}
          title={option}
          onPress={() => select(option)}
          left={(props) => <List.Icon {...props} icon={icon} />}
        />
      ))}
    </View>
  );
}

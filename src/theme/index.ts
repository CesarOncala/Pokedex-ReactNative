import { MD2LightTheme, type MD2Theme } from 'react-native-paper';

/** App palette (unchanged from the original design). */
export const palette = {
  background: '#1e1e1e',
  card: 'black',
  text: '#f0f0f0',
  white: 'white',
  muted: 'grey',
  error: '#ff8a80',
  searchBackground: '#f0f0f0',
} as const;

/**
 * The app was designed on react-native-paper v4 (Material Design 2) without a provider theme.
 * Paper v5 defaults to Material 3, so the MD2 theme is set explicitly to keep the same look.
 */
export const appTheme: MD2Theme = MD2LightTheme;

/** Override used by the bottom navigation bar: black bar with white icons. */
export const navigationBarTheme = {
  roundness: 2,
  colors: { primary: palette.card },
};

import { StyleSheet } from 'react-native';

import { palette } from '../../../theme';

export const styles = StyleSheet.create({
  elementGroup: {
    marginBottom: 12,
    borderRadius: 15,
    backgroundColor: palette.background,
    padding: 7,
    borderColor: palette.card,
    borderWidth: 3,
    flexGrow: 0.9,
    textAlign: 'center',
  },
  info_group: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    flexGrow: 1,
    alignSelf: 'stretch',
  },
  text: {
    color: palette.text,
    fontWeight: 'bold',
    textShadowRadius: 6,
    textShadowColor: palette.card,
    paddingLeft: 0,
  },
  value: {
    color: palette.text,
    marginLeft: 2,
    textShadowColor: palette.card,
    textShadowRadius: 6,
  },
  // Full row, so long texts wrap instead of overflowing the card (react-native-web).
  descriptionGroup: {
    width: '100%',
  },
  description: {
    textAlign: 'justify',
  },
  types: {
    display: 'flex',
    textAlign: 'center',
    marginBottom: 3,
    marginTop: 3,
  },
  type: {
    paddingTop: 0.5,
    paddingBottom: 1,
    paddingLeft: 8,
    paddingRight: 8,
    borderRadius: 12,
    marginLeft: 5,
    fontWeight: 'bold',
  },
});

const statColors = [
  'rgb(34,165,34)', // hp
  'rgb(173,40,62)', // attack
  'rgb(100,107,122)', // defense
  'rgb(16,70,185)', // special-attack
  'rgb(94,63,180)', // special-defense
  'rgb(21,114,131)', // speed
];

export const statStyles = statColors.map(
  (backgroundColor) =>
    StyleSheet.create({ stat: { backgroundColor, marginBottom: 7, borderRadius: 10 } }).stat,
);

const typeColors: Record<string, string> = {
  bug: '#b5c33a',
  grass: '#8cd36a',
  poison: '#b76ea4',
  fire: '#ff603f',
  dragon: '#8c7cec',
  flying: '#9aa8fa',
  water: '#3399ff',
  normal: '#b7b6a4',
  dark: '#8c6e5c',
  electric: '#ffcc33',
  psychic: '#ff6ea4',
  ground: '#e2c469',
  ice: '#7dd3fa',
  steel: '#b7b6c1',
  fairy: '#f1a8ec',
  rock: '#c5b679',
  fighting: '#c56e5c',
  ghost: '#7d7cc1',
};

/** Background color for a type badge; unknown types (e.g. "stellar") get no color, as before. */
export function typeColor(type: string) {
  const backgroundColor = typeColors[type];
  return backgroundColor ? { backgroundColor } : undefined;
}

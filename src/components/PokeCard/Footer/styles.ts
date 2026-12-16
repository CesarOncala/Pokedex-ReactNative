import { StyleSheet } from 'react-native';

import { palette } from '../../../theme';

export const styles = StyleSheet.create({
  evolutions_body: {
    display: 'flex',
    flexDirection: 'row',
    paddingLeft: 0,
    alignItems: 'center',
    backgroundColor: palette.background,
    justifyContent: 'center',
  },
  evolutions: {
    display: 'flex',
    flexDirection: 'column-reverse',
    backgroundColor: palette.background,
    marginBottom: 12,
    marginTop: 8,
    marginRight: 2,
  },
  base_evolution: {
    display: 'flex',
    borderColor: 'green',
    borderWidth: 2,
    flexDirection: 'column-reverse',
    backgroundColor: palette.background,
    marginBottom: 12,
    marginTop: 8,
  },
  evolution_sprite: { width: 100, height: 100, marginBottom: 5 },
  sprite: { width: 250, height: 250, marginRight: 3 },
  tags: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    flexGrow: 1,
  },
  move: {
    backgroundColor: palette.background,
    borderColor: palette.white,
    borderWidth: 3,
    fontSize: 14,
    fontWeight: 'bold',
    color: palette.white,
    marginRight: 10,
    padding: 3,
    margin: 3,
  },
  accordion: {
    backgroundColor: palette.background,
  },
  text: {
    color: palette.text,
    fontWeight: 'bold',
    textShadowRadius: 6,
    textShadowColor: palette.card,
  },
  sprites_body: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingLeft: 0,
  },
});

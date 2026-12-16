import { StyleSheet } from 'react-native';

import { palette } from '../../../theme';

export const styles = StyleSheet.create({
  radioBtn: { display: 'flex', alignItems: 'center', flexDirection: 'row', marginTop: 5 },
  variants: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  favorite: { display: 'flex', alignItems: 'flex-start', marginTop: 3, marginLeft: 18 },
  avatar: { backgroundColor: palette.card },
  number: {
    fontSize: 25,
    borderRadius: 5,
    marginRight: 12,
    backgroundColor: palette.muted,
    color: palette.white,
  },
  sprite: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    borderRadius: 45,
    shadowColor: palette.card,
  },
  value: {
    color: palette.text,
    marginLeft: 2,
    textShadowColor: palette.card,
    textShadowRadius: 6,
  },
});

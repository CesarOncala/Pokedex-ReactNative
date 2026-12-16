import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';

import { palette } from '../../theme';

export interface EmptyStateProps {
  icon: string;
  title: string;
  message: string;
}

/** Centered icon + text block used by empty and not-yet-implemented screens. */
export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Avatar.Icon icon={icon} size={72} color={palette.white} style={styles.icon} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.background,
    padding: 24,
  },
  icon: { backgroundColor: palette.card },
  title: {
    color: palette.text,
    fontSize: 22,
    fontWeight: 'bold',
    textShadowColor: palette.card,
    textShadowRadius: 6,
    marginTop: 16,
  },
  message: {
    color: palette.text,
    marginTop: 4,
    textAlign: 'center',
    textShadowColor: palette.card,
    textShadowRadius: 6,
  },
});

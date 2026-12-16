import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { capitalize, formatHeight, formatWeight } from '../../../domain/helpers';
import type { Pokemon } from '../../../domain/pokemon';
import { statStyles, styles, typeColor } from './styles';

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Text style={styles.value}>
      <Text style={styles.text}>{label}: </Text>
      {children}
    </Text>
  );
}

export function Body({ pokemon }: { pokemon: Pokemon }) {
  return (
    <View style={styles.info_group}>
      <View style={styles.elementGroup}>
        {pokemon.stats.map((stat, index) => (
          <Text key={stat.name} style={[styles.value, statStyles[index % statStyles.length]]}>
            <Text style={styles.text}> {capitalize(stat.name)} : </Text>
            {stat.value}
          </Text>
        ))}
      </View>

      <View style={styles.elementGroup}>
        <Text style={styles.value}>
          <Text style={[styles.text, styles.types]}> Types: </Text>
          {pokemon.types.map((type) => (
            <Text key={type} style={[styles.type, typeColor(type)]}>
              {capitalize(type)}
            </Text>
          ))}
        </Text>

        <Field label="Abilities">{pokemon.abilities.join(', ')}</Field>
        <Field label="Legendary">{String(pokemon.isLegendary)}</Field>
        <Field label="Mythical">{String(pokemon.isMythical)}</Field>
        <Field label="Shape">{pokemon.shape ?? '-'}</Field>
        <Field label="Height">{formatHeight(pokemon.height)}</Field>
        <Field label="Weight">{formatWeight(pokemon.weight)}</Field>
        {pokemon.heldItems.length > 0 && (
          <Field label="Held Items">{pokemon.heldItems.join(', ')}</Field>
        )}
      </View>

      {pokemon.description !== '' && (
        <View style={[styles.elementGroup, styles.descriptionGroup]}>
          <Text style={[styles.value, styles.description]}>{pokemon.description}</Text>
        </View>
      )}
    </View>
  );
}

import { useState, type ReactNode } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { List } from 'react-native-paper';

import { capitalize } from '../../../domain/helpers';
import type { Pokemon } from '../../../domain/pokemon';
import { palette } from '../../../theme';
import { styles } from './styles';

const accordionTheme = { colors: { text: palette.white } };

function Section({ title, children }: { title: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <List.Accordion
      title={title}
      theme={accordionTheme}
      style={styles.accordion}
      left={(props) => <List.Icon {...props} icon="pokeball" />}
      expanded={expanded}
      onPress={() => setExpanded((value) => !value)}
    >
      {children}
    </List.Accordion>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <View style={styles.tags}>
      {items.map((item) => (
        <Text key={item} style={styles.move}>
          {` ${item} `}
        </Text>
      ))}
    </View>
  );
}

export function Footer({
  pokemon,
  onSelectEvolution,
}: {
  pokemon: Pokemon;
  onSelectEvolution: (id: number) => void;
}) {
  return (
    <View>
      <Section title="Evolutions">
        <View style={styles.evolutions_body}>
          <ScrollView horizontal>
            {pokemon.evolutions.map((evolution) => (
              <TouchableOpacity
                key={evolution.id}
                accessibilityRole="button"
                accessibilityLabel={`Open ${capitalize(evolution.name)}`}
                onPress={() => onSelectEvolution(evolution.id)}
                style={evolution.id === pokemon.number ? styles.base_evolution : styles.evolutions}
              >
                <Text style={styles.text}> {capitalize(evolution.name)} </Text>
                {evolution.sprite && (
                  <Image style={styles.evolution_sprite} source={{ uri: evolution.sprite }} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Section>

      <Section title="Sprites">
        <View style={styles.sprites_body}>
          {pokemon.sprites.map((uri, index) => (
            // The same url can appear under several game versions.
            <Image key={`${index}-${uri}`} style={styles.sprite} source={{ uri }} />
          ))}
        </View>
      </Section>

      <Section title="Moves">
        <Tags items={pokemon.moves} />
      </Section>

      <Section title="Games">
        <Tags items={pokemon.games} />
      </Section>
    </View>
  );
}

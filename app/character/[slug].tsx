import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';

import { useCharacter } from '@/src/features/characters/use-character';

export default function CharacterDetailsScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { data, loading, error } = useCharacter(slug);

  const timelineLabels = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.timeline.map((point) => `${point.year}: ${point.label}`);
  }, [data]);

  if (loading) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.centerText}>Загрузка карточки...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.centerText}>Карточка недоступна: {error ?? 'не найдено'}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.poster}>
        <View style={styles.headerBar}>
          <Text style={styles.headerTitle}>{data.eraLabel}</Text>
        </View>
        <Image source={data.portraitUrl} contentFit="cover" style={styles.image} />
        <View style={styles.profileBlock}>
          <Text style={styles.name}>{data.title}</Text>
          <Text style={styles.years}>{data.years}</Text>
          <Text style={styles.description}>{data.shortDescription}</Text>
        </View>
        <View style={styles.metaRow}>
          {data.metadata.map((row) => (
            <View key={row.label} style={styles.metaCell}>
              <Text style={styles.metaLabel}>{row.label}</Text>
              <Text style={styles.metaValue}>{row.value}</Text>
            </View>
          ))}
        </View>
        <View style={styles.timeline}>
          <Text style={styles.timelineTitle}>Ключевые годы</Text>
          {timelineLabels.map((label) => (
            <Text style={styles.timelinePoint} key={label}>
              • {label}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#0f1012',
  },
  poster: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#191a1e',
    borderColor: '#2b2d33',
    borderWidth: 1,
  },
  headerBar: {
    backgroundColor: '#27282d',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  headerTitle: {
    color: '#ece8df',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  image: {
    width: '100%',
    height: 420,
    backgroundColor: '#25262b',
  },
  profileBlock: {
    padding: 14,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2b2d33',
  },
  name: {
    color: '#f4f1ea',
    fontSize: 32,
    fontWeight: '700',
  },
  years: {
    color: '#d4c19a',
    fontSize: 22,
    fontWeight: '700',
  },
  description: {
    color: '#d4d1cb',
    fontSize: 15,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderBottomWidth: 1,
    borderBottomColor: '#2b2d33',
  },
  metaCell: {
    width: '50%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRightWidth: 1,
    borderRightColor: '#2b2d33',
  },
  metaLabel: {
    color: '#a2a6af',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metaValue: {
    color: '#f3f0e8',
    fontSize: 15,
    marginTop: 2,
  },
  timeline: {
    padding: 14,
    gap: 6,
  },
  timelineTitle: {
    color: '#f0ece2',
    fontSize: 16,
    fontWeight: '700',
  },
  timelinePoint: {
    color: '#cbc5ba',
    fontSize: 14,
    lineHeight: 20,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f1012',
    paddingHorizontal: 20,
  },
  centerText: {
    color: '#ece8df',
    textAlign: 'center',
  },
});

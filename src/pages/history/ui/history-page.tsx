import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useSelectCharacter } from '@/src/features/select-character/model/use-select-character';
import { useHistoryScreenQuery } from '@/src/pages/history/model/use-history-screen-query';
import { HistoryLayout } from '@/src/widgets/history-layout/ui/history-layout';

export function HistoryPage() {
  const { data, loading, error } = useHistoryScreenQuery();
  const characters = data?.characters ?? [];
  const timeline = data?.timeline ?? null;

  const {
    selectedCharacter,
    selectedCharacterId,
    selectCharacter,
    selectPrevCharacter,
    selectNextCharacter,
  } = useSelectCharacter({
    characters,
    timeline,
  });

  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" />
        <Text style={styles.stateText}>Загрузка данных...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.stateTitle}>Не удалось загрузить данные</Text>
        <Text style={styles.stateText}>{error}</Text>
      </View>
    );
  }

  if (!timeline || !selectedCharacter || !characters.length) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.stateTitle}>Данные отсутствуют</Text>
        <Text style={styles.stateText}>Проверьте источник данных.</Text>
      </View>
    );
  }

  return (
    <HistoryLayout
      characters={characters}
      selectedCharacter={selectedCharacter}
      selectedCharacterId={selectedCharacterId}
      timeline={timeline}
      onSelectCharacter={(characterId) => selectCharacter(characterId)}
      onSelectPrevCharacter={selectPrevCharacter}
      onSelectNextCharacter={selectNextCharacter}
    />
  );
}

const styles = StyleSheet.create({
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 10,
    backgroundColor: '#101012',
  },
  stateTitle: {
    color: '#f4f1ea',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  stateText: {
    color: '#beb9af',
    fontSize: 14,
    textAlign: 'center',
  },
});

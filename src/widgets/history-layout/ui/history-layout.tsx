import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Character } from '@/src/entities/character/model/types';
import type { TimelineData } from '@/src/entities/timeline/model/types';
import { useSelectAchievement } from '@/src/features/select-achievement/model/use-select-achievement';

import { TimelineBar } from './timeline-bar';

type Props = {
  characters: Character[];
  selectedCharacter: Character;
  selectedCharacterId: string | null;
  timeline: TimelineData;
  onSelectCharacter: (characterId: string) => void;
  onSelectPrevCharacter: () => void;
  onSelectNextCharacter: () => void;
};

export function HistoryLayout({
  characters,
  selectedCharacter,
  selectedCharacterId,
  timeline,
  onSelectCharacter,
  onSelectPrevCharacter,
  onSelectNextCharacter,
}: Props) {
  const { selectedAchievementId, selectAchievement } = useSelectAchievement(
    selectedCharacter.achievements,
  );
  const selectedAchievement =
    selectedCharacter.achievements.find((item) => item.id === selectedAchievementId) ??
    selectedCharacter.achievements[0] ??
    null;

  const handleSelectAchievement = (achievementId: string) => {
    selectAchievement(achievementId);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.mainArea}>
        <View style={styles.leftPane}>
          <Text style={styles.leftTitle}>Достижения</Text>
          <Text style={styles.leftSubtitle}>{selectedCharacter.title}</Text>
          <ScrollView contentContainerStyle={styles.achievementsList}>
            {selectedCharacter.achievements.map((achievement) => {
              const active = achievement.id === selectedAchievementId;
              return (
                <Pressable
                  key={achievement.id}
                  onPress={() => handleSelectAchievement(achievement.id)}
                  style={[styles.achievementItem, active && styles.achievementItemActive]}>
                  <Text style={[styles.achievementTitle, active && styles.achievementTitleActive]}>
                    {achievement.title}
                  </Text>
                  <Text style={styles.achievementPeriod}>{achievement.periodLabel}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.rightPane}>
          <View style={styles.switcherRow}>
            <Pressable onPress={onSelectPrevCharacter} style={styles.switcherButton}>
              <Text style={styles.switcherButtonText}>◀</Text>
            </Pressable>
            <View style={styles.switcherInfo}>
              <Text style={styles.switcherName}>{selectedCharacter.title}</Text>
              <Text style={styles.switcherYears}>{selectedCharacter.years}</Text>
            </View>
            <Pressable onPress={onSelectNextCharacter} style={styles.switcherButton}>
              <Text style={styles.switcherButtonText}>▶</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.detailsScrollContent}>
            <View style={styles.heroBlock}>
              <Image source={selectedCharacter.portraitUrl} contentFit="cover" style={styles.image} />
              <View style={styles.heroInfo}>
                <Text style={styles.contextTitle}>Контекст</Text>
                <Text style={styles.contextBody}>{selectedCharacter.eraLabel}</Text>
                <Text style={styles.contextBody}>{selectedCharacter.shortDescription}</Text>
              </View>
            </View>

            {selectedAchievement ? (
              <View style={styles.achievementSection}>
                <Text style={styles.sectionTitle}>{selectedAchievement.title}</Text>
                <Text style={styles.sectionPeriod}>{selectedAchievement.periodLabel}</Text>
                <Text style={styles.sectionDescription}>{selectedAchievement.description}</Text>
                <View style={styles.metaGrid}>
                  {selectedCharacter.metadata.map((row) => (
                    <View key={row.label} style={styles.metaCell}>
                      <Text style={styles.metaLabel}>{row.label}</Text>
                      <Text style={styles.metaValue}>{row.value}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ) : (
              <View style={styles.achievementSection}>
                <Text style={styles.sectionTitle}>Нет достижений</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>

      <TimelineBar
        timeline={timeline}
        selectedCharacterId={selectedCharacterId}
        onSelectCharacter={onSelectCharacter}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0d0a08', paddingTop: 10, paddingHorizontal: 10 },
  mainArea: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#2f241c',
    backgroundColor: '#1c1511',
  },
  leftPane: {
    width: '20%',
    borderRightWidth: 1.5,
    borderRightColor: '#4d3a2f',
    paddingHorizontal: 10,
    paddingTop: 12,
    backgroundColor: '#3a2a22',
  },
  leftTitle: { color: '#f5ece0', fontSize: 21, fontWeight: '700' },
  leftSubtitle: { color: '#d4c0ac', fontSize: 13, marginTop: 4, marginBottom: 10 },
  achievementsList: { paddingBottom: 16, gap: 8 },
  achievementItem: {
    backgroundColor: '#4a3529',
    borderWidth: 1,
    borderColor: '#5d4738',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 10,
  },
  achievementItemActive: { borderColor: '#e2bb86', backgroundColor: '#5a4030' },
  achievementTitle: { color: '#f2e7da', fontSize: 13, fontWeight: '700' },
  achievementTitleActive: { color: '#ffe0b3' },
  achievementPeriod: { color: '#e0c3a2', fontSize: 11, marginTop: 2 },
  rightPane: { width: '80%', paddingHorizontal: 14, paddingTop: 10, backgroundColor: '#d9cbb8' },
  switcherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    gap: 8,
  },
  switcherButton: {
    borderWidth: 1,
    borderColor: '#7d6550',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: '#4b382c',
  },
  switcherButtonText: { color: '#f8e4cb', fontSize: 16, fontWeight: '700' },
  switcherInfo: { flex: 1, alignItems: 'center' },
  switcherName: { color: '#2b1f17', fontSize: 30, fontWeight: '700' },
  switcherYears: { color: '#4c382b', fontSize: 14, fontWeight: '700', marginTop: 2 },
  detailsScrollContent: { paddingBottom: 12, gap: 12 },
  heroBlock: { flexDirection: 'row', gap: 12 },
  image: {
    width: '44%',
    minHeight: 340,
    borderRadius: 10,
    backgroundColor: '#8d7a64',
    borderWidth: 1.5,
    borderColor: '#735e4b',
  },
  heroInfo: { flex: 1, gap: 8 },
  contextTitle: { color: '#2d2118', fontSize: 18, fontWeight: '700' },
  contextBody: { color: '#3d2d23', fontSize: 14, lineHeight: 20 },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#8e7760',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#d0bfaa',
  },
  metaCell: {
    width: '50%',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: '#8e7760',
  },
  metaLabel: { color: '#67503f', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.7 },
  metaValue: { color: '#2f2219', fontSize: 14, marginTop: 2 },
  achievementSection: {
    borderWidth: 1,
    borderColor: '#8a7259',
    borderRadius: 12,
    backgroundColor: '#efe4d5',
    padding: 14,
    gap: 6,
  },
  sectionTitle: { color: '#2b1f17', fontSize: 28, fontWeight: '700' },
  sectionPeriod: { color: '#5a4331', fontSize: 17, fontWeight: '600' },
  sectionDescription: { color: '#3c2d23', fontSize: 16, lineHeight: 24 },
});

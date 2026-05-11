import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { TimelineData } from '@/src/entities/timeline/model/types';

type Props = {
  timeline: TimelineData;
  selectedCharacterId: string | null;
  onSelectCharacter: (characterId: string) => void;
};

export function TimelineBar({ timeline, selectedCharacterId, onSelectCharacter }: Props) {
  const totalSpan = Math.max(1, timeline.toYear - timeline.fromYear);
  const selectedMarker = timeline.markers.find((marker) => marker.characterId === selectedCharacterId);
  const ticks = Array.from({ length: 13 }, (_, index) => index / 12);

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Линия времени</Text>
        <Text style={styles.headerActiveYear}>
          {selectedMarker ? `Год начала правления: ${selectedMarker.year}` : 'Выберите правителя'}
        </Text>
      </View>
      <View style={styles.railBox}>
        <View style={styles.railUnderlay} />
        <View style={styles.line} />
        {ticks.map((tick) => (
          <View key={tick} style={[styles.tick, { left: `${tick * 100}%` }]} />
        ))}
      </View>
      {timeline.markers.map((marker) => {
        const leftPercent = ((marker.year - timeline.fromYear) / totalSpan) * 100;
        const active = marker.characterId === selectedCharacterId;

        return (
          <Pressable
            key={marker.id}
            onPress={() => onSelectCharacter(marker.characterId)}
            style={[
              styles.markerWrap,
              {
                left: `${leftPercent}%`,
              },
            ]}>
            <View style={[styles.focusStem, active && styles.focusStemActive]} />
            <View style={[styles.markerHalo, active && styles.markerHaloActive]} />
            <View style={[styles.markerRing, active && styles.markerRingActive]} />
            <View style={[styles.marker, active && styles.markerActive]} />
            <Text style={[styles.markerLabel, active && styles.markerLabelActive]}>
              {marker.year}
            </Text>
          </Pressable>
        );
      })}
      <View style={styles.rangeRow}>
        <Text style={styles.rangeText}>{timeline.fromYear}</Text>
        <Text style={styles.rangeText}>{timeline.toYear}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 24,
    paddingTop: 13,
    paddingBottom: 12,
    backgroundColor: '#241911',
    borderTopWidth: 1.5,
    borderTopColor: '#5e4638',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerText: {
    color: '#ead5b7',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontWeight: '700',
  },
  headerActiveYear: {
    color: '#f0e1ce',
    fontSize: 11,
    fontWeight: '600',
  },
  railBox: {
    marginTop: 6,
    marginBottom: 34,
  },
  railUnderlay: {
    position: 'absolute',
    top: 0.5,
    left: 0,
    right: 0,
    height: 4,
    borderRadius: 99,
    backgroundColor: '#6d5949',
  },
  line: {
    height: 2,
    borderRadius: 99,
    backgroundColor: '#e3d4bf',
  },
  tick: {
    position: 'absolute',
    top: -3,
    width: 1,
    height: 9,
    backgroundColor: '#bca588',
    marginLeft: -0.5,
  },
  markerWrap: {
    position: 'absolute',
    top: 32,
    marginLeft: -10,
    alignItems: 'center',
  },
  focusStem: {
    position: 'absolute',
    top: -10,
    width: 1,
    height: 12,
    backgroundColor: '#8f755f',
  },
  focusStemActive: {
    backgroundColor: '#e2be90',
  },
  markerHalo: {
    position: 'absolute',
    top: -4,
    width: 26,
    height: 26,
    borderRadius: 26,
    backgroundColor: 'rgba(88, 67, 54, 0.3)',
  },
  markerHaloActive: {
    backgroundColor: 'rgba(227, 180, 120, 0.35)',
  },
  markerRing: {
    position: 'absolute',
    top: -1,
    width: 20,
    height: 20,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#5b4437',
  },
  markerRingActive: {
    borderColor: '#b77a43',
  },
  marker: {
    width: 14,
    height: 14,
    borderRadius: 14,
    backgroundColor: '#d8c3a1',
    borderWidth: 2,
    borderColor: '#654d3d',
  },
  markerActive: {
    backgroundColor: '#f5ddb7',
    borderColor: '#a0652f',
  },
  markerLabel: {
    marginTop: 8,
    color: '#c8b094',
    fontSize: 9,
    fontWeight: '500',
  },
  markerLabelActive: {
    color: '#ffe6bf',
    fontSize: 10,
    fontWeight: '700',
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  rangeText: {
    color: '#e2cfb4',
    fontSize: 12,
    fontWeight: '600',
  },
});

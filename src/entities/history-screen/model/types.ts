import type { Character } from '@/src/entities/character/model/types';
import type { TimelineData } from '@/src/entities/timeline/model/types';

export type HistoryScreenData = {
  characters: Character[];
  timeline: TimelineData;
};

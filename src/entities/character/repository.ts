import type { Character, HistoryScreenData } from './types';

export interface CharacterRepository {
  listCharacters(): Promise<Character[]>;
  getCharacterBySlug(slug: string): Promise<Character | null>;
  getHistoryScreenData(): Promise<HistoryScreenData>;
}

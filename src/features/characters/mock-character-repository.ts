import type { CharacterRepository } from '@/src/entities/character/repository';
import type { Character } from '@/src/entities/character/model/types';
import type { HistoryScreenData } from '@/src/entities/history-screen/model/types';
import { mockHistoryScreenData } from '@/src/mocks/history-screen-data';

function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export class MockCharacterRepository implements CharacterRepository {
  async listCharacters(): Promise<Character[]> {
    await sleep(350);
    return mockHistoryScreenData.characters;
  }

  async getCharacterBySlug(slug: string): Promise<Character | null> {
    await sleep(250);
    return mockHistoryScreenData.characters.find((item) => item.slug === slug) ?? null;
  }

  async getHistoryScreenData(): Promise<HistoryScreenData> {
    await sleep(350);
    return mockHistoryScreenData;
  }
}

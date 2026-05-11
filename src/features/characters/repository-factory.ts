import type { CharacterRepository } from '@/src/entities/character/repository';

import { DirectusCharacterRepository } from './directus-character-repository';
import { MockCharacterRepository } from './mock-character-repository';

const dataSource = process.env.EXPO_PUBLIC_DATA_SOURCE ?? 'mock';

export function createCharacterRepository(): CharacterRepository {
  if (dataSource === 'directus') {
    return new DirectusCharacterRepository();
  }
  return new MockCharacterRepository();
}

import { useEffect, useState } from 'react';

import type { Character } from '@/src/entities/character/types';

import { createCharacterRepository } from './repository-factory';

export function useCharacters() {
  const [data, setData] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const repository = createCharacterRepository();

    repository
      .listCharacters()
      .then((result) => {
        setData(result);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}

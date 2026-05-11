import { useEffect, useState } from 'react';

import type { Character } from '@/src/entities/character/types';

import { createCharacterRepository } from './repository-factory';

export function useCharacter(slug?: string) {
  const [data, setData] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setError('Missing character slug');
      setLoading(false);
      return;
    }

    const repository = createCharacterRepository();

    repository
      .getCharacterBySlug(slug)
      .then((result) => {
        if (!result) {
          setError('Character not found');
          return;
        }
        setData(result);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  return { data, loading, error };
}

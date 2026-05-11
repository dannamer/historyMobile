import { useEffect, useState } from 'react';

import type { HistoryScreenData } from '@/src/entities/history-screen/model/types';
import { createCharacterRepository } from '@/src/features/characters/repository-factory';

export function useHistoryScreenQuery() {
  const [data, setData] = useState<HistoryScreenData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const repository = createCharacterRepository();

    repository
      .getHistoryScreenData()
      .then(setData)
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

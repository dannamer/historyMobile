import { useEffect, useState } from 'react';

import type { CharacterAchievement } from '@/src/entities/character/model/types';

export function useSelectAchievement(achievements: CharacterAchievement[]) {
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedAchievementId(achievements[0]?.id ?? null);
  }, [achievements]);

  return {
    selectedAchievementId,
    selectAchievement: setSelectedAchievementId,
  };
}

import { useEffect, useMemo, useState } from 'react';

import type { Character } from '@/src/entities/character/model/types';
import type { TimelineData } from '@/src/entities/timeline/model/types';

type Params = {
  characters: Character[];
  timeline: TimelineData | null;
};

export function useSelectCharacter({ characters, timeline }: Params) {
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);

  useEffect(() => {
    if (!characters.length) {
      setSelectedCharacterId(null);
      return;
    }

    const markerCharacterId = timeline?.markers[0]?.characterId ?? null;
    const fallbackId = characters[0]?.id ?? null;
    setSelectedCharacterId(markerCharacterId ?? fallbackId);
  }, [characters, timeline]);

  const selectedCharacter = useMemo(() => {
    if (!selectedCharacterId) {
      return null;
    }
    return characters.find((item) => item.id === selectedCharacterId) ?? null;
  }, [characters, selectedCharacterId]);

  const currentIndex = useMemo(() => {
    if (!selectedCharacterId) {
      return -1;
    }
    return characters.findIndex((item) => item.id === selectedCharacterId);
  }, [characters, selectedCharacterId]);

  const selectPrevCharacter = () => {
    if (!characters.length) {
      return;
    }
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;
    const prevIndex = safeIndex === 0 ? characters.length - 1 : safeIndex - 1;
    setSelectedCharacterId(characters[prevIndex].id);
  };

  const selectNextCharacter = () => {
    if (!characters.length) {
      return;
    }
    const safeIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex = safeIndex === characters.length - 1 ? 0 : safeIndex + 1;
    setSelectedCharacterId(characters[nextIndex].id);
  };

  return {
    selectedCharacter,
    selectedCharacterId,
    currentIndex,
    selectCharacter: setSelectedCharacterId,
    selectPrevCharacter,
    selectNextCharacter,
  };
}

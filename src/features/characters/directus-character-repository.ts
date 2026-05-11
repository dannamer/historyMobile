import type { CharacterRepository } from '@/src/entities/character/repository';
import type { Character } from '@/src/entities/character/model/types';
import type { HistoryScreenData } from '@/src/entities/history-screen/model/types';
import type { TimelineData } from '@/src/entities/timeline/model/types';
import { httpRequest } from '@/src/shared/api/http';

type DirectusCharacter = {
  id: string;
  slug: string;
  title: string;
  years: string;
  birth_year: number;
  death_year: number;
  era_label: string;
  short_description: string;
  portrait_url: string;
  metadata: { label: string; value: string }[];
  timeline: { year: string; label: string }[];
  achievements?: {
    id: string;
    title: string;
    section_id: string;
    description: string;
    period_label: string;
  }[];
};

type DirectusResponse = {
  data: DirectusCharacter[];
};

type DirectusTimelineMarker = {
  id: string;
  year?: number;
  from_year?: number;
  character_id: string;
  label?: string;
};

type DirectusTimelineResponse = {
  data: {
    from_year: number;
    to_year: number;
    markers: DirectusTimelineMarker[];
  }[];
};

export class DirectusCharacterRepository implements CharacterRepository {
  async listCharacters(): Promise<Character[]> {
    const response = await httpRequest<DirectusResponse>('/items/characters');
    return response.data.map(mapDirectusCharacter);
  }

  async getCharacterBySlug(slug: string): Promise<Character | null> {
    const response = await httpRequest<DirectusResponse>(
      `/items/characters?filter[slug][_eq]=${encodeURIComponent(slug)}&limit=1`,
    );
    return response.data[0] ? mapDirectusCharacter(response.data[0]) : null;
  }

  async getHistoryScreenData(): Promise<HistoryScreenData> {
    const [charactersResponse, timelineResponse] = await Promise.all([
      httpRequest<DirectusResponse>('/items/characters'),
      httpRequest<DirectusTimelineResponse>('/items/history_timeline?limit=1'),
    ]);

    const timeline = timelineResponse.data[0];

    return {
      characters: charactersResponse.data.map(mapDirectusCharacter),
      timeline: mapDirectusTimeline(timeline),
    };
  }
}

function mapDirectusCharacter(item: DirectusCharacter): Character {
  return {
    id: item.id,
    slug: item.slug,
    title: item.title,
    years: item.years,
    birthYear: item.birth_year,
    deathYear: item.death_year,
    eraLabel: item.era_label,
    shortDescription: item.short_description,
    portraitUrl: item.portrait_url,
    metadata: item.metadata,
    timeline: item.timeline,
    achievements: (item.achievements ?? []).map((achievement) => ({
      id: achievement.id,
      title: achievement.title,
      sectionId: achievement.section_id,
      description: achievement.description,
      periodLabel: achievement.period_label,
    })),
  };
}

function mapDirectusTimeline(
  timeline?: DirectusTimelineResponse['data'][0],
): TimelineData {
  if (!timeline) {
    return {
      fromYear: 0,
      toYear: 0,
      markers: [],
    };
  }

  return {
    fromYear: timeline.from_year,
    toYear: timeline.to_year,
    markers: timeline.markers.map((marker) => ({
      id: marker.id,
      year: marker.year ?? marker.from_year ?? 0,
      characterId: marker.character_id,
      label: marker.label,
    })),
  };
}

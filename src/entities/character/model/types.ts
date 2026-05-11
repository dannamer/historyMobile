export type CharacterTimelinePoint = {
  year: string;
  label: string;
};

export type CharacterMetadata = {
  label: string;
  value: string;
};

export type CharacterAchievement = {
  id: string;
  title: string;
  sectionId: string;
  description: string;
  periodLabel: string;
};

export type Character = {
  id: string;
  slug: string;
  title: string;
  years: string;
  birthYear: number;
  deathYear: number;
  eraLabel: string;
  shortDescription: string;
  portraitUrl: string;
  metadata: CharacterMetadata[];
  timeline: CharacterTimelinePoint[];
  achievements: CharacterAchievement[];
};

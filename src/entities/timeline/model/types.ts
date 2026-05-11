export type TimelineMarker = {
  id: string;
  year: number;
  characterId: string;
  label?: string;
};

export type TimelineData = {
  fromYear: number;
  toYear: number;
  markers: TimelineMarker[];
};

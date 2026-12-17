export type JourneyState = 'past' | 'now' | 'next';

export interface JourneyStep {
  readonly title: string;
  readonly when: string;
  readonly summary: string;
  readonly state: JourneyState;
}

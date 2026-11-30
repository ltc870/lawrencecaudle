export type NowState = 'now' | 'ongoing' | 'next';

export interface NowItem {
  readonly title: string;
  readonly detail: string;
  readonly state: NowState;
}

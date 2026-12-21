export type StackItemState = 'regular' | 'studying';

export interface StackItem {
  readonly name: string;
  readonly state: StackItemState;
}

export interface StackGroup {
  readonly label: string;
  readonly items: readonly StackItem[];
}

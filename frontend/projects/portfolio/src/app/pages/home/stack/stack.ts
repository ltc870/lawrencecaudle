import { Component } from '@angular/core';
import { SectionHeader } from '@shared/components/section-header/section-header';
import { stackGroups } from '../../../models/stack-groups';
import type { StackItemState } from '../../../models/stack-group';

@Component({
  imports: [SectionHeader],
  selector: 'lc-stack',
  styleUrl: './stack.scss',
  templateUrl: './stack.html',
})
export class Stack {
  readonly groups = stackGroups;
  protected readonly chipStateClasses: Record<StackItemState, string> = {
    regular: '',
    studying: 'lc-chip--studying',
  };

  protected groupAddress(index: number): string {
    const hexDigits = (index + 1).toString(16).toUpperCase().padStart(2, '0');
    return `0x${hexDigits}`;
  }
}

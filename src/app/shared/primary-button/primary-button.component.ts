import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="btn" [ngClass]="variant" [type]="type">
      <span class="content-wrapper">
        <ng-content></ng-content>
        <span>{{ label }}</span>
      </span>
    </button>
  `,
  styleUrls: ['./primary-button.component.scss']
})
export class PrimaryButtonComponent {
  @Input() label: string = 'Button';
  @Input() variant: 'primary' | 'secondary' | 'outline' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge">
      <ng-content></ng-content>
      {{ label }}
    </span>
  `,
  styleUrls: ['./tech-badge.component.scss']
})
export class TechBadgeComponent {
  @Input() label: string = '';
}

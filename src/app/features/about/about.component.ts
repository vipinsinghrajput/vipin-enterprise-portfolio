import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  stats = [
    { value: '2+', label: 'Years Experience' },
    { value: 'Enterprise', label: 'Projects' },
    { value: 'REST APIs', label: 'Delivered' },
    { value: 'Production', label: 'Issues Resolved' }
  ];

  highlights = [
    'Enterprise software development',
    'Banking domain experience',
    'Jira plugin development',
    'REST API architecture',
    'Production issue analysis and RCA'
  ];
}

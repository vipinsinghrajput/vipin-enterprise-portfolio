import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences = [
    {
      company: 'Dollop Infotech',
      role: 'Java Developer',
      period: '2022 - Present',
      description: 'Developing enterprise-grade applications and microservices in the banking and SaaS domain.',
      responsibilities: [
        'Developed enterprise-grade banking microservices',
        'Built scalable Spring Boot applications',
        'Designed REST APIs',
        'Worked on Xray Test Management Plugin for Jira',
        'Root Cause Analysis',
        'Full-stack enhancements',
        'Agile development',
        'CI/CD integration'
      ]
    }
    // Can easily add more experiences here for the timeline
  ];
}

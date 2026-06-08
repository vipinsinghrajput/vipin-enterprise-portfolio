import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';

@Component({
  selector: 'app-what-i-do',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './what-i-do.component.html',
  styleUrls: ['./what-i-do.component.scss']
})
export class WhatIDoComponent {
  offerings = [
    'Spring Boot Applications',
    'REST APIs',
    'Microservices',
    'Jira Plugins',
    'Cloud Integrated Systems',
    'Backend Architecture'
  ];
}

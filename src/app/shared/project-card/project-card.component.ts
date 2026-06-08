import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TechBadgeComponent } from '../tech-badge/tech-badge.component';

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubLink?: string;
  caseStudyLink?: string;
}

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, TechBadgeComponent],
  template: `
    <div class="project-card glass-panel animate-fade-up">
      <div class="card-content">
        <h3 class="project-title">{{ project.title }}</h3>
        <p class="project-desc">{{ project.description }}</p>
        
        <div class="features-list">
          <div class="feature-item" *ngFor="let feature of project.features">
            <span class="bullet">•</span> {{ feature }}
          </div>
        </div>

        <div class="tech-stack">
          <app-tech-badge *ngFor="let tech of project.technologies" [label]="tech"></app-tech-badge>
        </div>
      </div>
      
      <div class="card-actions">
        <a *ngIf="project.githubLink" [href]="project.githubLink" target="_blank" class="action-link">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          GitHub
        </a>
        <a *ngIf="project.caseStudyLink" [href]="project.caseStudyLink" class="action-link primary">
          Case Study
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </div>
    </div>
  `,
  styleUrls: ['./project-card.component.scss']
})
export class ProjectCardComponent {
  @Input() project!: Project;
}

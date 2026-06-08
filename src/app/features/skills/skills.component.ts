import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { TechBadgeComponent } from '../../shared/tech-badge/tech-badge.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, TechBadgeComponent],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Backend Development',
      skills: ['Java', 'Spring Boot', 'Spring Framework', 'JPA', 'Hibernate', 'Microservices', 'REST APIs', 'JWT Authentication']
    },
    {
      title: 'Frontend Development',
      skills: ['Angular', 'JavaScript', 'Backbone.js', 'HTML', 'CSS']
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'H2']
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS', 'Maven', 'CI/CD', 'Artifactory', 'Git', 'Bitbucket']
    },
    {
      title: 'Testing',
      skills: ['JUnit', 'Mockito', 'JaCoCo', 'Integration Testing']
    }
  ];
}

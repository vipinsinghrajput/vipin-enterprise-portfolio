import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { ProjectCardComponent, Project } from '../../shared/project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, ProjectCardComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Banking Data Modernization Platform',
      description: 'Enterprise banking platform focused on data modernization, migration, cloud integration, and transaction processing.',
      technologies: ['Java 21', 'Spring Boot', 'Microservices', 'AWS', 'JPA', 'Liquibase', 'Maven', 'CI/CD', 'H2 Database', 'REST APIs'],
      features: [
        'Legacy system modernization',
        'Data migration',
        'Transaction processing',
        'Cloud integration',
        'Automated testing'
      ],
      githubLink: 'https://github.com/vipinsinghrajput',
      caseStudyLink: 'https://github.com/vipinsinghrajput/banking-modernization-case-study'
    },
    {
      title: 'Xray Test Management Plugin for Jira',
      description: 'Enterprise Jira plugin development involving Test Execution and Test Plan modules.',
      technologies: ['Java', 'JAX-RS', 'REST APIs', 'Atlassian Plugin SDK', 'Backbone.js', 'JavaScript'],
      features: [
        'Plugin enhancements',
        'REST API design',
        'Backward compatibility',
        'Production issue fixes',
        'Frontend-backend integration'
      ],
      githubLink: 'https://github.com/vipinsinghrajput',
      caseStudyLink: 'https://github.com/vipinsinghrajput/jira-xray-plugin-case-study'
    },
    {
      title: 'Authentication & Authorization Platform',
      description: 'A robust security platform providing authentication and fine-grained access control.',
      technologies: ['Java', 'Spring Security', 'JWT', 'MySQL', 'REST APIs'],
      features: [
        'JWT Authentication',
        'OTP Verification',
        'Role Based Access Control',
        'Forgot Password',
        'Secure API Access'
      ],
      githubLink: 'https://github.com/vipinsinghrajput',
      caseStudyLink: '#'
    },
    {
      title: 'Farmer-to-Consumer Marketplace',
      description: 'An e-commerce platform connecting farmers directly with consumers.',
      technologies: ['Spring Boot', 'Angular', 'MySQL', 'REST APIs', 'Stripe'],
      features: [
        'Multi-role system',
        'Product management',
        'Order management',
        'Dashboard analytics',
        'Payment-ready architecture'
      ],
      githubLink: 'https://github.com/vipinsinghrajput',
      caseStudyLink: 'https://github.com/vipinsinghrajput/Farmar_Sales_Plateform-'
    }
  ];
}

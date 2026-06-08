import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services = [
    {
      title: 'Spring Boot Development',
      description: 'Building secure, scalable, and high-performance backend applications using the Spring ecosystem.'
    },
    {
      title: 'REST API Development',
      description: 'Designing and implementing robust, well-documented RESTful APIs for seamless integration.'
    },
    {
      title: 'Microservices Architecture',
      description: 'Architecting distributed systems and microservices to handle enterprise-level traffic and scale.'
    },
    {
      title: 'Enterprise Application Development',
      description: 'Developing end-to-end enterprise solutions tailored to complex business requirements.'
    },
    {
      title: 'Jira Plugin Development',
      description: 'Creating custom Atlassian Jira plugins and integrating third-party tools to optimize workflows.'
    },
    {
      title: 'Backend Maintenance & Support',
      description: 'Optimizing existing systems, performing root cause analysis, and resolving production issues.'
    }
  ];
}

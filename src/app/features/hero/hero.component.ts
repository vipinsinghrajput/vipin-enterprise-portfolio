import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimaryButtonComponent } from '../../shared/primary-button/primary-button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, PrimaryButtonComponent],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent {
  floatingIcons = [
    { name: 'Java', src: 'assets/icons/java.svg', style: { top: '15%', left: '10%', animationDelay: '0s' } },
    { name: 'Spring Boot', src: 'assets/icons/spring.svg', style: { top: '60%', left: '5%', animationDelay: '1s' } },
    { name: 'AWS', src: 'assets/icons/aws.svg', style: { top: '25%', right: '15%', animationDelay: '0.5s' } },
    { name: 'MySQL', src: 'assets/icons/mysql.svg', style: { top: '70%', right: '10%', animationDelay: '1.5s' } },
    { name: 'Angular', src: 'assets/icons/angular.svg', style: { bottom: '10%', left: '25%', animationDelay: '0.8s' } },
    { name: 'Git', src: 'assets/icons/git.svg', style: { bottom: '20%', right: '30%', animationDelay: '1.2s' } }
  ];

  downloadResume() {
    window.open('/resume.pdf', '_blank');
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}

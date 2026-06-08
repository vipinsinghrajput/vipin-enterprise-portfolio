import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { PrimaryButtonComponent } from '../../shared/primary-button/primary-button.component';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, PrimaryButtonComponent],
  templateUrl: './resume.component.html',
  styleUrls: ['./resume.component.scss']
})
export class ResumeComponent {
  
  downloadResume() {
    window.open('/resume.pdf', '_blank');
  }

  viewResume() {
    window.open('/resume.pdf', '_blank');
  }
}

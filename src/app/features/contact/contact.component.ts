import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SectionHeaderComponent } from '../../shared/section-header/section-header.component';
import { PrimaryButtonComponent } from '../../shared/primary-button/primary-button.component';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SectionHeaderComponent, PrimaryButtonComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  isError = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      projectType: ['', Validators.required],
      budget: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  async onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    try {
      // Replace these with actual EmailJS credentials
      const SERVICE_ID = 'service_z1ydb08';
      const TEMPLATE_ID = 'template_gcl6mma';
      const PUBLIC_KEY = '4-Bd3J99TNrNzOA16';

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        this.contactForm.value,
        PUBLIC_KEY
      );

      this.isSubmitting = false;
      this.isError = false;
      this.submitMessage = 'Message sent successfully! I will get back to you soon.';
      this.contactForm.reset();
    } catch (error) {
      this.isSubmitting = false;
      this.isError = true;
      this.submitMessage = 'Oops! Something went wrong. Please try again later.';
      console.error('EmailJS Error:', error);
    }
  }
}

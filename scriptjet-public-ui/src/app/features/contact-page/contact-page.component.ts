import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { ContactService } from '../../core/services/contact-page.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss'
})
export class ContactPageComponent implements OnDestroy{
  private fb = inject(FormBuilder);
  private contactService = inject(ContactService);
  private recaptchaV3Service = inject(ReCaptchaV3Service);

  contactForm: FormGroup;
  formStatus: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  private recaptchaSubscription: Subscription | undefined;
  recaptchaSiteKey = '6Lf-4-krAAAAAIMG1iESOOKGppJLkkVTYTZ1K9Eg'; 

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      return;
    }

    this.formStatus = 'loading';
    this.recaptchaSubscription = this.recaptchaV3Service.execute('contactForm')
      .subscribe({
        next: (token) => {
          const payload = { ...this.contactForm.value, recaptcha: token };
          this.submitToServer(payload);
        },
        error: (err) => {
          console.error('reCAPTCHA execution error', err);
          this.formStatus = 'error';
        }
      });
  }

  private submitToServer(payload: any): void {
    this.contactService.submitForm(payload).subscribe({
      next: () => {
        this.formStatus = 'success';
        this.contactForm.reset();
      },
      error: (err) => {
        this.formStatus = 'error';
        console.error('Submission failed', err);
      }
    });
  }

  ngOnDestroy(): void {
    this.recaptchaSubscription?.unsubscribe();
  }
}
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage: string | null = null;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  ngOnInit(): void {
    // If user is already logged in, redirect them away from the login page
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/manage']);
    }
  }
  onSubmit(): void {
    if (this.loginForm.invalid) {
      return;
    }
    this.errorMessage = null;
    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        // On successful login, navigate to the admin dashboard
        this.router.navigate(['/manage']);
      },
      error: (err) => {
        // On error, display a message from the API response
        console.error(err);
        this.errorMessage = err.error?.message || 'Login failed. Please check your credentials.';
      }
    });
  }
}
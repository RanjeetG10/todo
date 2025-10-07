import { Component } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  // Toggle between login/signup
  isLoginMode = true;

  // Login fields
  username = '';
  password = '';
  error = '';

  // Signup fields
  signupUsername = '';
  signupPassword = '';
  confirmPassword = '';
  signupError = '';
  signupSuccess = '';

  constructor(private api: ApiService, private router: Router, private auth: ApiService) {}

  // -------- LOGIN --------
  login() {
    if (!this.username || !this.password) {
      this.error = 'Enter username and password';
      return;
    }

    this.api.login({ username: this.username, password: this.password }).subscribe({
      next: res => {
        this.auth.login(this.username);
        this.router.navigate(['/dashboard']);
      },
      error: err => this.error = err.error.message
    });
  }

  // -------- SIGNUP --------
  signup() {
    if (this.signupPassword !== this.confirmPassword) {
      this.signupError = 'Passwords do not match';
      return;
    }

    if (!this.signupUsername || !this.signupPassword) {
      this.signupError = 'Fill all fields';
      return;
    }

    this.api.signup({ username: this.signupUsername, password: this.signupPassword }).subscribe({
      next: res => {
        this.signupSuccess = res.message;
        this.signupError = '';
        // Auto switch to login after success
        setTimeout(() => {
          this.isLoginMode = true;
        }, 1000);
      },
      error: err => {
        this.signupError = err.error.message;
        this.signupSuccess = '';
      }
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.error = '';
    this.signupError = '';
    this.signupSuccess = '';
  }
}

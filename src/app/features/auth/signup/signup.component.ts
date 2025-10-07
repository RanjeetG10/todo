import { Component } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
 username = '';
  password = '';
  confirmPassword = '';
  error = '';
  success = '';

  constructor(private api: ApiService, private router: Router) {}

  signup() {
    if (this.password !== this.confirmPassword) {
      this.error = "Passwords do not match";
      return;
    }

    this.api.signup({ username: this.username, password: this.password }).subscribe({
      next: res => {
        this.success = res.message;
        this.error = '';
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: err => {
        this.error = err.error.message;
        this.success = '';
      }
    });
  }
}

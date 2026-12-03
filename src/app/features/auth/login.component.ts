import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  username = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  submit(): void {
    this.errorMessage = '';
    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Enter your username and password to continue.';
      return;
    }
    if (!this.auth.login(this.username, this.password)) {
      this.errorMessage = 'Those credentials do not match a Vidyunnati demo account.';
      return;
    }
    void this.router.navigateByUrl('/welcome');
  }
}

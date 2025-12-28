import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor() {}
  loginTitle: string = 'Login';
  username: string = '';
  password: string = '';
  private router = inject(Router);
  onLogin() {
    console.log('Logging in with', this.username, this.password);
    if(this.username === "admin" && this.password === "12345"){
      localStorage.setItem('isUserLoggedIn', 'true');
      this.router.navigateByUrl('/dashboard');
    } else {
      alert('Invalid Credentials');
      this.username = '';
      this.password = '';
    }
}
}

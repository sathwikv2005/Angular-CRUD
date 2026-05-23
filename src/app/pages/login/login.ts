import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';

  login() {
    console.log({
      email: this.email,
      password: this.password,
    });
  }

  createAccount() {
    console.log('Create account clicked');
  }
}

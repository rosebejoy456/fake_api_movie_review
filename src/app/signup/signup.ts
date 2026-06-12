import { Component } from '@angular/core';
import { ApiService } from '../services/api';
import { Router } from '@angular/router';
@Component({
  selector: 'app-signup',
  imports: [],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  constructor(private api: ApiService, private router: Router) {}

  username = '';
  email = '';
  password = '';

signup() {

  const user = {
    username: this.username,
    email: this.email,
    password: this.password
  };

  this.api.signup(user)
    .subscribe(() => {
      alert('Signup Successful');
    });
    window.alert(`Welcome back, ${this.username}!`);
    this.router.navigate(['/']);
  
}

}

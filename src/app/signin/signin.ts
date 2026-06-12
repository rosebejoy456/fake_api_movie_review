import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css'],
})
export class Signin {
  constructor(private router: Router,private api: ApiService) {}

  signIn(event: Event) {

  event.preventDefault();

  const form = event.target as HTMLFormElement;

  const formData = new FormData(form);

  const credentials = {
    email: formData.get('email'),
    password: formData.get('password')
  };

  this.api.signin(credentials)
    .subscribe({
      next: (response: any) => {

        localStorage.setItem(
          'userId',
          response.userId
        );

        localStorage.setItem(
          'username',
          response.username
        );

        alert('Login successful');

        this.router.navigate(['/']);
      },

      error: () => {
        alert('Invalid email or password');
      }
    });
}
}
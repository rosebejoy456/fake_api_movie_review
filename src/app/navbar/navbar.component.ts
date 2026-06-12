import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class NavbarComponent {
  menuOpen = false;
  profileOpen = false;
  username: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.username = localStorage.getItem('username');
    window.addEventListener('storage', () => {
      this.username = localStorage.getItem('username');
    });

    this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationEnd) {
        this.username = localStorage.getItem('username');
        this.profileOpen = false;
      }
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleProfile(): void {
    this.profileOpen = !this.profileOpen;
  }

  logout(): void {
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    this.username = null;
    this.profileOpen = false;
    this.router.navigate(['/sign-in']);
  }

 onSearch(event: Event, query: string) {
  event.preventDefault();

  if (!query.trim()) {
    return;
  }

  this.router.navigate(['/search'], {
    queryParams: { q: query }
  });
}
  
}

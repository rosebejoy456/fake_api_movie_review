import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api';
import { Moviecard } from '../moviecard/moviecard';


@Component({
  selector: 'app-movielist',
  standalone: true,
  imports: [CommonModule, Moviecard],
  templateUrl: './movielist.html',
  styleUrls: ['./movielist.css']
})
export class Movielist implements OnInit {
  movies: any[] = [];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    
    this.api.getMovies().subscribe((res: any) => {
      this.movies = Array.isArray(res) ? res : (res?.data || []);
      this.cdr.detectChanges();
    });
  }

  trackById(index: number, movie: any) {
    return movie.id;
  }
}
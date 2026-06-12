import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search',
  templateUrl: './search.html',
  styleUrl: './search.css',
  imports: [CommonModule]
})
export class Search implements OnInit {

  movies: any[] = [];
  filteredMovies: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private api: ApiService
  ) {}

  ngOnInit() {

  this.route.queryParams.subscribe(params => {

    const query = (params['q'] || '').toLowerCase();

    this.api.getMovies().subscribe((data: any) => {

      this.movies = data.data || data;

      this.filteredMovies = this.movies.filter(movie =>
        movie.title.toLowerCase().includes(query)
      );

    });

  });

}
  @Input() item: any;
  
  addToWatchlist(movie: any) {
    console.log('Movies:', this.movies);
  this.api.addToWatchlist(movie)
    .subscribe(() => {
      alert('Added to watchlist');
    });
}

}
import { Component, Input, signal, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api';

interface WatchlistMovie {
  id: number;
  title: string;
  year: number;
  rating: string;
  runtime: string;
  genre: string;
  poster: string;
  trailer: string;
  imdbId: string;
  _id?: string;
}

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink],
  templateUrl: './watchlist.html',
  styleUrls: ['./watchlist.css'],
})
export class Watchlist implements OnInit {
  
  watchlist = signal<WatchlistMovie[]>([]);
  
  constructor(private api: ApiService) {}
ngOnInit() {
  const userId = localStorage.getItem('userId');

this.api.getWatchlist(userId!)
  .subscribe((movies: any) => {
    this.watchlist.set(movies);
  });
    
}
 removeMovie(movie: any) {
  this.api.removeFromWatchlist(movie._id)
    .subscribe(() => {

      this.watchlist.update(items =>
        items.filter(m => m._id !== movie._id)
      );

    });
}
  openTrailer(imdbId: string) {

  const youtubeSearchUrl =
    `https://www.youtube.com/results?search_query=${imdbId}+official+trailer`;

  window.open(youtubeSearchUrl, '_blank');

}
}


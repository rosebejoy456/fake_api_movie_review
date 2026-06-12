import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../services/api';
@Component({
  selector: 'app-moviecard',
  templateUrl: './moviecard.html',
  styleUrls: ['./moviecard.css'],
})
export class Moviecard {
  constructor(private router: Router, private api: ApiService) {}
  
openTrailer(imdbId: string) {

  const youtubeSearchUrl =
    `https://www.youtube.com/results?search_query=${imdbId}+official+trailer`;

  window.open(youtubeSearchUrl, '_blank');

}
  @Input() item: any;

  openDetails(item: any) {
    this.router.navigate(['/movie', item.id], { state: { item } });
  }
  addToWatchlist(movie: any) {
    console.log(movie);
  this.api.addToWatchlist(movie)
    .subscribe(() => {
      alert('Added to watchlist');
    });
}
}

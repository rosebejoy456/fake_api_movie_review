import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService { 

  constructor(private http: HttpClient) {}

  getMovies() {
    return this.http.get('http://localhost:5555/movies');
  }
 getWatchlist(userId: string) {
  return this.http.get(
    `http://localhost:5555/watchlist/${userId}`
  );
}

addToWatchlist(movie: any) {

  const movieToSave = {
    ...movie,
    userId: localStorage.getItem('userId')
  };

  return this.http.post(
    'http://localhost:5555/watchlist',
    movieToSave
  );
}
removeFromWatchlist(id: string) {
  return this.http.delete(
    `http://localhost:5555/watchlist/${id}`
  );
}
signup(user: any) {
    return this.http.post(
      'http://localhost:5555/signup',
      user
    );
  }
  signin(credentials: any) {
  return this.http.post(
    'http://localhost:5555/signin',
    credentials
  );
}
}


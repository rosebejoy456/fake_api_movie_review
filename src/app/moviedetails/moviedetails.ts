import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api';
import { movies as localMovies } from '../data';

@Component({
  standalone: true,
  selector: 'app-moviedetails',
  imports: [CommonModule],
  templateUrl: './moviedetails.html',
  styleUrls: ['./moviedetails.css'],
})
export class Moviedetails implements OnInit {
  item: any;
  isLoading = true;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const localItem = localMovies.find((m: any) => m?.id?.toString() === id || m?.id === id);
    const navStateItem = (window as any)?.history?.state?.item;

    if (navStateItem) {
      this.item = this.mergeLocalWithApi(navStateItem, localItem);
      this.isLoading = false;
      return;
    }

    this.api.getMovies().subscribe(
      (res: any) => {
        const movies = Array.isArray(res)
          ? res
          : res?.data ?? res?.movies ?? res?.results ?? [];
        const apiItem = movies.find((m: any) => m?.id?.toString() === id || m?.imdbId?.toString() === id);
        if (apiItem) {
          this.item = this.mergeLocalWithApi(apiItem, localItem);
        } else {
          this.item = localItem;
        }
        this.isLoading = false;
      },
      () => {
        this.item = localItem;
        this.isLoading = false;
      }
    );
  }

  private mergeLocalWithApi(apiItem: any, localItem: any) {
    if (!localItem) {
      return apiItem;
    }

    const localExtras = {
      localActors: localItem.actors,
      sceneImages: localItem.sceneImages,
      userReviews: localItem.userReviews,
      criticsReviews: localItem.criticsReviews,
      description: localItem.description ?? apiItem.plot ?? apiItem.description,
      poster: apiItem.poster || localItem.image,
      image: apiItem.poster || localItem.image,
    };

    return {
      ...apiItem,
      ...localExtras,
    };
  }
}

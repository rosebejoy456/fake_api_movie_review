import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BalanceComponent } from './balance/balance.component';
import { Movielist } from './movielist/movielist';
import { Watchlist } from './watchlist/watchlist';
import { Signin } from './signin/signin';
import { Moviedetails } from './moviedetails/moviedetails';

import { Signup } from './signup/signup';
import { Profile } from './profile/profile';
import { Helpfooter } from './helpfooter/helpfooter';
import { Siteindex } from './siteindex/siteindex';
import { Conditionsofuse } from './conditionsofuse/conditionsofuse';
import { Search } from './search/search';

export const routes: Routes = [
    {
        path:'', component: HomeComponent
    },
    {
      path:'balance', component: BalanceComponent
    },
    {
      path:'movielist', component: Movielist
    },
    {
      path:'watchlist', component: Watchlist
    },
    {
      path:'sign-in', component: Signin
    },
    {
      path:'sign-up', component: Signup
    },
  {
    path: 'movie/:id',
    component: Moviedetails
  }
  ,
  {
    path: 'profile', component: Profile
  },
  {
    path: 'helpfooter', component: Helpfooter
  },
  {
    path: 'siteindex', component: Siteindex
  },
  {
    path: 'conditionsofuse', component: Conditionsofuse
  },
  {
    path: 'search', component: Search
  }
];

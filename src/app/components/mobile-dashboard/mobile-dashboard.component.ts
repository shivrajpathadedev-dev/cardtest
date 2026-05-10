import { Component, OnInit } from '@angular/core';
import { moviesArr } from 'src/app/const/movie';
import { Imovies } from 'src/app/models/movie';

@Component({
  selector: 'app-mobile-dashboard',
  templateUrl: './mobile-dashboard.component.html',
  styleUrls: ['./mobile-dashboard.component.scss']
})
export class MobileDashboardComponent implements OnInit {
moviesArr:Array<Imovies>=[]
  constructor() { }

  ngOnInit(): void {
    //API Call to fetch MOVIE_DATA
    this.moviesArr = moviesArr
  }

}

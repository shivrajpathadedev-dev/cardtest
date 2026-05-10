import { Component, Input, OnInit } from '@angular/core';
import { Imovies } from 'src/app/models/movie';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {
@Input() public movieobj !:Imovies
  constructor() { }

  ngOnInit(): void {
  }

}

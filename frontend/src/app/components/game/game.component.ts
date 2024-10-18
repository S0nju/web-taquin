import { Component } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { GameInfoComponent } from '../game-info/game-info.component';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent, GameInfoComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {

  constructor() {
    
  }
}
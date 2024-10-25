import { Component, OnInit } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { GameInfoComponent } from '../game-info/game-info.component';
import { EndGameComponent } from '../end-game/end-game.component';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent, GameInfoComponent, EndGameComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent implements OnInit {
  endGame: boolean = false;

  constructor(private gameService: GameService) {}

  ngOnInit() : void {
    this.endGame = this.gameService.endGame;
  }

}
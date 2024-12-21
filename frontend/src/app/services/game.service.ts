import { Injectable } from '@angular/core';
import { Game } from '../models/game';
import { GridType } from '../models/gridtype';
import { Player } from '../models/player';

@Injectable({
  providedIn: 'root'
})
export class GameService {

  public game: Game;

  public newGame(playerName: string, grid: GridType): void {
    if (playerName === '') {
        playerName = Player.randomName();
    }
    this.game = new Game(playerName, grid);
  }
}

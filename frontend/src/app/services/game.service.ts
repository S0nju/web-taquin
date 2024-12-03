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
    const player = new Player(playerName, 0, grid.name);
    this.game = new Game(player, grid);
  }
}

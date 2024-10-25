import { Injectable } from '@angular/core';
import { Game } from '../models/game';
import { GridType } from '../models/gridtype';
import { Player } from '../models/player';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  public game: Game;
  public endGame: boolean;

  constructor() {}

  public newGame(playerName: string, grid: GridType): void {
    const player = new Player(playerName, 0);
    this.game = new Game(player, grid);
  }

  public gameFinished(): void {
    // TODO: Logique de la méthode
  }

}

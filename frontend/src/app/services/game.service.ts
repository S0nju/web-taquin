import { Inject, Injectable } from '@angular/core';
import { Game } from '../models/game';
import { GridType } from '../models/gridtype';
import { Player } from '../models/player';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private httpClient = Inject(HttpClient);

  public game: Game;

  public newGame(playerName: string, grid: GridType): void {
    const player = new Player(playerName, 0, grid.name);
    this.game = new Game(player, grid);
  }

  public postScore(player: Player): Promise<Player> {
    return lastValueFrom(this.httpClient.post('/api/score', JSON.stringify(player)));
  }
}

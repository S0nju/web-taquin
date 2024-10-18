import { Injectable } from '@angular/core';
import { Game } from '../models/game';
import { GridTypeFactory } from '../models/gridtype';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  public game: Game;
  constructor() {
    this.game = new Game(GridTypeFactory.GRID_TYPES[0]);
  }
}

import { Injectable } from '@angular/core';
import { Game } from '../models/game';
import { GridTypeFactory } from '../models/gridtype';
import { MenuService } from './menu.service';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  public game: Game;
  constructor(private menuService: MenuService) {
    this.game = new Game(GridTypeFactory.GRID_TYPES[0]);
    this.game.player.name = this.menuService.playerName;
  }
}

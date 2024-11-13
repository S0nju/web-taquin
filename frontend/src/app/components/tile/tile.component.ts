import { Component, inject, Input, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Tile } from '../../models/tile';

@Component({
  selector: 'app-tile',
  standalone: true,
  imports: [],
  templateUrl: './tile.component.html',
  host: {
    '[class.in-pattern]': '(this.tile.inPattern)'
  },
  styleUrl: './tile.component.css'
})
export class TileComponent implements OnInit{
  @Input() x: number;
  @Input() y: number;
  @Input() id: number;

  tile: Tile;
  
  gameService = inject(GameService);

  ngOnInit(): void {
    this.tile = this.gameService.game.tiles[this.id];
  }

  onClick() {
    this.gameService.game.moveTile(this.id);
  }
}

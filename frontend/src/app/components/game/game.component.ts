import { Component } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { MenudataService } from '../../services/menudata.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  playerName: string = '';
  coups: number = 0;

  constructor(private menudataService: MenudataService) {
    this.playerName = this.menudataService.getPlayerName();
  }
}

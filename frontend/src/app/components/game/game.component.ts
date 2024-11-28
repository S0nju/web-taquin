import { Component, inject } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { GameInfoComponent } from '../game-info/game-info.component';
import { EndGameComponent } from '../end-game/end-game.component';
import { GameService } from '../../services/game.service';
import { PatternComponent } from '../pattern/pattern.component';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent, GameInfoComponent, EndGameComponent, PatternComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  public gameService = inject(GameService);

  public saveScore() {
    try {
      const player = this.gameService.game.player;
      this.gameService.postScore(player);
      console.log('Score sauvegardé');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du score', error);
    }
  }
}
import { Component, inject } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { GameInfoComponent } from '../game-info/game-info.component';
import { EndGameComponent } from '../end-game/end-game.component';
import { GameService } from '../../services/game.service';
import { PatternComponent } from '../pattern/pattern.component';
import { InteractoModule } from 'interacto-angular';
import { GameHistoryModule } from '../../game-history.module';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent, GameInfoComponent, EndGameComponent, PatternComponent, InteractoModule, GameHistoryModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
})
export class GameComponent {
  public gameService = inject(GameService);
  
}
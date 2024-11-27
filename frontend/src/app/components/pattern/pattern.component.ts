import { Component } from '@angular/core';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-pattern',
  standalone: true,
  imports: [],
  templateUrl: './pattern.component.html',
  styleUrl: './pattern.component.css'
})
export class PatternComponent {
  
  left: string | null;
  right: string | null;

  amount: number | null;

  constructor(gameService: GameService) {
    gameService.game.pattern$.subscribe(pat => {
      this.left = `${gameService.game.gridType.name}/${gameService.game.gridType.imageURLs[pat.left]}`;
      this.right = `${gameService.game.gridType.name}/${gameService.game.gridType.imageURLs[pat.right]}`;
      this.amount = pat.amount;
    })
  }

}

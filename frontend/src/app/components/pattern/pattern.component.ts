import { Component, computed, Signal } from '@angular/core';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-pattern',
  standalone: true,
  imports: [],
  templateUrl: './pattern.component.html',
  styleUrl: './pattern.component.css'
})
export class PatternComponent{
  
  left: Signal<string>;
  right: Signal<string>;
  amount: Signal<number>;

  constructor(gameService: GameService) {
    this.left = computed(() => `${gameService.game.gridType.name}/${gameService.game.gridType.imageURLs[gameService.game.pattern().left]}`);
    this.right = computed(() => `${gameService.game.gridType.name}/${gameService.game.gridType.imageURLs[gameService.game.pattern().right]}`);
    this.amount = computed(() => gameService.game.pattern().amount);
  }

}

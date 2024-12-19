import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Player } from '../../models/player';
import { LeaderboardComponent } from '../leaderboard/leaderboard.component';

@Component({
  selector: 'app-game-info',
  standalone: true,
  imports: [LeaderboardComponent],
  templateUrl: './game-info.component.html',
  styleUrl: './game-info.component.css'
})
export class GameInfoComponent implements OnInit {
  public player: Player;
  public leaderboard : boolean = false;

  constructor(private gameService: GameService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.player = this.gameService.game.player;
    // to fix weird Interacto bindings error:
    this.gameService.game.state$.subscribe(() => this.cdr.detectChanges());
  }

  public showLeaderboard() : void {
    if (!this.gameService.game.endGame) {
      this.leaderboard = !this.leaderboard;
    }
  }
}

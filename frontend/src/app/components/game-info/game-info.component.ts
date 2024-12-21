import { Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { LeaderboardComponent } from '../leaderboard/leaderboard.component';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-info',
  standalone: true,
  imports: [LeaderboardComponent],
  templateUrl: './game-info.component.html',
  styleUrl: './game-info.component.css'
})
export class GameInfoComponent implements OnInit {
  public game: Game;
  public leaderboard : boolean = false;

  constructor(private gameService: GameService) { }

  ngOnInit(): void {
    this.game = this.gameService.game;
  }

  public showLeaderboard() : void {
    if (!this.gameService.game.endGame) {
      this.leaderboard = !this.leaderboard;
    }
  }
}

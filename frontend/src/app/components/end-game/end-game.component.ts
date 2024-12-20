import { AfterViewInit, Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Player } from '../../models/player';
import { Router } from '@angular/router';
import { LeaderboardService } from '../../services/leaderboard.service';

@Component({
  selector: 'app-end-game',
  standalone: true,
  imports: [],
  templateUrl: './end-game.component.html',
  styleUrl: './end-game.component.css'
})
export class EndGameComponent implements OnInit, AfterViewInit {
  public player: Player;

  constructor(private gameService: GameService, 
              private router: Router, 
              private leaderboardService: LeaderboardService) {}

  ngOnInit(): void {
    this.player = new Player(this.gameService.game.playerName, this.gameService.game.score(), this.gameService.game.gridType.name);
  }

  ngAfterViewInit(): void {
    this.saveScore();
  }

  public goToMenu(): void {
    this.router.navigate(['/menu']);
  }

  public saveScore(): void {
    try {
      this.leaderboardService.postScore(this.player);
      console.log('Score sauvegardé');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du score', error);
    }
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Leaderboard } from '../../models/leaderboard';
import { LeaderboardService } from '../../services/leaderboard.service';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.css'
})

export class LeaderboardComponent implements OnInit {
  private leaderboardService = inject(LeaderboardService);
  private gameService = inject(GameService);

  public leaderboard: Leaderboard | null = null;

  ngOnInit(): void {
    this.loadLeaderboard(this.gameService.game.gridType.name);
  }

  private loadLeaderboard(gridName: string): void {
    this.leaderboardService.getLeaderboard(gridName).then((leaderboard) => {
      this.leaderboard = leaderboard;
    console.log('Leaderboard chargé');
    }).catch(error => {
      console.error('Erreur lors de la récupération du leaderboard', error);
    });
  }
}


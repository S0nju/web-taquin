import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Leaderboard } from '../../models/leaderboard';
import { LeaderboardService } from '../../services/leaderboard.service';
import { GameService } from '../../services/game.service';
import { Player } from '../../models/player';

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

  public leaderboard: Leaderboard;
  public top5Players: (Player | null)[] = Array(5).fill(null);

  ngOnInit(): void {
    this.loadLeaderboard(this.gameService.game.gridType.name);
  }

  private loadLeaderboard(gridName: string): void {
    this.leaderboardService.getLeaderboard(gridName).then((leaderboard) => {
      this.leaderboard = leaderboard;
    for (let i = 0; i < this.leaderboard.bestPlayers.length && i < 5; i++) {
      this.top5Players[i] = this.leaderboard.bestPlayers[i];
    }
    for (let player of this.top5Players) {
      console.log(player?.playerName);
      console.log(player?.score);
    }
    console.log(this.top5Players);
    }).catch(error => {
      console.error('Erreur lors de la récupération du leaderboard', error);
    });
  }
}


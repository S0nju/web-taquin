import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../models/player';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.css'
})

export class LeaderboardComponent {
  // Hard coded players for now
  public players: Player[] = [new Player("lkjezfnjkfhifuiufehufnkbnkjshbkesjhbkjb", 1), new Player("Player2", 2), new Player("Player3", 3), new Player("Player4", 4), new Player("Player5", 5)];
}


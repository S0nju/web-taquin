import { Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Player } from '../../models/player';
import { Router } from '@angular/router';

@Component({
  selector: 'app-end-game',
  standalone: true,
  imports: [],
  templateUrl: './end-game.component.html',
  styleUrl: './end-game.component.css'
})
export class EndGameComponent implements OnInit {
  public player: Player;

  constructor(private gameService: GameService, private router: Router) {}

  ngOnInit(): void {
    this.player = this.gameService.game.player;
  }

  public goToMenu(): void {
    this.router.navigate(['/menu']);
  }
}

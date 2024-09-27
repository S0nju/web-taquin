import { Component } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { MenudataService } from '../../services/menudata.service';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  playerName: string = '';
  coups: number = 0;

  constructor(private menudataService: MenudataService) {
    this.playerName = this.menudataService.playerName;
    if (this.playerName === '') {
      this.randomName();
    }
  }

  public randomName(): void {
    const letters = 'abcdefghijklmnopqrstuvwxyz';
    const digits = '0123456789';

    let randomLetters = '';
    for (let i = 0; i < 6; i++) {
      randomLetters += letters.charAt(Math.floor(Math.random() * letters.length));
    }

    let randomDigits = '';
    for (let i = 0; i < 2; i++) {
      randomDigits += digits.charAt(Math.floor(Math.random() * digits.length));
    }

    this.playerName = randomLetters + randomDigits;
  }
}

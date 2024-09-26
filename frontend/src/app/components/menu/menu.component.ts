import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatFormFieldModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  playerName: string = '';
  selectGrid: string = 'Click on one of the following grid name to play with :';
  gridNames: string[] = ['Grid1', 'Grid2'];

  displayGrid(gridName: string) { // en attendant d'avoir la vraie méthode
    console.log('Selected grid: ', gridName);
    console.log('Player name: ', this.playerName);
  }
}

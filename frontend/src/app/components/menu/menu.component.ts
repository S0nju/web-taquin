import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { Component, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { GridService } from '../../services/grid.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatFormFieldModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent implements OnInit {
  public readonly playerName: string = '';
  public gridNames: string[];

  constructor(
    private router: Router, 
    private menuService: MenuService, 
    private gameService: GameService,
    private gridService: GridService) {}

  ngOnInit(): void {
    this.gridNames = this.gridService.getGridTypes().map(grid => grid.name);
  }

  displayGrid(gridName: string): void {
    const selectedGrid = this.gridService.getGridTypes().find(grid => grid.name === gridName);
    if (selectedGrid) {
      this.menuService.playerName = this.playerName;
      this.gameService.newGame(this.playerName, selectedGrid);
      this.router.navigate(['/game']);
    }
  }
}

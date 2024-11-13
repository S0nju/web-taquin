import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { GameService } from '../../services/game.service';
import { GridService } from '../../services/grid.service';
import { GridType } from '../../models/gridtype';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatFormFieldModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  public readonly playerName: string = '';

  @Input() grids: GridType[];

  constructor(
    private router: Router, 
    private menuService: MenuService, 
    private gameService: GameService,
    gridService: GridService, cdRef: ChangeDetectorRef) {
      gridService.getGridTypes().then(types => {
        console.log(types);
        this.grids = types;
        cdRef.markForCheck();
      });
    }

  displayGrid(selectedGrid: GridType): void {
    if (selectedGrid) {
      this.menuService.playerName = this.playerName;
      this.gameService.newGame(this.playerName, selectedGrid);
      this.router.navigate(['/game']);
    }
  }
}

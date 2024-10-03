import { Component } from '@angular/core';
import { TileComponent } from "../tile/tile.component";

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [TileComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent {
}

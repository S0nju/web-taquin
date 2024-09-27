import { AfterViewInit, Component, inject } from '@angular/core';
import { TileComponent } from "../tile/tile.component";
import { GridStateService } from '../../services/gridstate.service';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [TileComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent implements AfterViewInit {
  gridStateService = inject(GridStateService);

  ngAfterViewInit(): void {
    setTimeout(() => {
      for (var i = 0; i < 16; i++) {
        this.gridStateService.setTileImageNumber(i, i % 6);
      }
    }, 0);
  }
}

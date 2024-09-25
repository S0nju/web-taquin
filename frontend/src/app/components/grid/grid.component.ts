import { AfterViewInit, Component, inject, QueryList, ViewChildren } from '@angular/core';
import { TileComponent } from "../tile/tile.component";
import { GridType } from '../../models/gridtype';
import { GridTypesService } from '../../services/gridtypes.service';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [TileComponent],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.css'
})
export class GridComponent implements AfterViewInit {
  @ViewChildren("tile")
  private tiles: QueryList<TileComponent>;

  gridTypesService = inject(GridTypesService);

  gridType: GridType;

  constructor() {
    this.gridType = this.gridTypesService.get("zelda")!
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.tiles.forEach(tile => {
        var index = tile.id % 6;
        var image = this.gridType.getImageURL(index);
        tile.image = image;
        console.log(index, image)
      });
    }, 0);
  }
}

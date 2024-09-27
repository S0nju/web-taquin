import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { GridStateService } from '../../services/gridstate.service';

@Component({
  selector: 'app-tile',
  standalone: true,
  imports: [],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.css'
})
export class TileComponent implements OnInit{
  @Input() x: number;
  @Input() y: number;
  @Input() id: number;

  image: string = "";
  
  gridStateService = inject(GridStateService);

  changeDetector = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.gridStateService.tileImageURLs$[this.id].subscribe(data => {
      this.image = data;
      this.changeDetector.markForCheck();
    });
  }
}

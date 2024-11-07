import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';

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

  image: string | null = null;
  
  gameService = inject(GameService);

  changeDetector = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.gameService.game.tiles$[this.id].subscribe(imageNumber => {
      if (imageNumber == -1) {
        // case vide
        this.image = null;
      } else {
        this.image = this.gameService.game.gridType.getImageURL(imageNumber);
      }
      // il semble que ce ne soit plus besoin ? étrange
      // this.changeDetector.markForCheck();
    });
  }

  onClick() {
    this.gameService.game.moveTile(this.id);
  }
}

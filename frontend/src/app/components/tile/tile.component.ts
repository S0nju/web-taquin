import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tile',
  standalone: true,
  imports: [],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.css'
})
export class TileComponent {
  @Input() x: number;
  @Input() y: number;
  @Input() id: number;

  image: string = "zelda/navi.png";
}

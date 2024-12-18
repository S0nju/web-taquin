import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Tile } from '../../models/tile';
import { InteractoModule } from 'interacto-angular';
import { PartialPointTypedBinder, UndoableCommand } from 'interacto';

@Component({
  selector: 'app-tile',
  standalone: true,
  imports: [InteractoModule],
  templateUrl: './tile.component.html',
  host: {
    '[class.in-pattern]': '(this.tile.inPattern)'
  },
  styleUrl: './tile.component.css'
})
export class TileComponent implements OnInit{
  @Input() x: number;
  @Input() y: number;
  @Input() id: number;

  tile: Tile;
  
  gameService = inject(GameService);

  cdr = inject(ChangeDetectorRef);

  imageClick(binder: PartialPointTypedBinder) {
    binder
      .toProduce(() => new TileMoveCommand(this))
      .bind();
  }

  ngOnInit(): void {
    this.tile = this.gameService.game.tiles[this.id];
  }
}

class TileMoveCommand extends UndoableCommand {
  
  private result = false;
  private visualSnapshot;

  constructor(private tile: TileComponent){
    super();
    this.visualSnapshot = document.getElementsByClassName("grid-container").item(0)!.cloneNode(true) as HTMLElement;
  }
  override redo(): void {
    throw new Error('Method not implemented.');
  }
  override undo(): void {
    throw new Error('Method not implemented.');
  }
  protected override execution(): Promise<void> | void {
    this.result = this.tile.gameService.game.moveTile(this.tile.id);
    this.tile.cdr.detectChanges();
  }
  override hadEffect(): boolean {
    return this.result;
  }
  override getVisualSnapshot() {
    return this.visualSnapshot;
  }

}

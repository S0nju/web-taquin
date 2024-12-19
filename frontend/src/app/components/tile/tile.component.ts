import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { GameService } from '../../services/game.service';
import { Tile } from '../../models/tile';
import { InteractoModule } from 'interacto-angular';
import { PartialPointTypedBinder, UndoableCommand } from 'interacto';
import { GameSnapshot } from '../../models/game-snapshot';

@Component({
  selector: 'app-tile',
  standalone: true,
  imports: [InteractoModule],
  templateUrl: './tile.component.html',
  styleUrl: './tile.component.css'
})
export class TileComponent implements OnInit{
  @Input() x: number;
  @Input() y: number;
  @Input() id: number;

  tile: Tile;

  cdr = inject(ChangeDetectorRef);
  gameService = inject(GameService);
  
  imageClick(binder: PartialPointTypedBinder) {
    binder
    .toProduce(() => new TileMoveCommand(this))
    .bind();
  }
  
  ngOnInit(): void {
    this.tile = this.gameService.game.tiles[this.id];
    this.gameService.game.state$.subscribe(() => {
      this.cdr.detectChanges();
    });
  }
}

class TileMoveCommand extends UndoableCommand {

  private result = false;
  private gameSnapshot: GameSnapshot;
  private visualSnapshot: HTMLElement;

  constructor(private tile: TileComponent){
    super();
  }
  protected override createMemento(): void {
    this.gameSnapshot = this.tile.gameService.game.takeSnapshot();
  }
  override redo(): void {
    // no need to increment score here: tile moving already increases it
    this.tile.gameService.game.moveTile(this.tile.id);
  }
  override undo(): void {
    this.tile.gameService.game.player.score++;
    this.tile.gameService.game.restoreSnapshot(this.gameSnapshot);
  }
  protected override execution() {
    this.result = this.tile.gameService.game.moveTile(this.tile.id);
  }
  override hadEffect(): boolean {
    return this.result;
  }
  override getVisualSnapshot() {
    if (this.visualSnapshot === undefined) {
      this.visualSnapshot = document.getElementById("grid")!.cloneNode(true) as HTMLElement;
      this.visualSnapshot.id = "grid-snapshot";
    }
    return this.visualSnapshot;
  }

}

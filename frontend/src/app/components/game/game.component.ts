import { AfterViewInit, Component, inject, OnInit, signal } from '@angular/core';
import { GridComponent } from '../grid/grid.component';
import { GameInfoComponent } from '../game-info/game-info.component';
import { EndGameComponent } from '../end-game/end-game.component';
import { GameService } from '../../services/game.service';
import { PatternComponent } from '../pattern/pattern.component';
import { InteractoModule } from 'interacto-angular';
import { GameHistoryModule } from '../../game-history.module';
import { Bindings, TreeUndoHistory } from 'interacto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [GridComponent, GameInfoComponent, EndGameComponent, PatternComponent, InteractoModule, GameHistoryModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css',
})
export class GameComponent implements OnInit, AfterViewInit {
  public gameService = inject(GameService);
  private router = inject(Router);
  private bindings: Bindings<TreeUndoHistory> = inject(Bindings<TreeUndoHistory>);

  rootThumbnail = signal<HTMLElement | undefined>(undefined);

  ngOnInit(): void {
    if (this.gameService.game === undefined) {
      this.router.navigateByUrl("/menu");
    }
  }
  
  ngAfterViewInit(): void {
    this.bindings.undoHistory.clear(); // si on recommence une partie

    let thumb = document.getElementById("grid")!.cloneNode(true) as HTMLElement;
    thumb.id = "grid-snapshot";
    this.rootThumbnail.set(thumb);
  }
  
}
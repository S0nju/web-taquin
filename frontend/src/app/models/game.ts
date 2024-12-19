import { BehaviorSubject, Subject } from "rxjs";
import { GridType } from "./gridtype";
import { Pattern } from "./pattern";
import { Tile } from "./tile";
import { Player } from "./player";
import { GameSnapshot } from "./game-snapshot";

export class Game {
    /*
     * Un tableau de tuiles. Contient 16 éléments, indicés de la manière suivante :
     * 0 = la case en haut à gauche, 4 = la case de la deuxième ligne à gauche, ...
     */
    public readonly tiles = Array.from({length: 16}, () => new Tile());

    private readonly patternSubject = new BehaviorSubject(new Pattern(-1, -1, 1));
    public readonly pattern$ = this.patternSubject.asObservable();
    private patternIndex = -1;

    private readonly stateSubject = new Subject<void>();
    public readonly state$ = this.stateSubject.asObservable();

    public readonly gridType: GridType;
    public player: Player;

    public endGame: boolean = false;

    constructor (player: Player, gridType: GridType) {
        this.gridType = gridType;

        this.player = player;
        
        for (let i = 0; i < 16; i++) {
            this.setTileValue(i, gridType.initialPlacement[i]);
        }

        this.setPattern(0);
    }

    private detectPattern() {
        this.tiles.forEach(tile => tile.inPattern = false);

        // c'est galère de vérifier juste les cases qui ont bougé donc pour faire un code
        // plus simple on va juste chercher dans toute la grille si le pattern est présent
        let patterns = 0;
        for (var y = 0; y < 4; y++) {
            for (var x = 0; x < 3; x++) {
                let leftTileId = y * 4 + x;
                let rightTileId = leftTileId + 1;

                if (this.getTileValue(leftTileId) == this.patternSubject.getValue().left
                    && this.getTileValue(rightTileId) == this.patternSubject.getValue().right) {
                    
                    this.tiles[leftTileId].inPattern = true;
                    this.tiles[rightTileId].inPattern = true;
                    
                    if (++patterns == this.patternSubject.value.amount) {
                        this.patternComplete();
                        return;
                    }
                }
            }
        }
    }

    private patternComplete() {
        console.log("Pattern complété.");
        if (this.patternIndex + 1 == this.gridType.patterns.length) {
            console.log("Fin de la partie !");
            this.endGame = true;
        } else {
            this.setPattern(this.patternIndex + 1);
            this.detectPattern();
        }
    }

    private setPattern(index: number) {
        this.patternIndex = index;
        this.patternSubject.next(this.gridType.patterns[index]);
    }

    private getTileValue(tileId: number) {
        return this.tiles[tileId].value;
    }

    private setTileValue(tileId: number, value: number) {
        this.tiles[tileId].value = value;
        this.tiles[tileId].image = value == -1 ? null : `${this.gridType.name}/${this.gridType.imageURLs[value]}`;
    }

    /**
     * Moves the tile in the direction it can move, increments the score and detects pattern completion.
     * @param tileId tile to move
     * @returns true if the tile moved, false otherwise
     */
    public moveTile(tileId: number) {
        if (this.getTileValue(tileId) == -1) {
            console.log("Trying to move the empty tile.");
            return false;
        }

        var x = tileId % 4;
        var y = Math.floor(tileId / 4);
        
        // on se balade sur la ligne pour voir si la case vide y est :
        var result = this.moveTileInDimension(x, xCoord => y*4 + xCoord);
        
        if (result == 0)
            result = this.moveTileInDimension(y, yCoord => yCoord*4 + x);
        
        if (result == 0) {
            console.log("Cannot move the tile.");
            return false;
        }

        this.player.score += result;
        this.detectPattern();
        
        this.stateSubject.next();
        return true;
    }

    private moveTileInDimension(tileCoordinate: number, tileIdSupplier: (coordinate: number) => number): number {
        // coord représente soit x soit y selon la dimension choisie
        for (var coord = 0; coord < 4; coord++) {
            if (coord == tileCoordinate)
                continue;

            var tile = tileIdSupplier(coord);
            if (this.getTileValue(tile) == -1) {
                // on a trouvé la case vide dans la coordonnée
                var coordDiff = Math.abs(coord - tileCoordinate);

                if (coord < tileCoordinate) {
                    // la case vide est avant la case à déplacer
                    for (; coord < tileCoordinate; coord++) {
                        var nextTile = tileIdSupplier(coord+1);
                        this.setTileValue(tile, this.getTileValue(nextTile));
                        tile = nextTile;
                    }
                } else {
                    // la case vide est après la case à déplacer
                    for (; coord > tileCoordinate; coord--) {
                        var nextTile = tileIdSupplier(coord-1);
                        this.setTileValue(tile, this.getTileValue(nextTile));
                        tile = nextTile;
                    }
                }

                this.setTileValue(tileIdSupplier(tileCoordinate), -1);
                return coordDiff;
            }
        }
        return 0;
    }

    public takeSnapshot(): GameSnapshot {
        return new GameSnapshot(
            this.tiles.map(t => new Tile(t)),
            this.patternIndex
        );
    }

    public restoreSnapshot(snapshot: GameSnapshot) {
        for (var i = 0; i < 16; i++) {
            Object.assign(this.tiles[i], snapshot.tiles[i]);
        }
        this.setPattern(snapshot.patternIndex);
        this.detectPattern();
        this.stateSubject.next();
    }
}

import { GridType } from "./gridtype";
import { Pattern } from "./pattern";
import { Tile } from "./tile";
import { GameSnapshot } from "./game-snapshot";
import { signal } from "@angular/core";

export class Game {
    /*
     * Un tableau de tuiles. Contient 16 éléments, indicés de la manière suivante :
     * 0 = la case en haut à gauche, 4 = la case de la deuxième ligne à gauche, ...
     */
    public readonly tiles = Array.from({length: 16}, () => new Tile());

    public readonly pattern = signal(new Pattern(-1, -1, 1));
    private patternIndex = -1;

    public readonly gridType: GridType;
    
    public playerName: string;
    public score = signal(0);

    public endGame: boolean = false;

    constructor (playerName: string, gridType: GridType) {
        this.gridType = gridType;
        this.playerName = playerName;
        
        for (let i = 0; i < 16; i++) {
            this.setTileValue(i, gridType.initialPlacement[i]);
        }

        this.setPattern(0);
    }

    private detectPattern() {
        this.tiles.forEach(tile => tile.inPattern.set(false));

        // c'est galère de vérifier juste les cases qui ont bougé donc pour faire un code
        // plus simple on va juste chercher dans toute la grille si le pattern est présent
        let patterns = 0;
        for (var y = 0; y < 4; y++) {
            for (var x = 0; x < 3; x++) {
                let leftTileId = y * 4 + x;
                let rightTileId = leftTileId + 1;

                if (this.getTileValue(leftTileId) == this.pattern().left
                    && this.getTileValue(rightTileId) == this.pattern().right) {
                    
                    this.tiles[leftTileId].inPattern.set(true);
                    this.tiles[rightTileId].inPattern.set(true);
                    
                    if (++patterns == this.pattern().amount) {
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
        this.pattern.set(this.gridType.patterns[index]);
    }

    private getTileValue(tileId: number): number {
        return this.tiles[tileId].value();
    }

    private setTileValue(tileId: number, value: number) {
        this.tiles[tileId].value.set(value);
        this.tiles[tileId].image.set(value == -1 ? undefined : `${this.gridType.name}/${this.gridType.imageURLs[value]}`);
    }

    /**
     * Moves the tile in the direction it can move, increments the score and detects pattern completion.
     * @param tileId tile to move
     * @returns true if the tile moved, false otherwise
     */
    public moveTile(tileId: number, incrementScore: boolean) {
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

        if (incrementScore)
            this.score.set(this.score() + result);
        this.detectPattern();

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
            this.tiles.map(t => new Tile(t.value(), t.image(), t.inPattern())),
            this.patternIndex
        );
    }

    public restoreSnapshot(snapshot: GameSnapshot) {
        for (var i = 0; i < 16; i++) {
            this.tiles[i].image.set(snapshot.tiles[i].image());
            this.tiles[i].inPattern.set(snapshot.tiles[i].inPattern());
            this.tiles[i].value.set(snapshot.tiles[i].value());
        }
        this.setPattern(snapshot.patternIndex);
        this.detectPattern();
        this.score.set(this.score() + 1);
    }
}

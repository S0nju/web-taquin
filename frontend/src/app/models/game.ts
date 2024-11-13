import { BehaviorSubject } from "rxjs";
import { GridType } from "./gridtype";
import { Pattern } from "./pattern";
import { Player } from "./player";

export class Game {
    /**
     * Un tableau de tuiles. Contient 16 éléments, indicés de la manière suivante :
     * 0 = la case en haut à gauche, 4 = la case de la deuxième ligne à gauche, ...
     * 
     * Ce tableau associe, à chaque tuile, le numéro correspondant à l'image qu'il doit associer
     * (de 0 à 5 inclus). Il peut également contenir -1 si la tuile est vide.
     */
    private readonly tileSubjects = Array.from({length: 16}, () => new BehaviorSubject<number>(-1));
    public readonly tiles$ = this.tileSubjects.map(x => x.asObservable());

    private readonly patternSubject = new BehaviorSubject(new Pattern(-1, -1));
    public readonly pattern$ = this.patternSubject.asObservable();
    private patternIndex = -1;

    public readonly gridType: GridType;
    public player: Player;

    public endGame: boolean = false;

    constructor (player: Player, gridType: GridType) {
        this.gridType = gridType;
        this.player = player;
        
        for (let i = 0; i < 16; i++) {
            this.tileSubjects[i].next(gridType.initialPlacement[i]);
        }

        this.setPattern(0);
    }

    private detectPattern() {
        // c'est galère de vérifier juste les cases qui ont bougé donc pour faire un code
        // plus simple on va juste chercher dans toute la grille si le pattern est présent
        for (var y = 0; y < 4; y++) {
            for (var x = 0; x < 3; x++) {
                let leftTileId = y * 4 + x;
                let rightTileId = leftTileId + 1;

                if (this.tileSubjects[leftTileId].getValue() == this.patternSubject.getValue().left
                    && this.tileSubjects[rightTileId].getValue() == this.patternSubject.getValue().right) {
                    this.patternComplete();
                    return;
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
        }
    }

    private setPattern(index: number) {
        this.patternIndex = index;
        this.patternSubject.next(this.gridType.patterns[index]);
    }

    moveTile(tileId: number) {
        if (this.tileSubjects[tileId].value == -1) {
            console.log("Trying to move the empty tile.");
            return;
        }

        var x = tileId % 4;
        var y = Math.floor(tileId / 4);
        
        // on se balade sur la ligne pour voir si la case vide y est :
        var xResult = this.moveTileInDimension(x, xCoord => y*4 + xCoord);
        
        if (xResult == 0)
            xResult = this.moveTileInDimension(y, yCoord => yCoord*4 + x);
        
        if (xResult == 0) {
            console.log("Cannot move the tile.");
        } else {
            this.player.score += xResult;
            this.detectPattern();
        }

    }

    private moveTileInDimension(tileCoordinate: number, tileIdSupplier: (coordinate: number) => number): number {
        // coord représente soit x soit y selon la dimension choisie
        for (var coord = 0; coord < 4; coord++) {
            if (coord == tileCoordinate)
                continue;

            var tile = tileIdSupplier(coord);
            if (this.tileSubjects[tile].value == -1) {
                // on a trouvé la case vide dans la coordonnée
                var coordDiff = Math.abs(coord - tileCoordinate);

                if (coord < tileCoordinate) {
                    // la case vide est avant la case à déplacer
                    for (; coord < tileCoordinate; coord++) {
                        var nextTile = tileIdSupplier(coord+1);
                        this.tileSubjects[tile].next(this.tileSubjects[nextTile].value);
                        tile = nextTile;
                    }
                } else {
                    // la case vide est après la case à déplacer
                    for (; coord > tileCoordinate; coord--) {
                        var nextTile = tileIdSupplier(coord-1);
                        this.tileSubjects[tile].next(this.tileSubjects[nextTile].value);
                        tile = nextTile;
                    }
                }

                this.tileSubjects[tileIdSupplier(tileCoordinate)].next(-1);
                return coordDiff;
            }
        }
        return 0;
    }
}

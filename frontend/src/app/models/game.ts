import { BehaviorSubject } from "rxjs";
import { GridType } from "./gridtype";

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

    public readonly gridType: GridType;

    constructor (gridType: GridType) {
        this.gridType = gridType;
        
        for (let i = 0; i < 16; i++) {
            this.tileSubjects[i].next(gridType.initialPlacement[i]);
        }
    }

    moveTile(tileId: number) {
        console.log("Moving ", tileId);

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
            // TODO: manage score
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

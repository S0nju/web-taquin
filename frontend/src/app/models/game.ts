import { BehaviorSubject } from "rxjs";
import { GridType } from "./gridtype";

export class Game {
    private readonly tileSubjects = Array.from({length: 16}, () => new BehaviorSubject<number>(0));
    public readonly tiles$ = this.tileSubjects.map(x => x.asObservable());
    public readonly gridType: GridType;

    constructor (gridType: GridType) {
        this.gridType = gridType;
        
        for (let i = 0; i < 16; i++) {
            this.tileSubjects[i].next(gridType.initialPlacement[i]);
        }
    }
}

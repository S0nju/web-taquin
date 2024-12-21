import { Tile } from "./tile";

export class GameSnapshot {
    public constructor(public tiles: Tile[], public patternIndex: number) {
    }
}

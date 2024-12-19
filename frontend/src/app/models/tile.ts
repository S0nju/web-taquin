export class Tile {

    public value: number = -1;
    public image: string | null;
    public inPattern: boolean = false;

    public constructor(partial?: Partial<Tile>){
        Object.assign(this, partial);
    }

}

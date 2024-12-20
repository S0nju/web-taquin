import { signal } from "@angular/core";

export class Tile {

    public value;
    public image;
    public inPattern;

    public constructor(value?: number, image?: string, inPattern?: boolean){
        this.value = signal(value ?? -1);
        this.image = signal(image);
        this.inPattern = signal(inPattern ?? false);
    }

}

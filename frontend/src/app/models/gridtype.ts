import { Pattern } from "./pattern";

export class GridType {
    name: string
    imageURLs: string[]
    initialPlacement: number[]
    patterns: Pattern[]

    constructor(name: string, imageURLs: string[], initialPlacement: number[], patterns: Pattern[]) {
        this.name = name;
        this.imageURLs = imageURLs;
        this.initialPlacement = initialPlacement;
        this.patterns = patterns;
    }
}

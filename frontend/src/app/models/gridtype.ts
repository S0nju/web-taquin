export class GridType {
    name: string
    images: string[]

    constructor(name: string, images: string[]) {
        this.name = name;
        this.images = images;
    }

    getImageURL(index: number) {
        var img = this.images[index];
        return `${this.name}/${img}`;
    }
}

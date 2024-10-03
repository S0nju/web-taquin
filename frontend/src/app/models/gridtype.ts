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

export class GridTypeFactory {
    public static readonly GRID_TYPES: GridType[] = [
        new GridType("zelda", ["ganondorf.png", "link.jpeg", "navi.png", "skull kid.jpeg", "terry.webp", "zelda.png"]),
        new GridType("dev", ["angular.webp", "gitlab.webp", "java.webp", "npm.webp", "spring.webp", "ts.webp"])
      ];

      public static getByName(name: string): GridType {
        var type = this.GRID_TYPES.find(grid => grid.name == name);
        if (type == undefined) {
          throw new TypeError("Cannot find grid type " + name);
        }
        return type;
      }

      private constructor(){}
}


export class GridType {
    name: string
    images: string[]
    initialPlacement: number[]

    constructor(name: string, images: string[], initialPlacement: number[]) {
        this.name = name;
        this.images = images;
        this.initialPlacement = initialPlacement;
    }

    getImageURL(index: number) {
        var img = this.images[index];
        return `${this.name}/${img}`;
    }
}

export class GridTypeFactory {
    private static readonly INITIAL_PLACEMENT = Array.from(Array(16).keys()).map(i => i % 6);
    static {
      this.INITIAL_PLACEMENT[0] = -1; // 1re case est vide
    }
    public static readonly GRID_TYPES: GridType[] = [
        new GridType("zelda", ["ganondorf.png", "link.jpeg", "navi.png", "skull kid.jpeg", "terry.webp", "zelda.png"], this.INITIAL_PLACEMENT),
        new GridType("dev", ["angular.webp", "gitlab.webp", "java.webp", "npm.webp", "spring.webp", "ts.webp"], this.INITIAL_PLACEMENT)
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


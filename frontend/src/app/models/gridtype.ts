import { Pattern } from "./pattern";

export class GridType {
    name: string
    images: string[]
    initialPlacement: number[]
    patterns: Pattern[]

    constructor(name: string, images: string[], initialPlacement: number[], patterns: Pattern[]) {
        this.name = name;
        this.images = images;
        this.initialPlacement = initialPlacement;
        this.patterns = patterns;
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
        new GridType(
          "zelda",
          ["ganondorf.png", "link.jpeg", "navi.png", "skull kid.jpeg", "terry.webp", "zelda.png"],
          this.INITIAL_PLACEMENT,
          [new Pattern(1, 2, 2), new Pattern(4, 3, 3)]
        ),
        new GridType(
          "dev",
          ["angular.webp", "gitlab.webp", "java.webp", "npm.webp", "spring.webp", "ts.webp"],
          this.INITIAL_PLACEMENT,
          [new Pattern(0, 2, 2), new Pattern(5, 1, 3)]
        )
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


import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { GridType } from '../models/gridtype';

@Injectable({
  providedIn: 'root'
})
export class GridStateService {

  public static gridTypes: GridType[] = [
    new GridType("zelda", ["ganondorf.png", "link.jpeg", "navi.png", "skull kid.jpeg", "terry.webp", "zelda.png"]),
    new GridType("dev", ["angular.webp", "gitlab.webp", "java.webp", "npm.webp", "spring.webp", "ts.webp"])
  ];
  
  private gridType = GridStateService.gridTypes[0];

  private imagesSubjects = Array.from({length: 16}, () => new BehaviorSubject<string>("none.webp"));

  public tileImageURLs$ = this.imagesSubjects.map(x => x.asObservable());

  public getGridTypeByName(name: string): GridType {
    var type = GridStateService.gridTypes.find(grid => grid.name == name);
    if (type == undefined) {
      throw new TypeError("Cannot find grid type " + name);
    }
    return type;
  }

  public setTileImageNumber(tileIndex: number, imageNumber: number) {
    this.setTileImageURL(tileIndex, this.gridType.getImageURL(imageNumber));
  }

  private setTileImageURL(tileIndex: number, image: string) {
    this.imagesSubjects[tileIndex].next(image);
  }
}

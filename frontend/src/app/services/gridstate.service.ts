import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { GridType, GridTypeFactory } from '../models/gridtype';

@Injectable({
  providedIn: 'root'
})
export class GridStateService {
  
  private readonly gridType: GridType;

  private readonly imagesSubjects = Array.from({length: 16}, () => new BehaviorSubject<string>("none.webp"));

  public readonly tileImageURLs$ = this.imagesSubjects.map(x => x.asObservable());

  constructor() {
    this.gridType = GridTypeFactory.GRID_TYPES[0];
    for (let i = 0; i < 16; i++){
      this.setTileImageNumber(i, i % 6);
    }
  }

  public setTileImageNumber(tileIndex: number, imageNumber: number) {
    this.setTileImageURL(tileIndex, this.gridType.getImageURL(imageNumber));
  }

  private setTileImageURL(tileIndex: number, image: string) {
    this.imagesSubjects[tileIndex].next(image);
  }
}

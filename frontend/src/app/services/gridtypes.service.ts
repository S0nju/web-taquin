import { Injectable } from '@angular/core';
import { GridType } from '../models/gridtype';

@Injectable({
  providedIn: 'root'
})
export class GridTypesService {
  types: GridType[] = [
    new GridType("zelda", ["ganondorf.png", "link.jpeg", "navi.png", "skull kid.jpeg", "terry.webp", "zelda.png"])
  ];
  
  constructor() { }
  
  get(name: string): GridType | undefined {
    return this.types.find(grid => grid.name == name)
  }
}

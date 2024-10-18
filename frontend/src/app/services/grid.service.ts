import { Injectable } from '@angular/core';
import { GridTypeFactory } from '../models/gridtype';

@Injectable({
  providedIn: 'root'
})
export class GridService {
  public getGridTypes() {
    return GridTypeFactory.GRID_TYPES; // TODO chercher via l'API
  }
}

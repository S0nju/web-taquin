import { Injectable } from '@angular/core';
import { GridType } from '../models/gridtype';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GridService {
  public gridTypes: GridType[] | null = null

  constructor(httpClient: HttpClient) {
    httpClient.get<GridType[]>("/api/grids").subscribe(types => {
      console.log("Types de grilles disponibles :")
      console.log(types);
      return this.gridTypes = types;
    });
  }
}

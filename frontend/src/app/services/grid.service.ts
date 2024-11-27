import { inject, Injectable } from '@angular/core';
import { GridType } from '../models/gridtype';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GridService {
  public gridTypes: Promise<GridType[]> | null;

  private httpClient = inject(HttpClient);

  public getGridTypes() {
    if (this.gridTypes == null)
      this.gridTypes = lastValueFrom(this.httpClient.get<GridType[]>("/api/grids"));
    return this.gridTypes;
  }
}

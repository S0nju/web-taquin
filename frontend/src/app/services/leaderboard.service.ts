import { inject, Injectable } from '@angular/core';
import { Leaderboard } from '../models/leaderboard';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardService {
  private httpClient = inject(HttpClient);
  
  public getLeaderboard(gridName: string): Promise<Leaderboard> {
    return lastValueFrom(this.httpClient.get<Leaderboard>(`/api/score/leaderboard/${gridName}`, {}));
  }
}

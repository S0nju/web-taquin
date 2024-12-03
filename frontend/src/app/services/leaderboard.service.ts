import { inject, Injectable } from '@angular/core';
import { Leaderboard } from '../models/leaderboard';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { Player } from '../models/player';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardService {
  private httpClient = inject(HttpClient);
  
  public getLeaderboard(gridName: string): Promise<Leaderboard> {
    return lastValueFrom(this.httpClient.get<Leaderboard>(`/api/score/leaderboard/${gridName}`));
  }

  public postScore(player: Player): Promise<Player> {
    return lastValueFrom(this.httpClient.post<Player>('/api/score', player));
  }
}

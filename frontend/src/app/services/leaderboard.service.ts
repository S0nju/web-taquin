import { Injectable } from '@angular/core';
import { Leaderboard } from '../leaderboard';

@Injectable({
  providedIn: 'root'
})
export class LeaderboardService {
  public leaderboard: Leaderboard;

  constructor() { }
}

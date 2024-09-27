import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class MenudataService {
  private playerName: string = '';

  constructor() { }

  setPlayerName(playerName: string) {
    this.playerName = playerName;
  }

  getPlayerName(): string {
    return this.playerName;
  }
}

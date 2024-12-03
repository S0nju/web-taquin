export class Player {
    public readonly playerName: string;
    public score: number;
    public readonly gridName: string;

    constructor(name: string, score: number, gridName: string) {
        this.playerName = name;
        this.score = score;
        this.gridName = gridName;
        if (this.playerName === '') {
            this.playerName = this.randomName();
        }
    }

    public randomName(): string {
        const letters = 'abcdefghijklmnopqrstuvwxyz';
        const digits = '0123456789';
    
        let randomLetters = '';
        for (let i = 0; i < 6; i++) {
          randomLetters += letters.charAt(Math.floor(Math.random() * letters.length));
        }
    
        let randomDigits = '';
        for (let i = 0; i < 2; i++) {
          randomDigits += digits.charAt(Math.floor(Math.random() * digits.length));
        }
        
        let randomName = randomLetters + randomDigits;
        return randomName;
      }
}


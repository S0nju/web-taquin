export class Player {
    name: string;
    score: number;

    constructor(name: string, score: number) {
        this.name = name;
        this.score = score;
        if (this.name === '') {
            this.randomName();
        }
    }

    public randomName(): void {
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
    
        this.name = randomLetters + randomDigits;
      }
}


export class Pattern {
    readonly left: number;
    readonly right: number;
    readonly amount: number;

    constructor(left: number, right: number, amount: number) {
        this.left = left;
        this.right = right;
        this.amount = amount;
    }
}

export class Money {
    private readonly _value: number;

    constructor(value: number) {
        if (value === null || value === undefined || Money.isLessThanZero(value)) {
            throw new Error("value can not be null or less than 0");
        }
        this._value = value;
    }

    public getValue(): number {
        return this._value;
    }

    private static isLessThanZero(value: number): boolean {
        return value < 0;
    }
}

import { expect } from "chai";
import { Money } from "../../src/utils/money";

describe("MoneyTest", () => {
    it("testConstructorSuccess", () => {
        const money = new Money(1.0);
        expect(money.getValue()).to.equal(1.0);

        const money2 = new Money(0.0);
        expect(money2.getValue()).to.equal(0.0);
    });

    it("testConstructorFailure", () => {
        expect(() => new Money(-1.0)).to.throw(Error);
    });
});

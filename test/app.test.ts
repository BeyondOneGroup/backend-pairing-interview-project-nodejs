import { expect } from "chai";
import { createApp } from "../src/app";

describe("QuickbuyApplicationTests", () => {
    it("contextLoads", () => {
        const ctx = createApp();
        expect(ctx.app).to.not.be.undefined;
    });
});

import { expect } from "chai";
import { ItemAvailabilityManager } from "../../src/catalog/item-availability-manager";
import { ItemNotFoundException } from "../../src/catalog/item-not-found-exception";
import { ItemFixture } from "./item-fixture";

describe("ItemAvailabilityManagerTest", () => {
    let itemAvailabilityManager: ItemAvailabilityManager;
    let itemAvailability: Map<string, number>;

    beforeEach(() => {
        itemAvailability = new Map<string, number>();
        itemAvailability.set(ItemFixture.getItemOne().getId(), 10);
        itemAvailability.set(ItemFixture.getItemTwo().getId(), 0);
        itemAvailabilityManager = new ItemAvailabilityManager(itemAvailability);
    });

    it("getAvailableItemsTest", () => {
        const availableItems = itemAvailabilityManager.getAvailableItemQuantities();
        expect(availableItems).to.not.be.null;
    });

    it("getAvailableItemsShouldReturnAvailableItemsOnlyTest", () => {
        const availableItems = itemAvailabilityManager.getAvailableItemQuantities();
        expect(availableItems).to.not.be.null;
        expect(availableItems.size).to.equal(1);
    });

    it("getAllItemQuantitiesTest", () => {
        const items = itemAvailabilityManager.getAllItemQuantities();
        expect(items.size).to.equal(2);
    });

    it("setItemQuantityTest", () => {
        itemAvailabilityManager.setItemQuantity("newItem", 10);
        expect(itemAvailability.has("newItem")).to.be.true;
        expect(itemAvailability.get("newItem")).to.equal(10);
    });

    it("deleteTest", () => {
        const itemId = ItemFixture.getItemOne().getId();
        itemAvailabilityManager.delete(itemId);
        expect(itemAvailability.has(itemId)).to.be.false;
    });

    it("decrementQuantityTest", () => {
        const itemOne = ItemFixture.getItemOne();
        itemAvailabilityManager.decrementQuantity(itemOne.getId());
        expect(itemAvailability.get(itemOne.getId())).to.equal(9);
    });

    it("decrementQuantityForFakeItemShouldThrowException", () => {
        expect(() => itemAvailabilityManager.decrementQuantity("fakeItemId")).to.throw(ItemNotFoundException);
    });
});

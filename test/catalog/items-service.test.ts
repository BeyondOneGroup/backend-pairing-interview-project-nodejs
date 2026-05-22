import { expect } from "chai";
import sinon from "sinon";
import { ItemsService } from "../../src/catalog/items-service";
import { ItemStore } from "../../src/catalog/item-store";
import { ItemAvailabilityManager } from "../../src/catalog/item-availability-manager";
import { ItemNotFoundException } from "../../src/catalog/item-not-found-exception";
import { Item } from "../../src/catalog/item";
import { ItemFixture } from "./item-fixture";

describe("ItemsServiceTest", () => {
    let itemsService: ItemsService;
    let itemAvailabilityManager: sinon.SinonStubbedInstance<ItemAvailabilityManager>;
    let itemStore: sinon.SinonStubbedInstance<ItemStore>;

    beforeEach(() => {
        itemAvailabilityManager = sinon.createStubInstance(ItemAvailabilityManager);
        itemStore = sinon.createStubInstance(ItemStore);
        itemsService = new ItemsService(itemStore as unknown as ItemStore, itemAvailabilityManager as unknown as ItemAvailabilityManager);
    });

    it("getAllAvailableItemsTest", () => {
        const itemAvailabilityMap = new Map<string, number>();
        itemAvailabilityMap.set("item1", 10);
        const item = ItemFixture.getItemOne();

        itemAvailabilityManager.getAvailableItemQuantities.returns(itemAvailabilityMap);
        itemStore.get.withArgs("item1").returns(item);

        const availableItems = itemsService.getAllAvailableItems();
        expect(availableItems.length).to.equal(1);
    });

    it("getAllAvailableItemsTestShouldNotThrowErrorIfItemIsNotPresentButQuantityIsGreaterThanZero", () => {
        const itemAvailabilityMap = new Map<string, number>();
        itemAvailabilityMap.set("item1", 10);

        itemAvailabilityManager.getAvailableItemQuantities.returns(itemAvailabilityMap);
        itemStore.get.throws(new ItemNotFoundException("not found"));

        const availableItems = itemsService.getAllAvailableItems();
        expect(availableItems.length).to.equal(0);
    });

    it("getAllItemsTest", () => {
        const itemAvailabilityMap = new Map<string, number>();
        itemAvailabilityMap.set("item1", 10);
        itemAvailabilityMap.set("item2", 0);
        const item1 = ItemFixture.getItemOne();
        const item2 = ItemFixture.getItemTwo();

        itemAvailabilityManager.getAllItemQuantities.returns(itemAvailabilityMap);
        itemStore.get.withArgs("item1").returns(item1);
        itemStore.get.withArgs("item2").returns(item2);

        const availableItems = itemsService.getAllItems();
        expect(availableItems.length).to.equal(2);
    });

    it("getAllItemsTestShouldNotThrowErrorIfItemIsNotPresentButQuantityIsGreaterThanZero", () => {
        const itemAvailabilityMap = new Map<string, number>();
        itemAvailabilityMap.set("item1", 10);
        itemAvailabilityMap.set("item2", 0);

        itemAvailabilityManager.getAllItemQuantities.returns(itemAvailabilityMap);
        itemStore.get.throws(new ItemNotFoundException("not found"));

        const availableItems = itemsService.getAllItems();
        expect(availableItems.length).to.equal(0);
    });

    it("addItemTest", () => {
        const item = ItemFixture.getItemManagementItemDto();
        itemsService.addItem(item, 10);

        expect(itemStore.add.calledOnce).to.be.true;
        expect(itemStore.add.firstCall.args[0]).to.be.instanceOf(Item);
        expect(itemAvailabilityManager.setItemQuantity.calledOnce).to.be.true;
    });

    it("deleteTest", () => {
        const itemIdsDto = ["itemIdToDelete"];
        itemsService.delete(itemIdsDto);

        expect(itemStore.delete.calledOnce).to.be.true;
        expect(itemAvailabilityManager.delete.calledOnce).to.be.true;
    });
});

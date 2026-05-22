import { expect } from "chai";
import { Item } from "../../src/catalog/item";
import { ItemStore } from "../../src/catalog/item-store";
import { ItemNotFoundException } from "../../src/catalog/item-not-found-exception";
import { Money } from "../../src/utils/money";
import { ItemFixture } from "./item-fixture";

describe("ItemStoreTest", () => {
    let itemStore: ItemStore;
    let items: Map<string, Item>;

    beforeEach(() => {
        items = new Map<string, Item>();
        const item1 = ItemFixture.getItemOne();
        const item2 = ItemFixture.getItemTwo();
        items.set(item1.getId(), item1);
        items.set(item2.getId(), item2);
        itemStore = new ItemStore(items);
    });

    it("getTest", () => {
        const itemOne = ItemFixture.getItemOne();
        const item = itemStore.get(itemOne.getId());
        expect(item).to.not.be.null;
        expect(item.getId()).to.equal(itemOne.getId());
        expect(item.getName()).to.equal(itemOne.getName());
        expect(item.getDescription()).to.equal(itemOne.getDescription());
        expect(item.getPrice().getValue()).to.equal(itemOne.getPrice().getValue());
    });

    it("getTestShouldThrowException", () => {
        expect(() => itemStore.get("fakeItemId")).to.throw(ItemNotFoundException);
    });

    it("getAllItemsTest", () => {
        const all = itemStore.getAllItems();
        expect(all.length).to.equal(2);
    });

    it("addItemTest", () => {
        const item = Item.builder()
            .id("newItemId")
            .name("newName")
            .description("newDescription")
            .price(new Money(5.2))
            .cost(new Money(2.3))
            .build();
        itemStore.add(item);

        expect(items.has("newItemId")).to.be.true;
        const newItem = items.get("newItemId")!;
        expect(newItem.getName()).to.equal("newName");
        expect(newItem.getDescription()).to.equal("newDescription");
        expect(newItem.getPrice().getValue()).to.equal(new Money(5.2).getValue());
        expect(newItem.getCost().getValue()).to.equal(new Money(2.3).getValue());
    });

    it("deleteTest", () => {
        const itemId = ItemFixture.getItemOne().getId();
        itemStore.delete(itemId);
        expect(items.has(itemId)).to.be.false;
    });
});

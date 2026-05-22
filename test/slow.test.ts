import { expect } from "chai";
import { createApp, QuickbuyApp } from "../src/app";
import { ItemsManagementLine as ItemsManagementLineDto } from "../src/model/items-management/model/itemsManagementLine";
import { ItemFixture } from "./catalog/item-fixture";
import { OrderFixture } from "./orders/order-fixture";

describe("SlowTest", () => {
    let context: QuickbuyApp;

    beforeEach(() => {
        context = createApp();
    });

    it("itemQuantityShouldBeDecrementedIfOrderIsPlaced", () => {
        const itemManagementItemDto = ItemFixture.getItemManagementItemDto();
        const lineDto = new ItemsManagementLineDto();
        lineDto.item = itemManagementItemDto;
        lineDto.quantity = 2;
        context.itemsManagementController.upsert([lineDto]);

        const orderDto = OrderFixture.getOrderOne().toOrderDto();
        orderDto.items.forEach((orderItemDto) => { orderItemDto.id = itemManagementItemDto.id; });
        context.orderController.placeOrder([orderDto]);

        const inventory = context.itemsManagementController.getInventory();
        const updatedInventory = inventory.body;
        updatedInventory.forEach((line) => {
            if (line.item.id === itemManagementItemDto.id) {
                expect(line.quantity).to.equal(1);
            }
        });
    });
});

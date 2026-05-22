import { expect } from "chai";
import sinon from "sinon";
import { ItemsManagementController } from "../../src/catalog/items-management-controller";
import { ItemsService } from "../../src/catalog/items-service";
import { ItemsManagementLine as ItemsManagementLineDto } from "../../src/model/items-management/model/itemsManagementLine";
import { ItemFixture } from "./item-fixture";

describe("ItemsManagementControllerTest", () => {
    let itemsManagementController: ItemsManagementController;
    let itemsService: sinon.SinonStubbedInstance<ItemsService>;

    beforeEach(() => {
        itemsService = sinon.createStubInstance(ItemsService);
        itemsManagementController = new ItemsManagementController(itemsService as unknown as ItemsService);
    });

    it("getInventoryTest", () => {
        itemsService.getAllItems.returns([new ItemsManagementLineDto()]);
        const inventory = itemsManagementController.getInventory();
        expect(inventory.status).to.equal(200);
        expect(itemsService.getAllItems.calledOnce).to.be.true;
    });

    it("upsertTest", () => {
        const itemManagementItemDto = ItemFixture.getItemManagementItemDto();
        const quantity = 1;
        const lineDto = new ItemsManagementLineDto();
        lineDto.item = itemManagementItemDto;
        lineDto.quantity = quantity;
        const inputs = [lineDto];

        const result = itemsManagementController.upsert(inputs);
        expect(result.status).to.equal(200);
        const response = result.body[0];
        expect(response.quantity).to.equal(quantity);
        expect(response.item).to.equal(itemManagementItemDto);
        expect(itemsService.addItem.calledOnceWithExactly(itemManagementItemDto, quantity)).to.be.true;
    });

    it("deleteTest", () => {
        const itemIdsDto: string[] = [];
        const response = itemsManagementController.delete(itemIdsDto);
        expect(response.status).to.equal(200);
        expect(response.body).to.equal(itemIdsDto);
    });
});

import { expect } from "chai";
import sinon from "sinon";
import { ItemsController } from "../../src/catalog/items-controller";
import { ItemsService } from "../../src/catalog/items-service";
import { Line as LineDto } from "../../src/model/items/model/line";

describe("ItemsControllerTest", () => {
    let itemsController: ItemsController;
    let itemsService: sinon.SinonStubbedInstance<ItemsService>;

    beforeEach(() => {
        itemsService = sinon.createStubInstance(ItemsService);
        itemsController = new ItemsController(itemsService as unknown as ItemsService);
    });

    it("getInventory", () => {
        itemsService.getAllAvailableItems.returns([new LineDto()]);
        const inventory = itemsController.getItems();
        expect(inventory.status).to.equal(200);
        expect(itemsService.getAllAvailableItems.calledOnce).to.be.true;
    });
});

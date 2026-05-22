import { expect } from "chai";
import sinon from "sinon";
import { OfferController } from "../../src/offers/offer-controller";
import { OfferStore } from "../../src/offers/offer-store";
import { OfferFixture } from "./offer-fixture";

describe("OfferControllerTest", () => {
    let offerController: OfferController;
    let offerStore: sinon.SinonStubbedInstance<OfferStore>;

    beforeEach(() => {
        offerStore = sinon.createStubInstance(OfferStore);
        offerController = new OfferController(offerStore as unknown as OfferStore);
    });

    it("getOffers", () => {
        const offerDto = OfferFixture.getOfferOne().toOfferDto();
        const offerDtos = [offerDto];
        offerStore.getAllOffers.returns(offerDtos);

        const response = offerController.getOffers();
        expect(response.status).to.equal(200);
        expect(response.body).to.not.be.null;
        const responseOfferDtos = response.body;

        for (let i = 0; i < responseOfferDtos.length; i++) {
            expect(responseOfferDtos[i].id).to.equal(offerDtos[i].id);
            expect(responseOfferDtos[i].name).to.equal(offerDtos[i].name);
            expect(responseOfferDtos[i].description).to.equal(offerDtos[i].description);
            expect(responseOfferDtos[i].itemId).to.equal(offerDtos[i].itemId);
            expect(responseOfferDtos[i].quantityThreshold).to.equal(offerDtos[i].quantityThreshold);
            expect(responseOfferDtos[i].priceReduction).to.equal(offerDtos[i].priceReduction);
        }

        expect(offerStore.getAllOffers.calledOnce).to.be.true;
    });
});

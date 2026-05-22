import { expect } from "chai";
import sinon from "sinon";
import { OfferManagementController } from "../../src/offers/offer-management-controller";
import { OfferStore } from "../../src/offers/offer-store";
import { OffersManagementOffer as OffersManagementOfferDto } from "../../src/model/offers-management/model/offersManagementOffer";
import { OfferFixture } from "./offer-fixture";

describe("OfferManagementControllerTest", () => {
    let offerManagementController: OfferManagementController;
    let offerStore: sinon.SinonStubbedInstance<OfferStore>;

    beforeEach(() => {
        offerStore = sinon.createStubInstance(OfferStore);
        offerManagementController = new OfferManagementController(offerStore as unknown as OfferStore);
    });

    it("getOffers", () => {
        const dto = OfferFixture.getOfferOne().toOfferManagementOfferDto();
        const dtos = [dto];
        offerStore.getAllManagementOffers.returns(dtos);

        const response = offerManagementController.getOffers();
        expect(response).to.not.be.null;
        expect(response.status).to.equal(200);
        expect(response.body).to.not.be.null;
        assertListsEqual(dtos, response.body);
        expect(offerStore.getAllManagementOffers.calledOnce).to.be.true;
    });

    it("upsertTest", () => {
        const dtos = [OfferFixture.getOfferOne().toOfferManagementOfferDto()];
        const response = offerManagementController.upsert(dtos);

        expect(response).to.not.be.null;
        expect(response.status).to.equal(200);
        expect(response.body).to.not.be.null;
        assertListsEqual(dtos, response.body);
        expect(offerStore.addOffers.calledOnce).to.be.true;
    });

    it("deleteTest", () => {
        const offerOne = OfferFixture.getOfferOne();
        const offerIdsDto = [offerOne.getId()];

        offerManagementController.delete(offerIdsDto);
        expect(offerStore.delete.calledOnceWithExactly(offerOne.getId())).to.be.true;
    });

    function assertListsEqual(expectedList: OffersManagementOfferDto[], actualList: OffersManagementOfferDto[]) {
        for (let i = 0; i < actualList.length; i++) {
            const expected = expectedList[i];
            const actual = actualList[i];
            expect(actual.id).to.equal(expected.id);
            expect(actual.name).to.equal(expected.name);
            expect(actual.description).to.equal(expected.description);
            expect(actual.quantityThreshold).to.equal(expected.quantityThreshold);
            expect(actual.itemId).to.equal(expected.itemId);
            expect(actual.priceReduction).to.equal(expected.priceReduction);
        }
    }
});

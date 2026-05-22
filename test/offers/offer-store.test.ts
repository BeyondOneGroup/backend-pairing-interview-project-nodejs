import { expect } from "chai";
import { Offer } from "../../src/offers/offer";
import { OfferStore } from "../../src/offers/offer-store";
import { OfferFixture } from "./offer-fixture";

describe("OfferStoreTest", () => {
    let offerStore: OfferStore;
    let offers: Map<string, Offer>;

    beforeEach(() => {
        offers = new Map<string, Offer>();
        const offerOne = OfferFixture.getOfferOne();
        offers.set(offerOne.getId(), offerOne);
        offerStore = new OfferStore(offers);
    });

    it("getAllOffersTest", () => {
        const allOffers = offerStore.getAllOffers();
        expect(allOffers).to.not.be.null;
        allOffers.forEach((offerDto) => {
            const offer = offers.get(offerDto.id)!;
            expect(offerDto.id).to.equal(offer.getId());
            expect(offerDto.name).to.equal(offer.getName());
            expect(offerDto.description).to.equal(offer.getDescription());
            expect(offerDto.itemId).to.equal(offer.getItemId());
            expect(offerDto.quantityThreshold).to.equal(offer.getQuantityThreshold());
            expect(offerDto.priceReduction).to.equal(offer.getPriceReduction().getValue());
        });
    });

    it("getAllManagementOffersTest", () => {
        const allOffers = offerStore.getAllManagementOffers();
        expect(allOffers).to.not.be.null;
        allOffers.forEach((offerDto) => {
            const offer = offers.get(offerDto.id)!;
            expect(offerDto.id).to.equal(offer.getId());
            expect(offerDto.name).to.equal(offer.getName());
            expect(offerDto.description).to.equal(offer.getDescription());
            expect(offerDto.itemId).to.equal(offer.getItemId());
            expect(offerDto.quantityThreshold).to.equal(offer.getQuantityThreshold());
            expect(offerDto.priceReduction).to.equal(offer.getPriceReduction().getValue());
        });
    });

    it("addOffersTest", () => {
        const offerOne = OfferFixture.getOfferTwo();
        offerStore.addOffers(offerOne.toOfferManagementOfferDto());

        expect(offers.size).to.equal(2);

        const offer = offers.get(offerOne.getId())!;
        expect(offer.getId()).to.equal(offerOne.getId());
        expect(offer.getName()).to.equal(offerOne.getName());
        expect(offer.getDescription()).to.equal(offerOne.getDescription());
        expect(offer.getItemId()).to.equal(offerOne.getItemId());
        expect(offer.getQuantityThreshold()).to.equal(offerOne.getQuantityThreshold());
        expect(offer.getPriceReduction().getValue()).to.equal(offerOne.getPriceReduction().getValue());
    });

    it("deleteOffersTest", () => {
        const offerOne = OfferFixture.getOfferOne();
        offerStore.delete(offerOne.getId());
        expect(offers.has(offerOne.getId())).to.be.false;
    });
});

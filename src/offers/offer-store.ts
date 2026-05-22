import { Offer as OfferDto } from "../model/offers/model/offer";
import { OffersManagementOffer as OffersManagementOfferDto } from "../model/offers-management/model/offersManagementOffer";
import { Offer } from "./offer";

export class OfferStore {
    private readonly offers: Map<string, Offer>;

    constructor(offers: Map<string, Offer>) {
        this.offers = offers;
    }

    public getAllOffers(): OfferDto[] {
        return Array.from(this.offers.values()).map((o) => o.toOfferDto());
    }

    public getAllManagementOffers(): OffersManagementOfferDto[] {
        return Array.from(this.offers.values()).map((o) => o.toOfferManagementOfferDto());
    }

    public addOffers(dto: OffersManagementOfferDto): void {
        const offer = Offer.from(dto);
        this.offers.set(offer.getId(), offer);
    }

    public delete(offerId: string): void {
        this.offers.delete(offerId);
    }
}

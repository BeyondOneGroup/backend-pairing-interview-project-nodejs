import { Offer } from "../../src/offers/offer";
import { Money } from "../../src/utils/money";

export class OfferFixture {
    public static getOfferOne(): Offer {
        return Offer.builder()
            .id("offerOne")
            .description("offerOneDescription")
            .name("offerName")
            .itemId("offerOneItemId")
            .priceReduction(new Money(1))
            .quantityThreshold(5)
            .build();
    }

    public static getOfferTwo(): Offer {
        return Offer.builder()
            .id("offerTwo")
            .description("offerTwoDescription")
            .name("offerTwoName")
            .itemId("offerTwoItemId")
            .priceReduction(new Money(2))
            .quantityThreshold(2)
            .build();
    }
}

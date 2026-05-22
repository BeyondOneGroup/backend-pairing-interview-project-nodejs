import { Order } from "../../src/orders/order";
import { OrderItem } from "../../src/orders/order-item";
import { OrderOffer } from "../../src/orders/order-offer";
import { Money } from "../../src/utils/money";

export class OrderFixture {
    public static getOrderOne(): Order {
        const orderItem = OrderItem.builder()
            .id("OrderItemOne")
            .name("ItemOne")
            .originalPrice(new Money(15))
            .discountedPrice(new Money(10))
            .build();
        const orderOffer = OrderOffer.builder()
            .id("OrderOfferOne")
            .name("OfferOne")
            .itemId("Juice")
            .priceReduction(new Money(5))
            .quantityThreshold(2)
            .build();
        return Order.builder()
            .id("OrderOne")
            .items([orderItem])
            .offers([orderOffer])
            .build();
    }
}

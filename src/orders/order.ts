import { Order as OrderDto } from "../model/orders/model/order";
import { OrderItem } from "./order-item";
import { OrderOffer } from "./order-offer";

export interface OrderBuilder {
    id: string;
    items: OrderItem[];
    offers: OrderOffer[];
}

export class Order {
    public id: string;
    public items: OrderItem[];
    public offers: OrderOffer[];

    constructor(b: OrderBuilder) {
        this.id = b.id;
        this.items = b.items;
        this.offers = b.offers;
    }

    public static builder(): OrderBuilderImpl {
        return new OrderBuilderImpl();
    }

    public static from(orderDto: OrderDto): Order {
        const orderItems = orderDto.items.map(OrderItem.from);
        const orderOffers = orderDto.offers.map(OrderOffer.from);

        return Order.builder()
            .id(orderDto.id)
            .items(orderItems)
            .offers(orderOffers)
            .build();
    }

    public getId(): string { return this.id; }
    public getItems(): OrderItem[] { return this.items; }
    public getOffers(): OrderOffer[] { return this.offers; }

    public toOrderDto(): OrderDto {
        const orderDto = new OrderDto();
        orderDto.id = this.id;
        orderDto.items = this.items.map((i) => i.toOrderItemDto());
        orderDto.offers = this.offers.map((o) => o.toOrderOfferDto());
        return orderDto;
    }
}

export class OrderBuilderImpl {
    private _id!: string;
    private _items!: OrderItem[];
    private _offers!: OrderOffer[];
    id(v: string): this { this._id = v; return this; }
    items(v: OrderItem[]): this { this._items = v; return this; }
    offers(v: OrderOffer[]): this { this._offers = v; return this; }
    build(): Order {
        return new Order({ id: this._id, items: this._items, offers: this._offers });
    }
}

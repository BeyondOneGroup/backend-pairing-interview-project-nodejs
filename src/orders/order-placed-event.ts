import { Event } from "../utils/event";
import { Order } from "./order";

export interface OrderPlacedEventBuilder {
    name: string;
    order: Order;
    data?: unknown;
}

export class OrderPlacedEvent extends Event {
    public order!: Order;

    public static builder(): OrderPlacedEventBuilderImpl {
        return new OrderPlacedEventBuilderImpl();
    }
}

export class OrderPlacedEventBuilderImpl {
    private _name!: string;
    private _order!: Order;
    name(v: string): this { this._name = v; return this; }
    order(v: Order): this { this._order = v; return this; }
    build(): OrderPlacedEvent {
        const e = new OrderPlacedEvent();
        e.name = this._name;
        e.order = this._order;
        return e;
    }
}

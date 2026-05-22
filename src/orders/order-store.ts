import { Order } from "./order";
import { OrderNotFoundException } from "./order-not-found-exception";

export class OrderStore {
    private readonly store: Map<string, Order>;

    constructor(store: Map<string, Order>) {
        this.store = store;
    }

    public getOrder(orderId: string): Order {
        if (!this.store.has(orderId)) {
            throw new OrderNotFoundException("Unable to find order against id:{%s}", orderId);
        }
        return this.store.get(orderId)!;
    }

    public saveOrder(order: Order): void {
        this.store.set(order.getId(), order);
    }
}

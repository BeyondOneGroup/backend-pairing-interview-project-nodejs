import { EventEmitter } from "events";
import { OrderPlacedEvent } from "../orders/order-placed-event";
import { OrderService } from "../orders/order-service";
import { ItemAvailabilityManager } from "./item-availability-manager";
import { ItemNotFoundException } from "./item-not-found-exception";

export class OrderPlacedEventListener {
    private readonly itemAvailabilityManager: ItemAvailabilityManager;

    constructor(itemAvailabilityManager: ItemAvailabilityManager) {
        this.itemAvailabilityManager = itemAvailabilityManager;
    }

    public consume(event: OrderPlacedEvent): void {
        console.log(`Received event:${JSON.stringify(event)}`);

        const order = event.order;
        const items = order.getItems();

        items.forEach((item) => {
            try {
                this.itemAvailabilityManager.decrementQuantity(item.getId());
            } catch (e) {
                if (e instanceof ItemNotFoundException) {
                    console.log("Found a case where an order is placed with an item which is not present in store");
                } else {
                    throw e;
                }
            }
        });
    }

    public subscribe(emitter: EventEmitter): void {
        emitter.on(OrderService.ORDER_PLACED_EVENT_NAME, (event: OrderPlacedEvent) => this.consume(event));
    }
}

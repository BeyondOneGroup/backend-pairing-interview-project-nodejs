import { Order as OrderDto } from "../model/orders/model/order";
import { EventPublisher } from "../utils/event-publisher";
import { Order } from "./order";
import { OrderPlacedEvent } from "./order-placed-event";
import { OrderStore } from "./order-store";
import { OrderNotFoundException } from "./order-not-found-exception";

export class OrderService {
    public static readonly ORDER_PLACED_EVENT_NAME = "ORDER_PLACED";

    private readonly eventPublisher: EventPublisher;
    private readonly orderStore: OrderStore;

    constructor(eventPublisher: EventPublisher, orderStore: OrderStore) {
        this.eventPublisher = eventPublisher;
        this.orderStore = orderStore;
    }

    public placeOrder(orderDto: OrderDto): void {
        const order = Order.from(orderDto);
        this.orderStore.saveOrder(order);

        const event = OrderPlacedEvent.builder()
            .name(OrderService.ORDER_PLACED_EVENT_NAME)
            .order(order)
            .build();
        this.eventPublisher.publishEvent(event);
    }

    public getOrder(orderId: string): OrderDto | null {
        try {
            const order = this.orderStore.getOrder(orderId);
            return order.toOrderDto();
        } catch (e) {
            if (e instanceof OrderNotFoundException) {
                return null;
            }
            throw e;
        }
    }
}

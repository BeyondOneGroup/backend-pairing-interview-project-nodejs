import { expect } from "chai";
import sinon from "sinon";
import { OrderService } from "../../src/orders/order-service";
import { OrderStore } from "../../src/orders/order-store";
import { OrderNotFoundException } from "../../src/orders/order-not-found-exception";
import { EventPublisher } from "../../src/utils/event-publisher";
import { OrderPlacedEvent } from "../../src/orders/order-placed-event";
import { OrderItem } from "../../src/orders/order-item";
import { OrderOffer } from "../../src/orders/order-offer";
import { OrderItem as OrderItemDto } from "../../src/model/orders/model/orderItem";
import { OrderOffer as OrderOfferDto } from "../../src/model/orders/model/orderOffer";
import { OrderFixture } from "./order-fixture";

describe("OrderServiceTest", () => {
    let orderService: OrderService;
    let orderStore: sinon.SinonStubbedInstance<OrderStore>;
    let eventPublisher: sinon.SinonStubbedInstance<EventPublisher>;

    beforeEach(() => {
        orderStore = sinon.createStubInstance(OrderStore);
        eventPublisher = sinon.createStubInstance(EventPublisher);
        orderService = new OrderService(eventPublisher as unknown as EventPublisher, orderStore as unknown as OrderStore);
    });

    it("placeOrder", () => {
        const orderDto = OrderFixture.getOrderOne().toOrderDto();
        orderService.placeOrder(orderDto);

        expect(eventPublisher.publishEvent.calledOnce).to.be.true;
        expect(eventPublisher.publishEvent.firstCall.args[0]).to.be.instanceOf(OrderPlacedEvent);
        expect(orderStore.saveOrder.calledOnce).to.be.true;
    });

    it("getOrder", () => {
        const orderOne = OrderFixture.getOrderOne();
        orderStore.getOrder.withArgs(orderOne.getId()).returns(orderOne);

        const order = orderService.getOrder(orderOne.getId())!;

        expect(orderStore.getOrder.calledOnceWithExactly(orderOne.getId())).to.be.true;
        for (let i = 0; i < order.items.length; i++) {
            assertItemsEqual(orderOne.getItems()[i], order.items[i]);
        }
        for (let i = 0; i < order.offers.length; i++) {
            assertOffersEqual(orderOne.getOffers()[i], order.offers[i]);
        }
    });

    it("getOrderShouldReturnNull", () => {
        const orderOne = OrderFixture.getOrderOne();
        orderStore.getOrder.throws(new OrderNotFoundException("not found"));

        const orderDto = orderService.getOrder(orderOne.getId());
        expect(orderDto).to.be.null;
        expect(orderStore.getOrder.calledOnceWithExactly(orderOne.getId())).to.be.true;
    });

    function assertItemsEqual(expected: OrderItem, actual: OrderItemDto) {
        expect(actual.id).to.equal(expected.getId());
        expect(actual.name).to.equal(expected.getName());
        expect(actual.discountedPrice).to.equal(expected.getDiscountedPrice().getValue());
        expect(actual.originalPrice).to.equal(expected.getOriginalPrice().getValue());
    }

    function assertOffersEqual(expected: OrderOffer, actual: OrderOfferDto) {
        expect(actual.id).to.equal(expected.getId());
        expect(actual.name).to.equal(expected.getName());
        expect(actual.itemId).to.equal(expected.getItemId());
        expect(actual.priceReduction).to.equal(expected.getPriceReduction().getValue());
        expect(actual.quantityThreshold).to.equal(expected.getQuantityThreshold());
    }
});

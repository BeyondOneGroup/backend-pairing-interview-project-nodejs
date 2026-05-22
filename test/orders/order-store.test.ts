import { expect } from "chai";
import { Order } from "../../src/orders/order";
import { OrderItem } from "../../src/orders/order-item";
import { OrderOffer } from "../../src/orders/order-offer";
import { OrderStore } from "../../src/orders/order-store";
import { OrderNotFoundException } from "../../src/orders/order-not-found-exception";
import { OrderFixture } from "./order-fixture";

describe("OrderStoreTest", () => {
    let orderStore: OrderStore;
    let orders: Map<string, Order>;

    beforeEach(() => {
        const order = OrderFixture.getOrderOne();
        orders = new Map<string, Order>();
        orders.set(order.getId(), order);
        orderStore = new OrderStore(orders);
    });

    it("getOrderTest", () => {
        const orderOne = OrderFixture.getOrderOne();
        const order = orderStore.getOrder(orderOne.getId());
        expect(order).to.not.be.null;
        expect(order.getId()).to.equal(orderOne.getId());

        for (let i = 0; i < order.getItems().length; i++) {
            assertItemsEqual(orderOne.getItems()[i], order.getItems()[i]);
        }
        for (let i = 0; i < order.getOffers().length; i++) {
            assertOffersEqual(orderOne.getOffers()[i], order.getOffers()[i]);
        }
    });

    it("getOrderTestShouldThrowException", () => {
        expect(() => orderStore.getOrder("fakeOrderId")).to.throw(OrderNotFoundException);
    });

    it("placeOrderTest", () => {
        const order = OrderFixture.getOrderOne();
        orderStore.saveOrder(order);

        expect(orders.has(order.getId())).to.be.true;

        const placed = orders.get(order.getId())!;
        for (let i = 0; i < order.getItems().length; i++) {
            assertItemsEqual(placed.getItems()[i], order.getItems()[i]);
        }
        for (let i = 0; i < order.getOffers().length; i++) {
            assertOffersEqual(placed.getOffers()[i], order.getOffers()[i]);
        }
    });

    function assertItemsEqual(expected: OrderItem, actual: OrderItem) {
        expect(actual.getId()).to.equal(expected.getId());
        expect(actual.getName()).to.equal(expected.getName());
        expect(actual.getDiscountedPrice().getValue()).to.equal(expected.getDiscountedPrice().getValue());
        expect(actual.getOriginalPrice().getValue()).to.equal(expected.getOriginalPrice().getValue());
    }

    function assertOffersEqual(expected: OrderOffer, actual: OrderOffer) {
        expect(actual.getId()).to.equal(expected.getId());
        expect(actual.getName()).to.equal(expected.getName());
        expect(actual.getItemId()).to.equal(expected.getItemId());
        expect(actual.getPriceReduction().getValue()).to.equal(expected.getPriceReduction().getValue());
        expect(actual.getQuantityThreshold()).to.equal(expected.getQuantityThreshold());
    }
});

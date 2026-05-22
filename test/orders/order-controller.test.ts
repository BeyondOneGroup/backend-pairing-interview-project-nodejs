import { expect } from "chai";
import sinon from "sinon";
import { OrderController } from "../../src/orders/order-controller";
import { OrderService } from "../../src/orders/order-service";
import { Order as OrderDto } from "../../src/model/orders/model/order";

describe("OrderControllerTest", () => {
    let orderController: OrderController;
    let orderService: sinon.SinonStubbedInstance<OrderService>;

    beforeEach(() => {
        orderService = sinon.createStubInstance(OrderService);
        orderController = new OrderController(orderService as unknown as OrderService);
    });

    it("getOrdersTest", () => {
        const ids = ["orderId1"];
        const response = orderController.getOrder(ids);
        expect(response.status).to.equal(200);
        expect(orderService.getOrder.calledOnce).to.be.true;
    });

    it("getOrdersTestShouldNotFailOnInvalidOrderIds", () => {
        const ids = ["orderId1"];
        orderService.getOrder.returns(null);

        const response = orderController.getOrder(ids);
        expect(response.body.length).to.equal(0);
        expect(orderService.getOrder.calledOnce).to.be.true;
    });

    it("placeOrdersTest", () => {
        const orderDtos = [new OrderDto()];
        const response = orderController.placeOrder(orderDtos);
        expect(response.status).to.equal(200);
        expect(orderService.placeOrder.calledOnce).to.be.true;
    });
});

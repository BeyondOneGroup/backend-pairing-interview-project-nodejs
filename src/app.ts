import express, { Express } from "express";
import { EventEmitter } from "events";

import { EventPublisher } from "./utils/event-publisher";

import { Item } from "./catalog/item";
import { ItemStore } from "./catalog/item-store";
import { ItemAvailabilityManager } from "./catalog/item-availability-manager";
import { ItemsService } from "./catalog/items-service";
import { ItemsController } from "./catalog/items-controller";
import { ItemsManagementController } from "./catalog/items-management-controller";
import { OrderPlacedEventListener } from "./catalog/order-placed-event-listener";

import { Order } from "./orders/order";
import { OrderStore } from "./orders/order-store";
import { OrderService } from "./orders/order-service";
import { OrderController } from "./orders/order-controller";

import { Offer } from "./offers/offer";
import { OfferStore } from "./offers/offer-store";
import { OfferController } from "./offers/offer-controller";
import { OfferManagementController } from "./offers/offer-management-controller";

export interface QuickbuyApp {
    app: Express;
    itemsController: ItemsController;
    itemsManagementController: ItemsManagementController;
    orderController: OrderController;
    offerController: OfferController;
    offerManagementController: OfferManagementController;
}

export function createApp(): QuickbuyApp {
    const itemsMap = new Map<string, Item>();
    const itemQuantityMap = new Map<string, number>();
    const orderMap = new Map<string, Order>();
    const offerMap = new Map<string, Offer>();

    const eventEmitter = new EventEmitter();
    const eventPublisher = new EventPublisher(eventEmitter);

    const itemStore = new ItemStore(itemsMap);
    const itemAvailabilityManager = new ItemAvailabilityManager(itemQuantityMap);
    const itemsService = new ItemsService(itemStore, itemAvailabilityManager);

    const orderStore = new OrderStore(orderMap);
    const orderService = new OrderService(eventPublisher, orderStore);

    const offerStore = new OfferStore(offerMap);

    const itemsController = new ItemsController(itemsService);
    const itemsManagementController = new ItemsManagementController(itemsService);
    const orderController = new OrderController(orderService);
    const offerController = new OfferController(offerStore);
    const offerManagementController = new OfferManagementController(offerStore);

    const orderPlacedEventListener = new OrderPlacedEventListener(itemAvailabilityManager);
    orderPlacedEventListener.subscribe(eventEmitter);

    const app = express();
    app.use(express.json());
    app.use("/items", itemsController.router());
    app.use("/items-management", itemsManagementController.router());
    app.use("/orders", orderController.router());
    app.use("/offers", offerController.router());
    app.use("/offers-management", offerManagementController.router());

    return {
        app,
        itemsController,
        itemsManagementController,
        orderController,
        offerController,
        offerManagementController,
    };
}

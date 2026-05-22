import { Router, Request, Response } from "express";
import { Order as OrderDto } from "../model/orders/model/order";
import { OrderService } from "./order-service";

export class OrderController {
    private readonly orderService: OrderService;

    constructor(orderService: OrderService) {
        this.orderService = orderService;
    }

    public getOrder(orderIds: string[]): { status: number; body: OrderDto[] } {
        const orderDtos: OrderDto[] = orderIds
            .map((id) => this.orderService.getOrder(id))
            .filter((o): o is OrderDto => o !== null);
        return { status: 200, body: orderDtos };
    }

    public placeOrder(orderDtos: OrderDto[]): { status: number; body: OrderDto[] } {
        orderDtos.forEach((dto) => this.orderService.placeOrder(dto));
        return { status: 200, body: orderDtos };
    }

    public router(): Router {
        const router = Router();
        router.get("/", (req: Request, res: Response) => {
            const raw = req.query["orderIds[]"];
            const orderIds: string[] = Array.isArray(raw)
                ? (raw as string[])
                : raw !== undefined
                    ? [raw as string]
                    : [];
            const result = this.getOrder(orderIds);
            res.status(result.status).json(result.body);
        });
        router.post("/", (req: Request, res: Response) => {
            const result = this.placeOrder(req.body as OrderDto[]);
            res.status(result.status).json(result.body);
        });
        return router;
    }
}

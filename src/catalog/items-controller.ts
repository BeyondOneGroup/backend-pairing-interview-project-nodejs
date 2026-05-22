import { Router, Request, Response } from "express";
import { Line as LineDto } from "../model/items/model/line";
import { ItemsService } from "./items-service";

export class ItemsController {
    private readonly itemsService: ItemsService;

    constructor(itemsService: ItemsService) {
        this.itemsService = itemsService;
    }

    public getItems(): { status: number; body: LineDto[] } {
        const availableItems = this.itemsService.getAllAvailableItems();
        return { status: 200, body: availableItems };
    }

    public router(): Router {
        const router = Router();
        router.get("/", (_req: Request, res: Response) => {
            const result = this.getItems();
            res.status(result.status).json(result.body);
        });
        return router;
    }
}

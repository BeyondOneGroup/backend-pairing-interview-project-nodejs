import { Router, Request, Response } from "express";
import { ItemsManagementLine as ItemsManagementLineDto } from "../model/items-management/model/itemsManagementLine";
import { ItemsService, ItemIdsDto } from "./items-service";

export class ItemsManagementController {
    private readonly itemsService: ItemsService;

    constructor(itemsService: ItemsService) {
        this.itemsService = itemsService;
    }

    public getInventory(): { status: number; body: ItemsManagementLineDto[] } {
        const items = this.itemsService.getAllItems();
        return { status: 200, body: items };
    }

    public upsert(itemsManagementLineDtos: ItemsManagementLineDto[]): { status: number; body: ItemsManagementLineDto[] } {
        itemsManagementLineDtos.forEach((line) => this.itemsService.addItem(line.item, line.quantity));
        return { status: 200, body: itemsManagementLineDtos };
    }

    public delete(itemIdsDto: ItemIdsDto): { status: number; body: ItemIdsDto } {
        this.itemsService.delete(itemIdsDto);
        return { status: 200, body: itemIdsDto };
    }

    public router(): Router {
        const router = Router();
        router.get("/", (_req: Request, res: Response) => {
            const result = this.getInventory();
            res.status(result.status).json(result.body);
        });
        router.post("/", (req: Request, res: Response) => {
            const result = this.upsert(req.body as ItemsManagementLineDto[]);
            res.status(result.status).json(result.body);
        });
        router.delete("/", (req: Request, res: Response) => {
            const result = this.delete(req.body as ItemIdsDto);
            res.status(result.status).json(result.body);
        });
        return router;
    }
}

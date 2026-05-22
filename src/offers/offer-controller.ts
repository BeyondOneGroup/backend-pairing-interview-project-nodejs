import { Router, Request, Response } from "express";
import { Offer as OfferDto } from "../model/offers/model/offer";
import { OfferStore } from "./offer-store";

export class OfferController {
    private readonly offerStore: OfferStore;

    constructor(offerStore: OfferStore) {
        this.offerStore = offerStore;
    }

    public getOffers(): { status: number; body: OfferDto[] } {
        const offers = this.offerStore.getAllOffers();
        return { status: 200, body: offers };
    }

    public router(): Router {
        const router = Router();
        router.get("/", (_req: Request, res: Response) => {
            const result = this.getOffers();
            res.status(result.status).json(result.body);
        });
        return router;
    }
}

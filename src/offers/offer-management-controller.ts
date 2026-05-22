import { Router, Request, Response } from "express";
import { OffersManagementOffer as OffersManagementOfferDto } from "../model/offers-management/model/offersManagementOffer";
import { OfferStore } from "./offer-store";

export type OfferIdsDto = string[];

export class OfferManagementController {
    private readonly offerStore: OfferStore;

    constructor(offerStore: OfferStore) {
        this.offerStore = offerStore;
    }

    public getOffers(): { status: number; body: OffersManagementOfferDto[] } {
        const allOffers = this.offerStore.getAllManagementOffers();
        return { status: 200, body: allOffers };
    }

    public upsert(offersManagementOfferDtos: OffersManagementOfferDto[]): { status: number; body: OffersManagementOfferDto[] } {
        offersManagementOfferDtos.forEach((dto) => this.offerStore.addOffers(dto));
        return { status: 200, body: offersManagementOfferDtos };
    }

    public delete(offerIdsDto: OfferIdsDto): { status: number; body: OfferIdsDto } {
        offerIdsDto.forEach((id) => this.offerStore.delete(id));
        return { status: 200, body: offerIdsDto };
    }

    public router(): Router {
        const router = Router();
        router.get("/", (_req: Request, res: Response) => {
            const result = this.getOffers();
            res.status(result.status).json(result.body);
        });
        router.post("/", (req: Request, res: Response) => {
            const result = this.upsert(req.body as OffersManagementOfferDto[]);
            res.status(result.status).json(result.body);
        });
        router.delete("/", (req: Request, res: Response) => {
            const result = this.delete(req.body as OfferIdsDto);
            res.status(result.status).json(result.body);
        });
        return router;
    }
}

import { Offer as OfferDto } from "../model/offers/model/offer";
import { OffersManagementOffer as OffersManagementOfferDto } from "../model/offers-management/model/offersManagementOffer";
import { Money } from "../utils/money";

export interface OfferBuilder {
    id: string;
    name: string;
    description: string;
    itemId: string;
    priceReduction: Money;
    quantityThreshold: number;
}

export class Offer {
    public id: string;
    public name: string;
    public description: string;
    public itemId: string;
    public priceReduction: Money;
    public quantityThreshold: number;

    constructor(b: OfferBuilder) {
        this.id = b.id;
        this.name = b.name;
        this.description = b.description;
        this.itemId = b.itemId;
        this.priceReduction = b.priceReduction;
        this.quantityThreshold = b.quantityThreshold;
    }

    public static builder(): OfferBuilderImpl {
        return new OfferBuilderImpl();
    }

    public static from(dto: OffersManagementOfferDto): Offer {
        return Offer.builder()
            .id(dto.id)
            .description(dto.description)
            .name(dto.name)
            .itemId(dto.itemId)
            .priceReduction(new Money(dto.priceReduction))
            .quantityThreshold(dto.quantityThreshold)
            .build();
    }

    public getId(): string { return this.id; }
    public getName(): string { return this.name; }
    public getDescription(): string { return this.description; }
    public getItemId(): string { return this.itemId; }
    public getPriceReduction(): Money { return this.priceReduction; }
    public getQuantityThreshold(): number { return this.quantityThreshold; }

    public toOfferDto(): OfferDto {
        const dto = new OfferDto();
        dto.id = this.id;
        dto.name = this.name;
        dto.itemId = this.itemId;
        dto.description = this.description;
        dto.quantityThreshold = this.quantityThreshold;
        dto.priceReduction = this.priceReduction.getValue();
        return dto;
    }

    public toOfferManagementOfferDto(): OffersManagementOfferDto {
        const dto = new OffersManagementOfferDto();
        dto.id = this.id;
        dto.name = this.name;
        dto.itemId = this.itemId;
        dto.description = this.description;
        dto.quantityThreshold = this.quantityThreshold;
        dto.priceReduction = this.priceReduction.getValue();
        return dto;
    }
}

export class OfferBuilderImpl {
    private _id!: string;
    private _name!: string;
    private _description!: string;
    private _itemId!: string;
    private _priceReduction!: Money;
    private _quantityThreshold!: number;
    id(v: string): this { this._id = v; return this; }
    name(v: string): this { this._name = v; return this; }
    description(v: string): this { this._description = v; return this; }
    itemId(v: string): this { this._itemId = v; return this; }
    priceReduction(v: Money): this { this._priceReduction = v; return this; }
    quantityThreshold(v: number): this { this._quantityThreshold = v; return this; }
    build(): Offer {
        return new Offer({
            id: this._id,
            name: this._name,
            description: this._description,
            itemId: this._itemId,
            priceReduction: this._priceReduction,
            quantityThreshold: this._quantityThreshold,
        });
    }
}

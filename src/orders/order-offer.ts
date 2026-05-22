import { OrderOffer as OrderOfferDto } from "../model/orders/model/orderOffer";
import { Money } from "../utils/money";

export interface OrderOfferBuilder {
    id: string;
    name: string;
    itemId: string;
    priceReduction: Money;
    quantityThreshold: number;
}

export class OrderOffer {
    public id: string;
    public name: string;
    public itemId: string;
    public priceReduction: Money;
    public quantityThreshold: number;

    constructor(b: OrderOfferBuilder) {
        this.id = b.id;
        this.name = b.name;
        this.itemId = b.itemId;
        this.priceReduction = b.priceReduction;
        this.quantityThreshold = b.quantityThreshold;
    }

    public static builder(): OrderOfferBuilderImpl {
        return new OrderOfferBuilderImpl();
    }

    public static from(offer: OrderOfferDto): OrderOffer {
        return OrderOffer.builder()
            .id(offer.id)
            .name(offer.name)
            .itemId(offer.itemId)
            .quantityThreshold(offer.quantityThreshold as number)
            .priceReduction(new Money(offer.priceReduction))
            .build();
    }

    public getId(): string { return this.id; }
    public getName(): string { return this.name; }
    public getItemId(): string { return this.itemId; }
    public getPriceReduction(): Money { return this.priceReduction; }
    public getQuantityThreshold(): number { return this.quantityThreshold; }

    public toOrderOfferDto(): OrderOfferDto {
        const dto = new OrderOfferDto();
        dto.id = this.id;
        dto.name = this.name;
        dto.itemId = this.itemId;
        dto.priceReduction = this.priceReduction.getValue();
        dto.quantityThreshold = this.quantityThreshold;
        return dto;
    }
}

export class OrderOfferBuilderImpl {
    private _id!: string;
    private _name!: string;
    private _itemId!: string;
    private _priceReduction!: Money;
    private _quantityThreshold!: number;
    id(v: string): this { this._id = v; return this; }
    name(v: string): this { this._name = v; return this; }
    itemId(v: string): this { this._itemId = v; return this; }
    priceReduction(v: Money): this { this._priceReduction = v; return this; }
    quantityThreshold(v: number): this { this._quantityThreshold = v; return this; }
    build(): OrderOffer {
        return new OrderOffer({
            id: this._id,
            name: this._name,
            itemId: this._itemId,
            priceReduction: this._priceReduction,
            quantityThreshold: this._quantityThreshold,
        });
    }
}

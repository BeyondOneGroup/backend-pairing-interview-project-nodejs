import { OrderItem as OrderItemDto } from "../model/orders/model/orderItem";
import { Money } from "../utils/money";

export interface OrderItemBuilder {
    id: string;
    name: string;
    originalPrice: Money;
    discountedPrice: Money;
}

export class OrderItem {
    public id: string;
    public name: string;
    public originalPrice: Money;
    public discountedPrice: Money;

    constructor(b: OrderItemBuilder) {
        this.id = b.id;
        this.name = b.name;
        this.originalPrice = b.originalPrice;
        this.discountedPrice = b.discountedPrice;
    }

    public static builder(): OrderItemBuilderImpl {
        return new OrderItemBuilderImpl();
    }

    public static from(item: OrderItemDto): OrderItem {
        return OrderItem.builder()
            .id(item.id)
            .name(item.name as string)
            .originalPrice(new Money(item.originalPrice))
            .discountedPrice(new Money(item.discountedPrice))
            .build();
    }

    public getId(): string { return this.id; }
    public getName(): string { return this.name; }
    public getOriginalPrice(): Money { return this.originalPrice; }
    public getDiscountedPrice(): Money { return this.discountedPrice; }

    public toOrderItemDto(): OrderItemDto {
        const dto = new OrderItemDto();
        dto.id = this.id;
        dto.name = this.name;
        dto.discountedPrice = this.discountedPrice.getValue();
        dto.originalPrice = this.originalPrice.getValue();
        return dto;
    }
}

export class OrderItemBuilderImpl {
    private _id!: string;
    private _name!: string;
    private _originalPrice!: Money;
    private _discountedPrice!: Money;
    id(v: string): this { this._id = v; return this; }
    name(v: string): this { this._name = v; return this; }
    originalPrice(v: Money): this { this._originalPrice = v; return this; }
    discountedPrice(v: Money): this { this._discountedPrice = v; return this; }
    build(): OrderItem {
        return new OrderItem({
            id: this._id,
            name: this._name,
            originalPrice: this._originalPrice,
            discountedPrice: this._discountedPrice,
        });
    }
}

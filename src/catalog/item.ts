import { Item as ItemDto } from "../model/items/model/item";
import { ItemsManagementItem as ItemsManagementItemDto } from "../model/items-management/model/itemsManagementItem";
import { Money } from "../utils/money";

export interface ItemBuilder {
    id: string;
    name: string;
    description: string;
    price: Money;
    cost: Money;
}

export class Item {
    public id: string;
    public name: string;
    public description: string;
    public price: Money;
    public cost: Money;

    constructor(builder: ItemBuilder) {
        this.id = builder.id;
        this.name = builder.name;
        this.description = builder.description;
        this.price = builder.price;
        this.cost = builder.cost;
    }

    public static builder(): ItemBuilderImpl {
        return new ItemBuilderImpl();
    }

    public static from(itemsManagementItemDto: ItemsManagementItemDto): Item {
        return Item.builder()
            .id(itemsManagementItemDto.id)
            .name(itemsManagementItemDto.name)
            .description(itemsManagementItemDto.description)
            .price(new Money(itemsManagementItemDto.price))
            .cost(new Money(itemsManagementItemDto.cost))
            .build();
    }

    public getId(): string { return this.id; }
    public getName(): string { return this.name; }
    public getDescription(): string { return this.description; }
    public getPrice(): Money { return this.price; }
    public getCost(): Money { return this.cost; }

    public toItemDto(): ItemDto {
        const itemDto = new ItemDto();
        itemDto.id = this.id;
        itemDto.description = this.description;
        itemDto.name = this.name;
        itemDto.price = this.price.getValue();
        return itemDto;
    }

    public toItemsManagementItemDto(): ItemsManagementItemDto {
        const dto = new ItemsManagementItemDto();
        dto.id = this.id;
        dto.description = this.description;
        dto.name = this.name;
        dto.price = this.price.getValue();
        dto.cost = this.cost.getValue();
        return dto;
    }
}

export class ItemBuilderImpl {
    private _id!: string;
    private _name!: string;
    private _description!: string;
    private _price!: Money;
    private _cost!: Money;

    id(v: string): this { this._id = v; return this; }
    name(v: string): this { this._name = v; return this; }
    description(v: string): this { this._description = v; return this; }
    price(v: Money): this { this._price = v; return this; }
    cost(v: Money): this { this._cost = v; return this; }

    build(): Item {
        return new Item({
            id: this._id,
            name: this._name,
            description: this._description,
            price: this._price,
            cost: this._cost,
        });
    }
}

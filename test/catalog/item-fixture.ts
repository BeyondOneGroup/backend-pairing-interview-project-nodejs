import { Item } from "../../src/catalog/item";
import { ItemsManagementItem as ItemsManagementItemDto } from "../../src/model/items-management/model/itemsManagementItem";
import { Money } from "../../src/utils/money";

export class ItemFixture {
    public static getItemOne(): Item {
        return Item.builder()
            .id("item1")
            .name("Bottle")
            .description("Water bottle")
            .price(new Money(10.4))
            .cost(new Money(10.4))
            .build();
    }

    public static getItemTwo(): Item {
        return Item.builder()
            .id("item2")
            .name("Bubble")
            .description("Mint flavoured bubble")
            .price(new Money(2.5))
            .cost(new Money(1.0))
            .build();
    }

    public static getItemThree(): Item {
        return Item.builder()
            .id("item3")
            .name("Chips")
            .description("Crunchy chips")
            .price(new Money(1.5))
            .cost(new Money(1.0))
            .build();
    }

    public static getItemManagementItemDto(): ItemsManagementItemDto {
        const dto = new ItemsManagementItemDto();
        dto.id = "itemId";
        dto.name = "itemName";
        dto.description = "itemDescription";
        dto.price = 1.3;
        dto.cost = 0.5;
        return dto;
    }
}

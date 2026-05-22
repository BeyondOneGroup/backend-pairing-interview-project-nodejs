import { Line as LineDto } from "../model/items/model/line";
import { ItemsManagementLine as ItemsManagementLineDto } from "../model/items-management/model/itemsManagementLine";
import { ItemsManagementItem as ItemsManagementItemDto } from "../model/items-management/model/itemsManagementItem";
import { Item } from "./item";
import { ItemStore } from "./item-store";
import { ItemAvailabilityManager } from "./item-availability-manager";
import { ItemNotFoundException } from "./item-not-found-exception";

export type ItemIdsDto = string[];

export class ItemsService {
    readonly itemStore: ItemStore;
    readonly itemAvailabilityManager: ItemAvailabilityManager;

    constructor(itemStore: ItemStore, itemAvailabilityManager: ItemAvailabilityManager) {
        this.itemStore = itemStore;
        this.itemAvailabilityManager = itemAvailabilityManager;
    }

    public getAllAvailableItems(): LineDto[] {
        const availableItemQuantities = this.itemAvailabilityManager.getAvailableItemQuantities();
        const result: LineDto[] = [];
        for (const [itemId, quantity] of availableItemQuantities.entries()) {
            const lineDto = this.getLineDto(itemId, quantity);
            if (lineDto !== null) {
                result.push(lineDto);
            }
        }
        return result;
    }

    public getAllItems(): ItemsManagementLineDto[] {
        const itemQuantities = this.itemAvailabilityManager.getAllItemQuantities();
        const result: ItemsManagementLineDto[] = [];
        for (const [itemId, quantity] of itemQuantities.entries()) {
            const lineDto = this.getItemsManagementLineDto(itemId, quantity);
            if (lineDto !== null) {
                result.push(lineDto);
            }
        }
        return result;
    }

    private getLineDto(itemId: string, quantity: number): LineDto | null {
        const item = this.getItem(itemId);
        if (item === null) {
            console.log("Found a case where item quantity is greater than 0 but item is not present in store");
            return null;
        }
        const itemDto = item.toItemDto();
        const lineDto = new LineDto();
        lineDto.quantity = quantity;
        lineDto.item = itemDto;
        return lineDto;
    }

    private getItem(itemId: string): Item | null {
        try {
            return this.itemStore.get(itemId);
        } catch (e) {
            if (e instanceof ItemNotFoundException) {
                return null;
            }
            throw e;
        }
    }

    private getItemsManagementLineDto(itemId: string, quantity: number): ItemsManagementLineDto | null {
        const item = this.getItem(itemId);
        if (item === null) {
            console.log("Found a case where item quantity is greater than 0 but item is not present in store");
            return null;
        }
        const itemsManagementItemDto = item.toItemsManagementItemDto();
        const lineDto = new ItemsManagementLineDto();
        lineDto.quantity = quantity;
        lineDto.item = itemsManagementItemDto;
        return lineDto;
    }

    public addItem(itemsManagementItemDto: ItemsManagementItemDto, quantity: number): void {
        const item = Item.from(itemsManagementItemDto);
        this.itemStore.add(item);
        this.itemAvailabilityManager.setItemQuantity(item.getId(), quantity);
    }

    public delete(itemIdsDto: ItemIdsDto): void {
        itemIdsDto.forEach((itemId) => {
            this.itemStore.delete(itemId);
            this.itemAvailabilityManager.delete(itemId);
        });
    }
}

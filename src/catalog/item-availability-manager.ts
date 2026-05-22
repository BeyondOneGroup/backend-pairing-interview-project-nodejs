import { ItemNotFoundException } from "./item-not-found-exception";

export class ItemAvailabilityManager {
    private static readonly MIN_ITEM_QUANTITY_THRESHOLD = 5;
    private readonly itemQuantity: Map<string, number>;

    constructor(itemQuantity: Map<string, number>) {
        this.itemQuantity = itemQuantity;
    }

    public getAvailableItemQuantities(): Map<string, number> {
        const result = new Map<string, number>();
        for (const [key, value] of this.itemQuantity.entries()) {
            if (value > 0) {
                result.set(key, value);
            }
        }
        return result;
    }

    public getAllItemQuantities(): Map<string, number> {
        return this.itemQuantity;
    }

    public setItemQuantity(itemId: string, quantity: number): void {
        this.itemQuantity.set(itemId, quantity);
    }

    public delete(itemId: string): void {
        this.itemQuantity.delete(itemId);
    }

    public decrementQuantity(itemId: string): void {
        if (!this.itemQuantity.has(itemId)) {
            throw new ItemNotFoundException("item against id:{%s} not found in store", itemId);
        }
        const quantity = this.itemQuantity.get(itemId)!;
        const newQuantity = quantity - 1;
        this.itemQuantity.set(itemId, newQuantity);

        if (newQuantity < ItemAvailabilityManager.MIN_ITEM_QUANTITY_THRESHOLD) {
            console.log(`Stock for itemId:${itemId} is about to end`);
        }
    }
}

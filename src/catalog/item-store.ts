import { Item } from "./item";
import { ItemNotFoundException } from "./item-not-found-exception";

export class ItemStore {
    private readonly items: Map<string, Item>;

    constructor(items: Map<string, Item>) {
        this.items = items;
    }

    public get(id: string): Item {
        if (!this.items.has(id)) {
            throw new ItemNotFoundException("item against id:{%s} not found in store", id);
        }
        return this.items.get(id)!;
    }

    public getAllItems(): Item[] {
        return Array.from(this.items.values());
    }

    public add(item: Item): void {
        this.items.set(item.getId(), item);
    }

    public delete(itemId: string): void {
        this.items.delete(itemId);
    }
}

import { EventEmitter } from "events";
import { Event } from "./event";

export class EventPublisher {
    private readonly publisher: EventEmitter;

    constructor(publisher: EventEmitter) {
        this.publisher = publisher;
    }

    public publishEvent(event: Event): void {
        console.log(`Publishing ${event.name} event: [${JSON.stringify(event)}] `);
        this.publisher.emit(event.name, event);
    }
}

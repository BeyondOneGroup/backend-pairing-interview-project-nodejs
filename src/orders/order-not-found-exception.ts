import util from "util";

export class OrderNotFoundException extends Error {
    constructor(msg: string, ...args: unknown[]) {
        const formatted = util.format(msg.replace(/\{%s\}/g, "{%s}"), ...args);
        super(formatted);
        console.error(formatted);
        this.name = "OrderNotFoundException";
    }
}

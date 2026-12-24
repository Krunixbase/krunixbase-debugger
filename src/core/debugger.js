export class Debugger {
    constructor() {
        this.logs = [];
    }

    log(level, message) {
        this.logs.push({
            timestamp: Date.now(),
            level,
            message
        });

        console.log(`[Krunixbase Debugger] ${message}`);
    }

    getLogs() {
        return this.logs.map(entry => ({ ...entry }));
    }
}

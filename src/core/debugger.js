export class Debugger {
    constructor() {
        this.logs = [];
    }

    log(level, message) {
        if (typeof level !== 'string') {
            throw new TypeError('Log level must be a string');
        }

        const normalizedLevel = level.toLowerCase();

        if (!['info', 'warn', 'error'].includes(normalizedLevel)) {
            throw new RangeError(`Unsupported log level: ${level}`);
        }

        if (typeof message !== 'string' || message.trim() === '') {
            throw new TypeError('Log message must be a non-empty string');
        }

        this.logs.push({
            timestamp: Date.now(),
            level: normalizedLevel,
            message
        });

        console.log(`[Krunixbase Debugger] ${message}`);
    }

    getLogs() {
        return this.logs.map(entry => ({ ...entry }));
    }
}

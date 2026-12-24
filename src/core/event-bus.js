export class EventBus {
    constructor() {
        this.listeners = Object.create(null);
    }

    on(event, callback) {
        if (typeof callback !== 'function') {
            throw new TypeError('Callback must be a function');
        }

        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }

        this.listeners[event].push(callback);
    }

    off(event, callback) {
        const callbacks = this.listeners[event];

        if (!callbacks) {
            return;
        }

        this.listeners[event] = callbacks.filter(
            registered => registered !== callback
        );

        if (this.listeners[event].length === 0) {
            delete this.listeners[event];
        }
    }

    emit(event, payload) {
        (this.listeners[event] || [])
            .forEach(cb => cb(payload));
    }
}

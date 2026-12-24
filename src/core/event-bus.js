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

    emit(event, payload) {
        (this.listeners[event] || [])
            .forEach(cb => cb(payload));
    }
}

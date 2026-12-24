import test from 'node:test';
import assert from 'node:assert/strict';

import { EventBus } from '../../src/core/event-bus.js';

test('EventBus registers and emits events', () => {
    const bus = new EventBus();

    let received = null;

    bus.on('test', payload => {
        received = payload;
    });

    bus.emit('test', { value: 123 });

    assert.deepEqual(received, { value: 123 });
});

test('EventBus rejects invalid callbacks', () => {
    const bus = new EventBus();

    assert.throws(
        () => bus.on('test', null),
        TypeError
    );

    assert.equal(
        bus.listeners.test,
        undefined
    );
});

test('EventBus supports special event names', () => {
    const bus = new EventBus();

    let received = false;

    bus.on('constructor', () => {
        received = true;
    });

    bus.emit('constructor');

    assert.equal(received, true);
});

test('EventBus removes only the selected listener', () => {
    const bus = new EventBus();

    let first = 0;
    let second = 0;

    const firstCallback = () => first++;
    const secondCallback = () => second++;

    bus.on('test', firstCallback);
    bus.on('test', secondCallback);

    bus.off('test', firstCallback);
    bus.emit('test');

    assert.equal(first, 0);
    assert.equal(second, 1);
});

test('EventBus continues after a listener throws', () => {
    const bus = new EventBus();
    const originalConsoleError = console.error;

    let secondExecuted = false;
    let errorReported = false;

    console.error = () => {
        errorReported = true;
    };

    try {
        bus.on('test', () => {
            throw new Error('listener failed');
        });

        bus.on('test', () => {
            secondExecuted = true;
        });

        bus.emit('test');

        assert.equal(secondExecuted, true);
        assert.equal(errorReported, true);
    } finally {
        console.error = originalConsoleError;
    }
});

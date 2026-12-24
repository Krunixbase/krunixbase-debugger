import test from 'node:test';
import assert from 'node:assert/strict';

import { handleError } from '../../src/core/error-handler.js';

function captureError(input) {
    const originalConsoleError = console.error;

    console.error = () => {};

    try {
        return handleError(input);
    } finally {
        console.error = originalConsoleError;
    }
}

test('ErrorHandler preserves Error instances', () => {
    const original = new Error('original error');

    const result = captureError(original);

    assert.strictEqual(result, original);
});

test('ErrorHandler normalizes string errors', () => {
    const result = captureError('test string');

    assert.ok(result instanceof Error);
    assert.equal(result.message, 'test string');
});

test('ErrorHandler normalizes null errors', () => {
    const result = captureError(null);

    assert.ok(result instanceof Error);
    assert.equal(result.message, 'null');
});

test('ErrorHandler preserves object messages', () => {
    const result = captureError({
        message: 'test object'
    });

    assert.ok(result instanceof Error);
    assert.equal(result.message, 'test object');
});

test('ErrorHandler provides stack traces', () => {
    const result = captureError('stack test');

    assert.equal(typeof result.stack, 'string');
    assert.ok(result.stack.length > 0);
});

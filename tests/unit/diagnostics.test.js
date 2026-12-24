import test from 'node:test';
import assert from 'node:assert/strict';

import { collectDiagnostics } from '../../src/core/diagnostics.js';

test('Diagnostics returns expected structure', () => {
    const result = collectDiagnostics();

    assert.equal(typeof result.userAgent, 'string');
    assert.equal(typeof result.language, 'string');
    assert.ok(
        result.online === null ||
        typeof result.online === 'boolean'
    );
    assert.equal(typeof result.timestamp, 'number');
});

test('Diagnostics provides a valid timestamp', () => {
    const before = Date.now();
    const result = collectDiagnostics();
    const after = Date.now();

    assert.ok(result.timestamp >= before);
    assert.ok(result.timestamp <= after);
});

test('Diagnostics normalizes online status', () => {
    const result = collectDiagnostics();

    assert.ok(
        result.online === null ||
        result.online === true ||
        result.online === false
    );
});

test('Diagnostics provides environment fallbacks', () => {
    const result = collectDiagnostics();

    assert.ok(result.userAgent.length > 0);
    assert.ok(result.language.length > 0);
});

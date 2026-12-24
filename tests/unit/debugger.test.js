import test from 'node:test';
import assert from 'node:assert/strict';

import { Debugger } from '../../src/core/debugger.js';

test('Debugger stores valid log entries', () => {
    const debuggerInstance = new Debugger();

    debuggerInstance.log('info', 'test');

    const logs = debuggerInstance.getLogs();

    assert.equal(logs.length, 1);
    assert.equal(logs[0].level, 'info');
    assert.equal(logs[0].message, 'test');
    assert.equal(typeof logs[0].timestamp, 'number');
});

test('Debugger protects internal logs from external mutation', () => {
    const debuggerInstance = new Debugger();

    debuggerInstance.log('info', 'original');

    const logs = debuggerInstance.getLogs();

    logs[0].message = 'modified';
    logs.push({
        timestamp: 0,
        level: 'error',
        message: 'injected'
    });

    const internalLogs = debuggerInstance.getLogs();

    assert.equal(internalLogs.length, 1);
    assert.equal(internalLogs[0].message, 'original');
});

test('Debugger rejects invalid log parameters', () => {
    const debuggerInstance = new Debugger();

    assert.throws(
        () => debuggerInstance.log('debug', 'test'),
        RangeError
    );

    assert.throws(
        () => debuggerInstance.log(123, 'test'),
        TypeError
    );

    assert.throws(
        () => debuggerInstance.log('info', ''),
        TypeError
    );

    assert.throws(
        () => debuggerInstance.log('error', null),
        TypeError
    );

    assert.equal(debuggerInstance.getLogs().length, 0);
});

test('Debugger normalizes log levels', () => {
    const debuggerInstance = new Debugger();

    debuggerInstance.log('INFO', 'first');
    debuggerInstance.log('Warn', 'second');
    debuggerInstance.log('error', 'third');

    const levels = debuggerInstance.getLogs().map(
        entry => entry.level
    );

    assert.deepEqual(levels, ['info', 'warn', 'error']);
});

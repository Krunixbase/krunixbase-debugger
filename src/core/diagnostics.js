export function collectDiagnostics() {
    const nav = typeof navigator !== 'undefined'
        ? navigator
        : null;

    return {
        userAgent: nav?.userAgent ?? 'unknown',
        language: nav?.language ?? 'unknown',
        online: typeof nav?.onLine === 'boolean'
            ? nav.onLine
            : null,
        timestamp: Date.now()
    };
}

export function collectNetworkInfo() {
    return {
        online: navigator.onLine,
        timestamp: Date.now()
    };
}

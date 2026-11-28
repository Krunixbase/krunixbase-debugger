export function collectBrowserInfo() {
    return {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        vendor: navigator.vendor,
        online: navigator.onLine,
        timestamp: Date.now()
    };
}

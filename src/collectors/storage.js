export function collectStorageInfo() {

    return {
        localStorageItems: localStorage.length,
        sessionStorageItems: sessionStorage.length,
        timestamp: Date.now()
    };

}

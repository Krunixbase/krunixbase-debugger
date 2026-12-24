export function handleError(error) {
    const message =
        error instanceof Error
            ? error.message
            : error !== null &&
                typeof error === 'object' &&
                typeof error.message === 'string'
                ? error.message
                : String(error);

    const normalizedError =
        error instanceof Error
            ? error
            : new Error(message);

    console.error(
        '[Krunixbase Error]',
        normalizedError
    );

    return normalizedError;
}

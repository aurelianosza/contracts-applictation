export function routeHandler(
    controller: any,
    methodName: string
) {
    return (controller[methodName] as Function).bind(controller);
}

export function generateRandomId(length: number = 16): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    return Array.from({ length }, () =>
        chars.charAt(Math.floor(Math.random() * chars.length))
    ).join("");
}

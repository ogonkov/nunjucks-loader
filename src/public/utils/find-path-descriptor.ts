export function findPathDescriptor<T extends {path: string | RegExp}>(
    descriptors: Record<string, T>,
    name: string
): T | undefined {
    for (const key in descriptors) {
        if (!Object.prototype.hasOwnProperty.call(descriptors, key)) {
            continue;
        }

        const descriptor = descriptors[key];
        const {path} = descriptor;
        if (path === name || (typeof path !== 'string' && path.test(name))) {
            return descriptor;
        }
    }
}

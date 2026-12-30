export function findPathDescriptor(descriptors, name) {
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

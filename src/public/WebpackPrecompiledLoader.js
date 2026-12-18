export class WebpackPrecompiledLoader {
    precompiled;

/**
 * Retain the precompiled template map by reference.
 *
 * @param {Object.<string, Object>} [precompiled={}]
 *     Precompiled template objects indexed by the names used in templates.
 */
    constructor(precompiled = {}) {
        this.precompiled = precompiled;
    }

/**
 * Return a precompiled source descriptor, or null to let another loader resolve it.
 *
 * @param {string} name
 *     Template name to look up in the precompiled template map.
 * @returns {?Object}
 *     Descriptor containing src.type, src.obj, and path, or null when the
 *     requested name is absent from the template map.
 */
    getSource(name) {
        if (!(name in this.precompiled)) {
            return null;
        }

        return {
            src: {
                type: 'code',
                obj: this.precompiled[name]
            },
            path: name
        };
    }
}

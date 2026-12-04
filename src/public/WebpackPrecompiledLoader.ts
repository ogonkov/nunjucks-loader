import type {PrecompiledLoader} from 'nunjucks/browser/nunjucks-slim.js';

import type {PrecompiledSource, PrecompiledTemplates} from './types.js';

export class WebpackPrecompiledLoader implements PrecompiledLoader {
    precompiled: PrecompiledTemplates;

    /**
     * Retain the precompiled template map by reference.
     */
    constructor(precompiled: PrecompiledTemplates = {}) {
        this.precompiled = precompiled;
    }

    /**
     * Return a precompiled source descriptor, or null to let another loader resolve it.
     */
    getSource(name: string): PrecompiledSource | null {
        if (!(name in this.precompiled)) {
            return null;
        }

        const template = this.precompiled[name];
        if (typeof template.path !== 'string' || typeof template.module === 'function') {
            return null;
        }

        return {
            src: {
                type: 'code',
                obj: template.module
            },
            path: template.path
        };
    }
}

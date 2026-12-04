import type {CallbackPrecompiledLoader, PrecompiledLoader} from 'nunjucks/browser/nunjucks-slim.js';

import type {PrecompiledSource, PrecompiledTemplates} from './types.js';

abstract class BasePrecompiledLoader {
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
    protected findSource(name: string): PrecompiledSource | null {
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

export class WebpackPrecompiledLoader extends BasePrecompiledLoader implements PrecompiledLoader {
    readonly async = false;

    getSource(name: string): PrecompiledSource | null {
        return this.findSource(name);
    }
}

export class AsyncWebpackPrecompiledLoader extends BasePrecompiledLoader implements CallbackPrecompiledLoader {
    readonly async = true;

    getSource(name: string, callback: Parameters<CallbackPrecompiledLoader['getSource']>[1]): void {
        callback(null, this.findSource(name));
    }
}

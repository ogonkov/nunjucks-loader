import type {PrecompiledLoader} from 'nunjucks/browser/nunjucks-slim';

import type {PrecompiledSource, PrecompiledTemplates} from './types';

export class WebpackPrecompiledLoader implements PrecompiledLoader {
    precompiled: PrecompiledTemplates;

    /**
     * Provide precompiled templates to the Nunjucks runtime by template name.
     *
     * The supplied template map is retained by reference. Missing templates return
     * null from getSource so another loader can resolve them.
     */
    constructor(precompiled: PrecompiledTemplates = {}) {
        this.precompiled = precompiled;
    }

    /**
     * Look up a precompiled template and return its source descriptor.
     *
     * The descriptor identifies precompiled code, retains the stored template
     * object, and uses the requested template name as its path.
     */
    getSource(name: string): PrecompiledSource | null {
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

declare module 'nunjucks/browser/nunjucks-slim.js' {
    import type * as Nunjucks from 'nunjucks';

    export * from 'nunjucks';

    // Precompiled loaders return code objects and null for missing templates.
    export interface PrecompiledLoader extends Omit<Nunjucks.ILoader, 'getSource'> {
        getSource(name: string): import('../../public/types.js').PrecompiledSource | null;
    }

    type PrecompiledSource = import('../../public/types.js').PrecompiledSource;
    type PrecompiledSourceCallback = (error: Error | null, source: PrecompiledSource | null) => void;

    export interface CallbackPrecompiledLoader {
        async: true;
        getSource(name: string, callback: PrecompiledSourceCallback): void;
    }

    export type EnvironmentLoader = Nunjucks.ILoaderAny | PrecompiledLoader | CallbackPrecompiledLoader;

    export class Environment extends Nunjucks.Environment {
        constructor(loaders?: EnvironmentLoader | EnvironmentLoader[] | null, options?: Nunjucks.ConfigureOptions);
    }
}

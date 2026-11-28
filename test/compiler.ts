import {statsCompiler} from './stats-compiler.js';
import type {CompiledTemplate, CompilerOptions} from './types.js';


export default async (fixture: string, options: CompilerOptions = {}): Promise<CompiledTemplate> => {
    const {stats, bundleName} = await statsCompiler(fixture, options);

    if (stats.hasErrors()) {
        const [error] = stats.toJson().errors ?? [];
        const errorCopy = new Error(error?.message);

        Object.assign(errorCopy, error);

        throw errorCopy;
    }

    const {default: module} = await import(`./bundles/${bundleName}.cjs`);

    return module.default || module;
}

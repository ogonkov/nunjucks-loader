import {createRequire} from 'node:module';
import path from 'node:path';

import {statsCompiler} from './stats-compiler.js';
import type {CompiledTemplate, CompilerOptions} from './types.js';


export default async (fixture: string, options: CompilerOptions = {}): Promise<CompiledTemplate> => {
    const {stats, outputFileSystem, bundlePath} = await statsCompiler(fixture, options);

    if (stats.hasErrors()) {
        const [error] = stats.toJson().errors ?? [];
        const errorCopy = new Error(error?.message);

        Object.assign(errorCopy, error);

        throw errorCopy;
    }

    const modules = new Map<string, {exports: CompiledTemplate | {default?: CompiledTemplate}}>();

    function load(filename: string): CompiledTemplate | {default?: CompiledTemplate} {
        const cached = modules.get(filename);
        if (cached) return cached.exports;
        const module: {exports: CompiledTemplate | {default?: CompiledTemplate}} = {exports: {}};
        modules.set(filename, module);
        const nativeRequire = createRequire(filename);
        const require = (request: string) => {
            const dependency = path.resolve(path.dirname(filename), request);
            return request.startsWith('.') && outputFileSystem.existsSync(dependency)
                ? load(dependency)
                : nativeRequire(request);
        };
        // Execute in Jest's context so the bundle uses its fake timers.
        const execute = new Function('module', 'exports', 'require', '__filename', '__dirname',
            outputFileSystem.readFileSync(filename, 'utf8').toString());
        try {
            execute(module, module.exports, require, filename, path.dirname(filename));
        } catch (error) {
            modules.delete(filename);
            throw error;
        }
        return module.exports;
    }

    const module = load(bundlePath);

    return typeof module === 'function' ? module : module.default as CompiledTemplate;
}

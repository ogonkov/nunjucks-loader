import type {ConfigureOptions, ContextBlock, Environment, Extension} from 'nunjucks';

import type {AssetMeta} from './static-extension/types.js';
import type {TEMPLATE_METADATA} from './template-metadata.js';

export interface CompiledTemplate {
    root: ContextBlock;
    [block: string]: ContextBlock;
}

export interface CompiledTemplateModule {
    [TEMPLATE_METADATA]: {
        precompiled: CompiledTemplate;
        dependencies: RuntimeDependencies;
        isAsync?: boolean;
    };
}

type LoadedTemplate = CompiledTemplateModule | {default: CompiledTemplateModule};

export type TemplateDependency = {
    path: string;
    module: CompiledTemplate;
} | {
    path: RegExp;
    module: (...args: string[]) => LoadedTemplate | Promise<LoadedTemplate>;
};

export type PrecompiledTemplates = Record<string, TemplateDependency>;

export interface PrecompiledSource {
    src: {
        type: 'code';
        obj: CompiledTemplate;
    };
    path: string;
}

export interface RuntimeOptions extends ConfigureOptions {
    jinjaCompat?: boolean;
    isAsyncTemplate?: boolean;
}

export interface RuntimeAddon<T> {
    module: T;
}

export interface RuntimeFilter extends RuntimeAddon<Parameters<Environment['addFilter']>[1]> {
    async?: boolean;
}

export interface RuntimeDependencies {
    assets?: Record<string, AssetMeta>;
    globals?: Record<string, RuntimeAddon<unknown>>;
    extensions?: Record<string, RuntimeAddon<Extension>>;
    filters?: Record<string, RuntimeFilter>;
    templates?: PrecompiledTemplates;
    isAsync?: boolean;
}

export interface LocalDependencies extends Pick<RuntimeDependencies, 'assets' | 'globals' | 'templates'> {
    extensions?: Record<string, RuntimeAddon<Extension | {default: Extension}>>;
    filters?: Record<string, RuntimeAddon<RuntimeFilter['module'] | {default: RuntimeFilter['module']}> & Pick<RuntimeFilter, 'async'>>;
}

export type RenderContext = Parameters<Environment['render']>[1];

export type ModuleValue<T> = T extends {default: infer Value}
    ? Value | (Extract<false | 0 | 0n | '' | null | undefined, Value> extends never ? never : T)
    : T;

export interface ModuleWithDefault {
    default?: unknown;
}

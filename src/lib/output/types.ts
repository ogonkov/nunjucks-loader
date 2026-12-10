import type {AddonWrapper} from '../addons-wrapper/AddonWrapper.js';
import type {FilterWrapper} from '../addons-wrapper/FilterWrapper.js';
import type {ResolvedImport} from '../ast/types.js';

export interface DynamicImportOptions {
    esModule?: boolean;
    importVar?: string;
}

export interface DynamicMetaOptions {
    importVar: string;
    depsKey: string;
}

export interface LoaderOutputOptions {
    templateImport: string;
    imports: TemplateImports;
    defaultExport: string;
    precompiled: string;
    envOptions: string;
}

export interface TemplateImportsOptions {
    assets: ResolvedImport[];
    dependencies: ResolvedImport[];
    extensions: AddonWrapper[];
    filters: FilterWrapper[];
    globals: AddonWrapper[];
}

export interface DependencyEntry {
    declaration: string;
    entry: string;
}

export interface ChildTemplateImport {
    declaration: string;
    childTemplate: string;
}

export interface TemplateImports {
    declarations: string[];
    childTemplates: string[];
    entries: Record<'templates' | 'globals' | 'extensions' | 'filters' | 'assets', string[]>;
}

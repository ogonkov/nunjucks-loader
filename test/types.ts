import type {LoaderOptions} from '../src/lib/types';

export type CompiledTemplate = (context?: Record<string, unknown>) => string | Promise<string>;

export type CompilerOptions = Pick<LoaderOptions, 'esModule'>;

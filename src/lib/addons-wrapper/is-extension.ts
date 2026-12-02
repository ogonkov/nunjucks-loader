import type {Extension} from 'nunjucks';

export function isExtension(value: unknown): value is Extension {
    return value !== null && typeof value === 'object'
        && 'tags' in value && Array.isArray(value.tags)
        && value.tags.some(tag => typeof tag === 'string')
        && 'parse' in value && typeof value.parse === 'function';
}

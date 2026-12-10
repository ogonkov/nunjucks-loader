import {AddonWrapper} from './AddonWrapper.js';
import {isFilter} from './is-filter.js';
import type {FilterFunction, FilterWrapperOptions} from './types.js';

export class FilterWrapper extends AddonWrapper<FilterFunction> {
    constructor(options: FilterWrapperOptions) {
        super({
            ...options,
            type: 'filters'
        });
    }

    protected override isValid(value: unknown): boolean {
        return isFilter(value);
    }
}

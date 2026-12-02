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

    get dependencyInject() {
        const inject = super.dependencyInject;

        return Promise.all([inject, this.instance]).then(function([inject, instance]) {
            return inject.replace(/\n\s*\};$/, `,
              async: ${JSON.stringify(instance.async === true)}
            };`);
        });
    }
}

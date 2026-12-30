import {AddonWrapper} from './AddonWrapper.js';
import {isFilter} from './is-filter.js';

export class FilterWrapper extends AddonWrapper {
    constructor(options) {
        super({
            ...options,
            type: 'filters'
        });
    }

    isValid(value) {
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

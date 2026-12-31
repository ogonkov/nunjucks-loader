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
}

import {AddonWrapper} from './AddonWrapper';

export class FilterWrapper extends AddonWrapper {
    constructor(options) {
        super({
            ...options,
            type: 'filters'
        });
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

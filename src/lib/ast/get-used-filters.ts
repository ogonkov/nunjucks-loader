import nunjucks from 'nunjucks';

import {getUsagesOf} from './get-usages-of.js';
import type {NamedAddon} from './types.js';

export function getUsedFilters<T extends NamedAddon>(nodes: nunjucks.nodes.Root, instances: T[]) {
    return getUsagesOf(nunjucks.nodes.Filter, nodes)(
        instances, ({name}) => (
            ({name: filterName}) => filterName === name?.value
        )
    );
}

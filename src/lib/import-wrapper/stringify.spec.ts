import {expect, it} from '@jest/globals';
import type {LoaderContext} from 'webpack';

import {ImportWrapper} from './ImportWrapper.js';
import {stringify} from './stringify.js';


it('should escape a dynamic request exactly once', function() {
    const loaderContext = {
        context: '/project',
        utils: {
            contextify(_context: string, request: string) {
                return request === '/project/partials/' ? './partials' : request;
            }
        }
    } as LoaderContext<unknown>;
    const request = new ImportWrapper().addLiteral('/project/partials/').addSymbol('name')
        .addLiteral(String.raw`.has\slash"`);

    expect(stringify(loaderContext, request).toString()).toBe(
        String.raw`"./partials/" + arg0 + ".has\\slash\""`
    );
});

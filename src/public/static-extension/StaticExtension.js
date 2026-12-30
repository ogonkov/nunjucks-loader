import {findPathDescriptor} from '../utils/find-path-descriptor.js';
import {getModule} from '../utils/get-module.js';
import {getRegexMatches} from '../utils/get-regex-matches.js';

import {ASSETS_KEY} from './contants.js';

function isDynamicAsset(asset) {
    return typeof asset.path !== 'string';
}

export class StaticExtension {
    tags;

    constructor() {
        this.tags = ['static'];
    }

    parse(parser, nodes) {
        const token = parser.expect('symbol');
        const assetPath = parser.parseExpression();
        const args = new nodes.NodeList();
        args.addChild(assetPath);

        if (parser.skipSymbol('as')) {
            const alias = parser.parsePrimary();
            args.addChild(new nodes.Literal(alias.lineno, alias.colno, 'value' in alias ? alias.value : ''));
        }

        parser.advanceAfterBlockEnd(token.value);

        return new nodes.CallExtensionAsync(this, 'run', args);
    }

    run(...args) {
        const [context, url] = args;
        const exportVar = args.length === 4 ? args[2] : undefined;
        const callback = args.length === 4 ? args[3] : args[2];
        const assets = context.lookup(ASSETS_KEY);
        const asset = findPathDescriptor(assets, url);

        if (!asset) {
            return callback(new Error(
                `StaticExtension: cannot find module ${JSON.stringify(url)}`
            ));
        }

        if (isDynamicAsset(asset)) {
            const assetModule = getModule(asset.module);
            const args = getRegexMatches(url, asset.path);

            Promise.resolve(assetModule(...args)).then(function(assetModule) {
                const asset = getModule(assetModule);
                if (exportVar) {
                    context.setVariable(exportVar, asset);

                    return callback(null, '');
                }

                callback(null, asset);
            }, function(error) {
                callback(error);
            });

            return;
        }

        const assetModule = getModule(asset.module);
        const assetValue = typeof assetModule === 'function' ? assetModule() : assetModule;

        if (exportVar) {
            context.setVariable(exportVar, assetValue);

            return callback(null, '');
        }

        callback(null, assetValue);
    }
}

import {getModule} from '../../public/utils/get-module.js';
import {IMPORTS_PREFIX, TEMPLATE_DEPENDENCIES} from '../constants.js';
import {getModuleOutput} from '../output/get-module-output.js';
import {getImportStr} from '../utils/get-import-str.js';
import {stringifyRequest} from '../utils/stringify-request.js';
import {toVar} from '../utils/to-var.js';

import {isExtension} from './is-extension.js';


export class AddonWrapper {
    #name;
    #importPath;
    #instance = null;
    #type;
    #loaderContext;
    #es = false;

    constructor({name, importPath, type, es, loaderContext}) {
        if (typeof name !== 'string') {
            throw new TypeError('AddonWrapper: name should be a string');
        }
        this.#name = name;

        if (!importPath) {
            throw new TypeError('AddonWrapper: import path required');
        }
        this.#importPath = importPath;

        if (typeof type !== 'string') {
            throw new TypeError('AddonWrapper: addon type required');
        }
        this.#type = type;

        this.#loaderContext = loaderContext;

        if (typeof es !== 'boolean') {
            throw new TypeError('AddonWrapper: es type should be a boolean');
        }
        this.#es = es === true;
    }

    get name() {
        return this.#name;
    }

    /** Loaded addon module, or its pending import promise. */
    get instance() {
        if (this.#instance !== null) {
            return this.#instance;
        }

        return new Promise((resolve, reject) => {
            import(this.#importPath)
                .then((instance) => getModule(instance))
                .then((instance) => {
                    if (this.isValid(instance)) {
                        return instance;
                    }
                    const addon = getModule(instance);
                    if (this.isValid(addon)) {
                        return addon;
                    }
                    throw new TypeError(`AddonWrapper: invalid ${this.#type} module "${this.#name}"`);
                })
                .then((_instance) => {
                    this.#instance = _instance;
                    return _instance;
                })
                .then(resolve)
                .catch(reject);
        });
    }

    isValid(value) {
        if (this.#type === 'extensions') {
            return isExtension(value);
        }
        return true;
    }

    get importVar() {
        return toVar(`${IMPORTS_PREFIX}_${this.#type}_${this.#name}`);
    }

    get importStatement() {
        return getImportStr(
            stringifyRequest(this.#loaderContext, this.#importPath),
            this.#es
        )(this.importVar);
    }

    get dependencyInject() {
        return `${TEMPLATE_DEPENDENCIES}.${this.#type}['${this.#name}'] = {
            module: ${getModuleOutput(this.importVar)}
        };`;
    }
}

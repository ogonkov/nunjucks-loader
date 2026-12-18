/**
 * Await addon instances and return their wrappers in input order.
 *
 * @template Addon
 * @param {Addon[]} list
 *     Addon wrappers whose instance properties may contain pending promises.
 * @returns {Promise<Addon[]>}
 *     The same wrappers, in input order, after all instance values resolve.
 */
export function addonsLoader(list) {
    return Promise.all(list.map(
        (item) => Promise.resolve(item.instance).then(() => item)
    ));
}

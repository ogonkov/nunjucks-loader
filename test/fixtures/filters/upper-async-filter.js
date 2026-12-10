module.exports = function(value, callback) {
    if (typeof callback !== 'function') {
        return 'MISSING CALLBACK';
    }

    queueMicrotask(() => callback(null, value.toUpperCase()));
};

module.exports.async = true;

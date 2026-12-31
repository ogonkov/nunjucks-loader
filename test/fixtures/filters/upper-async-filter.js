module.exports = function(value, callback) {
    if (typeof callback !== 'function') {
        return 'MISSING CALLBACK';
    }

    setImmediate(() => callback(null, value.toUpperCase()));
};

module.exports.async = true;

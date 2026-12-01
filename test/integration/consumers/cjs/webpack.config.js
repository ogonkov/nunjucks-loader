const createOptions = require('../../webpack-options.cjs');

module.exports = (env) => createOptions(env?.bundler);

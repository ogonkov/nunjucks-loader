import createOptions from '../../webpack-options.cjs';

export default (env) => createOptions(env?.bundler);

module.exports = {
    mode: 'development',
    module: {
        rules: [
            {
                test: /\.njk$/,
                use: 'simple-nunjucks-loader'
            }
        ]
    },
    devServer: {
        host: 'localhost',
        hot: 'only',
        liveReload: false
    }
};

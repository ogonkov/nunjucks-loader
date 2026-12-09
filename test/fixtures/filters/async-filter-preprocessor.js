module.exports = {
    tags: ['asyncFilterPreprocessor'],

    parse() {
        throw new Error('This fixture only uses the preprocess hook');
    },

    preprocess(source) {
        return source.replace('REWRITE_ME', '{{ "rewritten" | upperAsync }}');
    }
};

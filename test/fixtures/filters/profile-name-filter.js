module.exports = function(profile, callback) {
    profile.then(({firstName, lastName}) => callback(null, `${firstName} ${lastName}`), callback);
};

module.exports.async = true;

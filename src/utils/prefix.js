const { prefix } = require("../config/theme");

function withPrefix(className) {
    return `${prefix}_${className}`;
}

module.exports = { withPrefix };
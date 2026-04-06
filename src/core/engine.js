function generateCSS(classes, rules) {
    let css = "";

    classes.forEach(cls => {
        rules.forEach(rule => {
            const match = cls.match(rule.pattern);

            if (match) {
                const property = rule.generate(match);
                css += `.${cls} { ${property} }\n`;
            }
        });
    });

    return css;
}

module.exports = { generateCSS };
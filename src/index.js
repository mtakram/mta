const fs = require("fs");
const { extractClasses } = require("./parser");
const { generateCSS } = require("./generator");

const input = "./test/index.html";
const output = "./dist/output.css";

function build() {
    const classes = extractClasses(input);
    const css = generateCSS(classes);

    fs.writeFileSync(output, css);
    console.log("CSS generated 🚀");
}

build();
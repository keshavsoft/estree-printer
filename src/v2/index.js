import { generate } from "astring";
import customGenerator from "./customGenerator.js";
import getLineGap from "./getLineGap.js";

const printEstree = (ast) => {
    const options = { indent: "  ", lineEnd: "\n", generator: customGenerator };

    if (ast?.type !== "Program" || !Array.isArray(ast.body)) {
        return generate(ast, options);
    }

    return ast.body
        .map((statement, index) => {
            const code = generate(statement, options).trimEnd();
            if (index === 0) return code;
            return "\n".repeat(1 + getLineGap(ast.body[index - 1], statement)) + code;
        })
        .join("");
};

if (typeof window !== "undefined") {
    window.ks = window.ks || {};
    window.ks.estreePrinter = printEstree;
}

export default printEstree;

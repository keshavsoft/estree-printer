import { generate } from "astring";
import customGenerator from "./customGenerator.js";
import getLineGap from "./getLineGap.js";
import registerGlobal from "./registerGlobal/index.js";

const attachEmptySemicolons = (code) => code.replace(/[ \t]*\n[ \t]*;/g, ";");

const printEstree = (ast) => {
    const options = { indent: "  ", lineEnd: "\n", generator: customGenerator };

    if (ast?.type !== "Program" || !Array.isArray(ast.body)) {
        return attachEmptySemicolons(generate(ast, options));
    }

    const code = ast.body
        .map((statement, index) => {
            const part = generate(statement, options).trimEnd();
            if (index === 0) return part;
            return "\n".repeat(1 + getLineGap(ast.body[index - 1], statement)) + part;
        })
        .join("");

    return attachEmptySemicolons(code);
};

registerGlobal(printEstree);

export default printEstree;

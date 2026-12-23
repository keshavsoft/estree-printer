import { generate } from "astring";
import customGenerator from "./customGenerator.js";
import getLineGap from "./getLineGap.js";
import registerGlobal from "./registerGlobal/index.js";

const printEstree = (ast) => {
    const options = { indent: "  ", lineEnd: "\n", generator: customGenerator };

    if (ast?.type !== "Program" || !Array.isArray(ast.body)) {
        return generate(ast, options);
    }

    const statements = ast.body.filter((statement) => statement?.type !== "EmptyStatement");

    return statements
        .map((statement, index) => {
            const code = generate(statement, options).trimEnd();
            if (index === 0) return code;
            return "\n".repeat(1 + getLineGap(statements[index - 1], statement)) + code;
        })
        .join("");
};

registerGlobal(printEstree);

export default printEstree;

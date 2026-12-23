import { baseGenerator } from "astring";

const customGenerator = {
    ...baseGenerator,
    EmptyStatement() {
        // Ignore stray EmptyStatement nodes so they don't print standalone `;` lines.
    },
    ImportDeclaration(node, state) {
        state.write("import ");
        const { specifiers, attributes } = node;
        const { length } = specifiers;
        let i = 0;

        if (length > 0) {
            for (; i < length;) {
                if (i > 0) state.write(", ");
                const specifier = specifiers[i];
                const type = specifier.type[6];
                if (type === "D") {
                    state.write(specifier.local.name, specifier);
                    i++;
                } else if (type === "N") {
                    state.write("* as " + specifier.local.name, specifier);
                    i++;
                } else {
                    break;
                }
            }

            if (i < length) {
                state.write("{ ");
                for (;;) {
                    const specifier = specifiers[i];
                    const { name } = specifier.imported;
                    state.write(name, specifier);
                    if (name !== specifier.local.name) {
                        state.write(" as " + specifier.local.name);
                    }
                    if (++i < length) state.write(", ");
                    else break;
                }
                state.write(" }");
            }

            state.write(" from ");
        }

        this.Literal(node.source, state);

        if (attributes && attributes.length > 0) {
            state.write(" with { ");
            for (let j = 0; j < attributes.length; j++) {
                this.ImportAttribute(attributes[j], state);
                if (j < attributes.length - 1) state.write(", ");
            }
            state.write(" }");
        }

        state.write(";");
    }
};

export default customGenerator;

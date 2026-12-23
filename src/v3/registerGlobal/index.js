import meta from "./meta.js";

const registerGlobal = (target) => {
    if (typeof window === "undefined") return;

    let current = window;
    for (let i = 0; i < meta.path.length - 1; i++) {
        const key = meta.path[i];
        current[key] = current[key] || {};
        current = current[key];
    }

    current[meta.path[meta.path.length - 1]] = target;
};

export default registerGlobal;

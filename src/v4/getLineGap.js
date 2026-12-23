const getLineGap = (prevNode, currNode) => {
    const prevEnd = prevNode?.loc?.end?.line;
    const currStart = currNode?.loc?.start?.line;

    if (!Number.isInteger(prevEnd) || !Number.isInteger(currStart)) {
        return 0;
    }

    return Math.max(0, currStart - prevEnd - 1);
};

export default getLineGap;

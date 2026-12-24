"use strict";
// Result calculation. Compiled to js/result.js with "npm run ts".
// There is no import/export here, so main.js can use these names directly.
const PASS_MARK = 40;
const FULL_MARK = 100;
const hasPassed = ({ marks }) => marks >= PASS_MARK;
const calculateResult = (subjects) => {
    const total = subjects.reduce((sum, { marks }) => sum + marks, 0);
    const fullTotal = subjects.length * FULL_MARK;
    return {
        total,
        fullTotal,
        percentage: (total / fullTotal) * 100,
        // One failed subject means the overall result is a fail
        passed: subjects.every(hasPassed),
    };
};

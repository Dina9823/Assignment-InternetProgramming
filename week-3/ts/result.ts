// Result calculation. Compiled to js/result.js with "npm run ts".
// There is no import/export here, so main.js can use these names directly.

interface Subject {
  code: string;
  name: string;
  marks: number;
}

interface ResultSummary {
  total: number;
  fullTotal: number;
  percentage: number;
  passed: boolean;
}

const PASS_MARK = 40;
const FULL_MARK = 100;

const hasPassed = ({ marks }: Subject): boolean => marks >= PASS_MARK;

const calculateResult = (subjects: Subject[]): ResultSummary => {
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

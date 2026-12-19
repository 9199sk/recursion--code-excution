export const LANGUAGES = [
  { id: 'java', label: 'Java', shortLabel: 'Java' },
  { id: 'c', label: 'C', shortLabel: 'C' },
  { id: 'cpp', label: 'C++', shortLabel: 'C++' },
  { id: 'js', label: 'JavaScript', shortLabel: 'JS' },
  { id: 'python', label: 'Python', shortLabel: 'Python' },
];

export function getLanguageLabel(langId) {
  return LANGUAGES.find((l) => l.id === langId)?.label || 'Java';
}

export const PRESETS = [
  {
    id: 'post-order',
    name: 'Post-order Binary Recursion',
    badge: 'Default',
    description: 'Makes two recursive calls first, then prints n on the way back up.',
    minN: 2,
    maxN: 5,
    defaultN: 5,
    operations: [
      { type: 'call1', line: 3, argDelta: -1 },
      { type: 'call2', line: 4, argDelta: -1 },
      { type: 'print', line: 5 },
    ],
    baseCaseLine: 2,
  },
  {
    id: 'pre-order',
    name: 'Pre-order Binary Recursion',
    badge: 'Pre-order',
    description: 'Prints n immediately upon entry, then branches into both recursive calls.',
    minN: 2,
    maxN: 5,
    defaultN: 4,
    operations: [
      { type: 'print', line: 3 },
      { type: 'call1', line: 4, argDelta: -1 },
      { type: 'call2', line: 5, argDelta: -1 },
    ],
    baseCaseLine: 2,
  },
  {
    id: 'in-order',
    name: 'In-order Binary Recursion',
    badge: 'In-order',
    description: 'Completes the left subtree, prints n, then traverses the right subtree.',
    minN: 2,
    maxN: 5,
    defaultN: 4,
    operations: [
      { type: 'call1', line: 3, argDelta: -1 },
      { type: 'print', line: 4 },
      { type: 'call2', line: 5, argDelta: -1 },
    ],
    baseCaseLine: 2,
  },
  {
    id: 'fibonacci-shape',
    name: 'Asymmetric Recursion (n-1, n-2)',
    badge: 'Fib Tree',
    description: 'Unbalanced binary tree where the left branch steps by 1 and the right by 2.',
    minN: 2,
    maxN: 5,
    defaultN: 5,
    operations: [
      { type: 'call1', line: 3, argDelta: -1 },
      { type: 'call2', line: 4, argDelta: -2 },
      { type: 'print', line: 5 },
    ],
    baseCaseLine: 2,
  },
];

export function getPresetById(id) {
  return PRESETS.find((preset) => preset.id === id) || PRESETS[0];
}

function formatCallStatement(delta, language) {
  const argExpr = delta === -1 ? 'n - 1' : `n ${delta < 0 ? '-' : '+'} ${Math.abs(delta)}`;
  return language === 'python' ? `    fun(${argExpr})` : `    fun(${argExpr});`;
}

function formatPrintStatement(language) {
  switch (language) {
    case 'c':
      return '    printf("%d\\n", n);';
    case 'cpp':
      return '    cout << n << endl;';
    case 'js':
      return '    console.log(n);';
    case 'python':
      return '    print(n)';
    case 'java':
    default:
      return '    System.out.println(n);';
  }
}

export function getPresetPrintSyntax(language, arg = 'n') {
  switch (language) {
    case 'c':
      return `printf("%d\\n", ${arg})`;
    case 'cpp':
      return `cout << ${arg} << endl`;
    case 'js':
      return `console.log(${arg})`;
    case 'python':
      return `print(${arg})`;
    case 'java':
    default:
      return `System.out.println(${arg})`;
  }
}

export function buildPresetCodeLines(preset, language = 'java') {
  const header =
    language === 'java'
      ? 'static void fun(int n) {'
      : language === 'c' || language === 'cpp'
      ? 'void fun(int n) {'
      : language === 'js'
      ? 'function fun(n) {'
      : 'def fun(n):';

  const baseCase =
    language === 'python' ? '    if n <= 1: return' : '    if (n <= 1) return;';

  const bodyLines = preset.operations.map((op) => {
    if (op.type === 'print') return formatPrintStatement(language);
    return formatCallStatement(op.argDelta, language);
  });

  if (language === 'python') {
    return [header, baseCase, ...bodyLines];
  }
  return [header, baseCase, ...bodyLines, '}'];
}

export function getPresetPopLine(preset, language = 'java') {
  const lines = buildPresetCodeLines(preset, language);
  return lines.length;
}

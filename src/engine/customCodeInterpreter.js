const MAX_STEPS = 500;
const MAX_NODES = 127;
const MAX_DEPTH = 14;
const MAX_LOOP_ITERATIONS = 200;

const MODIFIERS = new Set([
  'public',
  'private',
  'protected',
  'static',
  'final',
  'inline',
  'const',
  'unsigned',
  'signed',
]);

const TYPE_KEYWORDS = new Set([
  'void',
  'int',
  'long',
  'short',
  'double',
  'float',
  'boolean',
  'bool',
  'String',
  'string',
  'char',
  'auto',
  'size_t',
  'var',
  'let',
  'const',
]);

export const STARTER_TEMPLATES_BY_LANG = {
  java: [
    {
      id: 'fib',
      label: 'Fibonacci (return)',
      args: '5',
      code: `static int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    },
    {
      id: 'factorial',
      label: 'Factorial',
      args: '5',
      code: `static int fact(int n) {
    if (n <= 1) return 1;
    int sub = fact(n - 1);
    System.out.println(n * sub);
    return n * sub;
}`,
    },
    {
      id: 'countdown',
      label: 'Countdown + Up',
      args: '4',
      code: `static void count(int n) {
    if (n <= 0) return;
    System.out.println(n);
    count(n - 1);
    System.out.println(n);
}`,
    },
    {
      id: 'ternary-tree',
      label: '3-Way Recursion',
      args: '3',
      code: `static void tri(int n) {
    if (n <= 0) return;
    tri(n - 1);
    tri(n - 1);
    tri(n - 1);
    System.out.println(n);
}`,
    },
  ],
  c: [
    {
      id: 'fib',
      label: 'Fibonacci (return)',
      args: '5',
      code: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    },
    {
      id: 'factorial',
      label: 'Factorial',
      args: '5',
      code: `int fact(int n) {
    if (n <= 1) return 1;
    int sub = fact(n - 1);
    printf("%d\\n", n * sub);
    return n * sub;
}`,
    },
    {
      id: 'countdown',
      label: 'Countdown + Up',
      args: '4',
      code: `void count(int n) {
    if (n <= 0) return;
    printf("%d\\n", n);
    count(n - 1);
    printf("%d\\n", n);
}`,
    },
    {
      id: 'ternary-tree',
      label: '3-Way Recursion',
      args: '3',
      code: `void tri(int n) {
    if (n <= 0) return;
    tri(n - 1);
    tri(n - 1);
    tri(n - 1);
    printf("%d\\n", n);
}`,
    },
  ],
  cpp: [
    {
      id: 'fib',
      label: 'Fibonacci (return)',
      args: '5',
      code: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    },
    {
      id: 'factorial',
      label: 'Factorial',
      args: '5',
      code: `int fact(int n) {
    if (n <= 1) return 1;
    int sub = fact(n - 1);
    cout << n * sub << endl;
    return n * sub;
}`,
    },
    {
      id: 'countdown',
      label: 'Countdown + Up',
      args: '4',
      code: `void count(int n) {
    if (n <= 0) return;
    cout << n << endl;
    count(n - 1);
    cout << n << endl;
}`,
    },
    {
      id: 'ternary-tree',
      label: '3-Way Recursion',
      args: '3',
      code: `void tri(int n) {
    if (n <= 0) return;
    tri(n - 1);
    tri(n - 1);
    tri(n - 1);
    cout << n << endl;
}`,
    },
  ],
  js: [
    {
      id: 'fib',
      label: 'Fibonacci (return)',
      args: '5',
      code: `function fib(n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    },
    {
      id: 'factorial',
      label: 'Factorial',
      args: '5',
      code: `function fact(n) {
    if (n <= 1) return 1;
    const sub = fact(n - 1);
    console.log(n * sub);
    return n * sub;
}`,
    },
    {
      id: 'countdown',
      label: 'Countdown + Up',
      args: '4',
      code: `function count(n) {
    if (n <= 0) return;
    console.log(n);
    count(n - 1);
    console.log(n);
}`,
    },
    {
      id: 'ternary-tree',
      label: '3-Way Recursion',
      args: '3',
      code: `function tri(n) {
    if (n <= 0) return;
    tri(n - 1);
    tri(n - 1);
    tri(n - 1);
    console.log(n);
}`,
    },
  ],
  python: [
    {
      id: 'fib',
      label: 'Fibonacci (return)',
      args: '5',
      code: `def fib(n):
    if n <= 1: return n
    return fib(n - 1) + fib(n - 2)`,
    },
    {
      id: 'factorial',
      label: 'Factorial',
      args: '5',
      code: `def fact(n):
    if n <= 1: return 1
    sub = fact(n - 1)
    print(n * sub)
    return n * sub`,
    },
    {
      id: 'countdown',
      label: 'Countdown + Up',
      args: '4',
      code: `def count(n):
    if n <= 0: return
    print(n)
    count(n - 1)
    print(n)`,
    },
    {
      id: 'ternary-tree',
      label: '3-Way Recursion',
      args: '3',
      code: `def tri(n):
    if n <= 0: return
    tri(n - 1)
    tri(n - 1)
    tri(n - 1)
    print(n)`,
    },
  ],
};

export const CUSTOM_STARTER_TEMPLATES = STARTER_TEMPLATES_BY_LANG.java;

export function getStarterTemplates(language = 'java') {
  return STARTER_TEMPLATES_BY_LANG[language] || STARTER_TEMPLATES_BY_LANG.java;
}

class ParseError extends Error {
  constructor(message, line = 1) {
    super(message);
    this.name = 'ParseError';
    this.line = line;
  }
}

class RuntimeLimitError extends Error {
  constructor(message, line = 1) {
    super(message);
    this.name = 'RuntimeLimitError';
    this.line = line;
  }
}

class ReturnSignal {
  constructor(value, line) {
    this.value = value;
    this.line = line;
  }
}

export function detectLanguage(source, preferred = 'auto') {
  const s = source || '';
  if (/^\s*def\s+[A-Za-z_]\w*\s*\([^)]*\)\s*:/m.test(s)) return 'python';
  if (/System\.out\.print|\bstatic\s+(?:void|int|long|double|boolean|String)\b/.test(s)) {
    return 'java';
  }
  if (/\b(?:std::)?cout\s*<</.test(s) || /#include\s*<iostream>/.test(s)) return 'cpp';
  if (/\bprintf\s*\(/.test(s) || /#include\s*<stdio\.h>/.test(s)) return 'c';
  if (/\bfunction\s+[A-Za-z_]\w*\s*\(|console\.log\s*\(|=>/.test(s)) return 'js';
  if (preferred && preferred !== 'auto') return preferred;
  return 'java';
}

/* ===========================
 * PYTHON TOKENIZER & PARSER
 * =========================== */

function tokenizePython(source) {
  const rawLines = source.replace(/\r\n/g, '\n').split('\n');
  const tokens = [];
  const indentStack = [0];
  let bracketDepth = 0;

  for (let lineIdx = 0; lineIdx < rawLines.length; lineIdx += 1) {
    const lineNo = lineIdx + 1;
    const raw = rawLines[lineIdx];

    // Check if blank or comment-only outside brackets
    let trimmedStart = 0;
    let indent = 0;
    while (trimmedStart < raw.length && (raw[trimmedStart] === ' ' || raw[trimmedStart] === '\t')) {
      indent += raw[trimmedStart] === '\t' ? 4 : 1;
      trimmedStart += 1;
    }

    if (trimmedStart >= raw.length || raw[trimmedStart] === '#') {
      continue;
    }

    if (bracketDepth === 0) {
      const currentIndent = indentStack[indentStack.length - 1];
      if (indent > currentIndent) {
        indentStack.push(indent);
        tokens.push({ type: 'INDENT', value: 'INDENT', line: lineNo });
      } else if (indent < currentIndent) {
        while (indentStack.length > 1 && indentStack[indentStack.length - 1] > indent) {
          indentStack.pop();
          tokens.push({ type: 'DEDENT', value: 'DEDENT', line: lineNo });
        }
        if (indentStack[indentStack.length - 1] !== indent) {
          throw new ParseError('Inconsistent Python indentation.', lineNo);
        }
      }
    }

    let i = trimmedStart;
    while (i < raw.length) {
      const ch = raw[i];
      if (ch === ' ' || ch === '\t') {
        i += 1;
        continue;
      }
      if (ch === '#') {
        break;
      }

      if (ch === '"' || ch === "'") {
        const quote = ch;
        i += 1;
        let val = '';
        while (i < raw.length && raw[i] !== quote) {
          if (raw[i] === '\\' && i + 1 < raw.length) {
            const esc = raw[i + 1];
            if (esc === 'n') val += '\n';
            else if (esc === 't') val += '\t';
            else val += esc;
            i += 2;
          } else {
            val += raw[i];
            i += 1;
          }
        }
        if (i >= raw.length) {
          throw new ParseError('Unterminated string literal.', lineNo);
        }
        i += 1;
        tokens.push({ type: 'STRING', value: val, line: lineNo });
        continue;
      }

      if (/[0-9]/.test(ch)) {
        let numStr = '';
        let hasDot = false;
        while (i < raw.length && (/[0-9]/.test(raw[i]) || (raw[i] === '.' && !hasDot))) {
          if (raw[i] === '.') hasDot = true;
          numStr += raw[i];
          i += 1;
        }
        tokens.push({ type: 'NUMBER', value: Number(numStr), line: lineNo });
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        let ident = '';
        while (i < raw.length && /[A-Za-z0-9_]/.test(raw[i])) {
          ident += raw[i];
          i += 1;
        }
        if (ident === 'True' || ident === 'False') {
          tokens.push({ type: 'BOOLEAN', value: ident === 'True', line: lineNo });
        } else if (ident === 'None') {
          tokens.push({ type: 'NULL', value: null, line: lineNo });
        } else {
          tokens.push({ type: 'IDENT', value: ident, line: lineNo });
        }
        continue;
      }

      const three = raw.slice(i, i + 3);
      if (three === '//=' || three === '**=') {
        tokens.push({ type: 'OP', value: three, line: lineNo });
        i += 3;
        continue;
      }

      const two = raw.slice(i, i + 2);
      if (['<=', '>=', '==', '!=', '//', '**', '+=', '-=', '*=', '/=', '->'].includes(two)) {
        tokens.push({ type: 'OP', value: two, line: lineNo });
        i += 2;
        continue;
      }

      if ('()[]:,.+-*/%<>='.includes(ch)) {
        if (ch === '(' || ch === '[') bracketDepth += 1;
        if (ch === ')' || ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
        tokens.push({ type: 'PUNCT', value: ch, line: lineNo });
        i += 1;
        continue;
      }

      throw new ParseError(`Unexpected character "${ch}".`, lineNo);
    }

    if (bracketDepth === 0) {
      tokens.push({ type: 'NEWLINE', value: '\n', line: lineNo });
    }
  }

  const endLine = Math.max(1, rawLines.length);
  while (indentStack.length > 1) {
    indentStack.pop();
    tokens.push({ type: 'DEDENT', value: 'DEDENT', line: endLine });
  }
  tokens.push({ type: 'EOF', value: '', line: endLine });
  return tokens;
}

function parsePythonProgram(tokens) {
  let pos = 0;
  const peek = (offset = 0) => tokens[Math.min(pos + offset, tokens.length - 1)];
  const advance = () => tokens[pos++];
  const match = (val) => {
    if (peek().value === val) {
      advance();
      return true;
    }
    return false;
  };
  const matchType = (type) => {
    if (peek().type === type) {
      advance();
      return true;
    }
    return false;
  };
  const expect = (val, msg) => {
    const tok = peek();
    if (tok.value !== val) {
      throw new ParseError(msg || `Expected "${val}" but found "${tok.value || 'end of input'}".`, tok.line);
    }
    return advance();
  };

  function skipNewlines() {
    while (peek().type === 'NEWLINE') advance();
  }

  function parseSuite() {
    if (peek().type === 'NEWLINE') {
      advance();
      if (!matchType('INDENT')) {
        throw new ParseError('Expected an indented block.', peek().line);
      }
      const statements = [];
      let endLine = peek().line;
      while (peek().type !== 'DEDENT' && peek().type !== 'EOF') {
        skipNewlines();
        if (peek().type === 'DEDENT' || peek().type === 'EOF') break;
        const stmt = parseStatement();
        statements.push(stmt);
        endLine = stmt.endLine || stmt.line;
      }
      matchType('DEDENT');
      return {
        type: 'Block',
        statements,
        line: statements[0]?.line || endLine,
        endLine,
      };
    }

    // Inline single-line suite e.g. `if n <= 1: return`
    const stmt = parseInlineStatement();
    return {
      type: 'Block',
      statements: [stmt],
      line: stmt.line,
      endLine: stmt.line,
    };
  }

  function parseInlineStatement() {
    const tok = peek();
    if (tok.type === 'IDENT' && tok.value === 'return') {
      advance();
      let argument = null;
      if (peek().type !== 'NEWLINE' && peek().type !== 'DEDENT' && peek().type !== 'EOF') {
        argument = parseExpression();
      }
      matchType('NEWLINE');
      return { type: 'ReturnStatement', argument, line: tok.line, endLine: tok.line };
    }
    if (tok.type === 'IDENT' && tok.value === 'pass') {
      advance();
      matchType('NEWLINE');
      return { type: 'EmptyStatement', line: tok.line, endLine: tok.line };
    }
    const expr = parseExpression();
    matchType('NEWLINE');
    return { type: 'ExpressionStatement', expression: expr, line: tok.line, endLine: tok.line };
  }

  function parseIfChain(keyword = 'if') {
    const tok = advance();
    const test = parseExpression();
    expect(':', `Expected ":" after ${keyword} condition.`);
    const consequent = parseSuite();
    let alternate = null;
    skipNewlines();
    if (peek().type === 'IDENT' && peek().value === 'elif') {
      alternate = parseIfChain('elif');
    } else if (peek().type === 'IDENT' && peek().value === 'else') {
      advance();
      expect(':', 'Expected ":" after else.');
      alternate = parseSuite();
    }
    return {
      type: 'IfStatement',
      test,
      consequent,
      alternate,
      line: tok.line,
      endLine: alternate?.endLine || consequent.endLine,
    };
  }

  function parseStatement() {
    const tok = peek();

    if (tok.type === 'IDENT' && tok.value === 'if') {
      return parseIfChain('if');
    }

    if (tok.type === 'IDENT' && tok.value === 'while') {
      advance();
      const test = parseExpression();
      expect(':', 'Expected ":" after while condition.');
      const body = parseSuite();
      return {
        type: 'WhileStatement',
        test,
        body,
        line: tok.line,
        endLine: body.endLine,
      };
    }

    if (tok.type === 'IDENT' && tok.value === 'for') {
      advance();
      const varTok = peek();
      if (varTok.type !== 'IDENT') {
        throw new ParseError('Expected loop variable after "for".', varTok.line);
      }
      advance();
      if (peek().value !== 'in') {
        throw new ParseError('Expected "in" in Python for-loop.', peek().line);
      }
      advance();
      if (peek().value !== 'range') {
        throw new ParseError('Python for-loops currently support range(...).', peek().line);
      }
      advance();
      expect('(', 'Expected "(" after range.');
      const rangeArgs = [];
      if (peek().value !== ')') {
        while (true) {
          rangeArgs.push(parseExpression());
          if (!match(',')) break;
        }
      }
      expect(')', 'Expected ")" after range arguments.');
      expect(':', 'Expected ":" after for-loop header.');
      const body = parseSuite();
      return {
        type: 'PyRangeForStatement',
        varName: varTok.value,
        rangeArgs,
        body,
        line: tok.line,
        endLine: body.endLine,
      };
    }

    return parseInlineStatement();
  }

  function parseFunction() {
    const defTok = peek();
    if (defTok.type !== 'IDENT' || defTok.value !== 'def') {
      throw new ParseError('Expected Python function starting with "def name(params):".', defTok.line);
    }
    advance();
    const nameTok = peek();
    if (nameTok.type !== 'IDENT') {
      throw new ParseError('Expected function name after "def".', nameTok.line);
    }
    advance();
    expect('(', 'Expected "(" after function name.');
    const params = [];
    if (peek().value !== ')') {
      while (true) {
        const pTok = peek();
        if (pTok.type !== 'IDENT') {
          throw new ParseError(`Expected parameter name, found "${pTok.value}".`, pTok.line);
        }
        advance();
        // Optional Python type annotation `: int`
        if (match(':')) {
          if (peek().type === 'IDENT') advance();
        }
        params.push(pTok.value);
        if (!match(',')) break;
      }
    }
    expect(')', 'Expected ")" after parameter list.');
    if (match('->')) {
      if (peek().type === 'IDENT') advance();
    }
    expect(':', 'Expected ":" after function signature.');
    const body = parseSuite();
    return {
      type: 'FunctionDecl',
      name: nameTok.value,
      params,
      body,
      language: 'python',
      line: defTok.line,
    };
  }

  function parseExpression() {
    return parseAssignment();
  }

  function parseAssignment() {
    const left = parseConditional();
    const tok = peek();
    if (['=', '+=', '-=', '*=', '/=', '//='].includes(tok.value)) {
      advance();
      const right = parseAssignment();
      if (left.type !== 'Identifier') {
        throw new ParseError('Invalid assignment target.', tok.line);
      }
      return {
        type: 'AssignmentExpression',
        operator: tok.value,
        left,
        right,
        line: tok.line,
      };
    }
    return left;
  }

  function parseConditional() {
    const expr = parseOr();
    if (peek().type === 'IDENT' && peek().value === 'if') {
      const ifTok = advance();
      const test = parseOr();
      if (peek().type !== 'IDENT' || peek().value !== 'else') {
        throw new ParseError('Expected "else" in Python conditional expression.', ifTok.line);
      }
      advance();
      const alternate = parseConditional();
      return {
        type: 'ConditionalExpression',
        test,
        consequent: expr,
        alternate,
        line: ifTok.line,
      };
    }
    return expr;
  }

  function parseOr() {
    let left = parseAnd();
    while (peek().type === 'IDENT' && peek().value === 'or') {
      const op = advance();
      const right = parseAnd();
      left = { type: 'LogicalExpression', operator: '||', left, right, line: op.line };
    }
    return left;
  }

  function parseAnd() {
    let left = parseNot();
    while (peek().type === 'IDENT' && peek().value === 'and') {
      const op = advance();
      const right = parseNot();
      left = { type: 'LogicalExpression', operator: '&&', left, right, line: op.line };
    }
    return left;
  }

  function parseNot() {
    if (peek().type === 'IDENT' && peek().value === 'not') {
      const op = advance();
      return {
        type: 'UnaryExpression',
        operator: '!',
        argument: parseNot(),
        prefix: true,
        line: op.line,
      };
    }
    return parseComparison();
  }

  function parseComparison() {
    let left = parseAdditive();
    while (['==', '!=', '<', '<=', '>', '>='].includes(peek().value)) {
      const op = advance();
      const right = parseAdditive();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseAdditive() {
    let left = parseMultiplicative();
    while (['+', '-'].includes(peek().value)) {
      const op = advance();
      const right = parseMultiplicative();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseMultiplicative() {
    let left = parseUnary();
    while (['*', '/', '//', '%'].includes(peek().value)) {
      const op = advance();
      const right = parseUnary();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseUnary() {
    if (['-', '+'].includes(peek().value)) {
      const op = advance();
      return {
        type: 'UnaryExpression',
        operator: op.value,
        argument: parseUnary(),
        prefix: true,
        line: op.line,
      };
    }
    return parsePower();
  }

  function parsePower() {
    let left = parseCallOrMember();
    if (peek().value === '**') {
      const op = advance();
      const right = parseUnary();
      return { type: 'BinaryExpression', operator: '**', left, right, line: op.line };
    }
    return left;
  }

  function parseCallOrMember() {
    let expr = parsePrimary();
    while (true) {
      if (match('.')) {
        const prop = peek();
        if (prop.type !== 'IDENT') {
          throw new ParseError('Expected attribute name after ".".', prop.line);
        }
        advance();
        expr = { type: 'MemberExpression', object: expr, property: prop.value, line: prop.line };
      } else if (match('(')) {
        const args = [];
        if (peek().value !== ')') {
          while (true) {
            args.push(parseExpression());
            if (!match(',')) break;
          }
        }
        expect(')', 'Expected ")" after arguments.');
        expr = { type: 'CallExpression', callee: expr, arguments: args, line: expr.line };
      } else {
        break;
      }
    }
    return expr;
  }

  function parsePrimary() {
    const tok = peek();
    if (tok.type === 'NUMBER' || tok.type === 'STRING' || tok.type === 'BOOLEAN' || tok.type === 'NULL') {
      advance();
      return { type: 'Literal', value: tok.value, line: tok.line };
    }
    if (tok.type === 'IDENT') {
      advance();
      return { type: 'Identifier', name: tok.value, line: tok.line };
    }
    if (match('(')) {
      const expr = parseExpression();
      expect(')', 'Expected ")" after expression.');
      return expr;
    }
    throw new ParseError(`Unexpected token "${tok.value || 'end of file'}".`, tok.line);
  }

  const functions = {};
  const functionOrder = [];

  skipNewlines();
  while (peek().type !== 'EOF') {
    const fn = parseFunction();
    functions[fn.name] = fn;
    functionOrder.push(fn.name);
    skipNewlines();
  }

  if (functionOrder.length === 0) {
    throw new ParseError('Please enter a Python function definition starting with "def".', 1);
  }

  return { functions, entryName: functionOrder[0] };
}

/* ==========================================
 * C / C++ / JAVA / JS TOKENIZER & PARSER
 * ========================================== */

function tokenizeCFamily(source) {
  const tokens = [];
  let i = 0;
  let line = 1;
  const len = source.length;

  while (i < len) {
    const ch = source[i];

    if (ch === '\n') {
      line += 1;
      i += 1;
      continue;
    }
    if (ch === '\r' || ch === ' ' || ch === '\t') {
      i += 1;
      continue;
    }

    // Preprocessor directives in C/C++ (#include <...>, #define ...)
    if (ch === '#') {
      while (i < len && source[i] !== '\n') i += 1;
      continue;
    }

    // Line comment
    if (ch === '/' && source[i + 1] === '/') {
      i += 2;
      while (i < len && source[i] !== '\n') i += 1;
      continue;
    }

    // Block comment
    if (ch === '/' && source[i + 1] === '*') {
      i += 2;
      while (i < len && !(source[i] === '*' && source[i + 1] === '/')) {
        if (source[i] === '\n') line += 1;
        i += 1;
      }
      if (i >= len) {
        throw new ParseError('Unterminated block comment.', line);
      }
      i += 2;
      continue;
    }

    // String literal
    if (ch === '"' || ch === "'") {
      const quote = ch;
      const startLine = line;
      i += 1;
      let val = '';
      while (i < len && source[i] !== quote) {
        if (source[i] === '\n') {
          throw new ParseError('Unterminated string literal.', startLine);
        }
        if (source[i] === '\\' && i + 1 < len) {
          const esc = source[i + 1];
          if (esc === 'n') val += '\n';
          else if (esc === 't') val += '\t';
          else val += esc;
          i += 2;
        } else {
          val += source[i];
          i += 1;
        }
      }
      if (i >= len) {
        throw new ParseError('Unterminated string literal.', startLine);
      }
      i += 1;
      tokens.push({ type: 'STRING', value: val, line: startLine });
      continue;
    }

    // Number literal
    if (/[0-9]/.test(ch)) {
      let numStr = '';
      let hasDot = false;
      while (i < len && (/[0-9]/.test(source[i]) || (source[i] === '.' && !hasDot))) {
        if (source[i] === '.') hasDot = true;
        numStr += source[i];
        i += 1;
      }
      // Optional C/Java suffix like 1L, 2.5f
      if (i < len && /[lLfFuU]/.test(source[i])) i += 1;
      tokens.push({ type: 'NUMBER', value: Number(numStr), line });
      continue;
    }

    // Identifier / keyword
    if (/[A-Za-z_$]/.test(ch)) {
      let ident = '';
      while (i < len && /[A-Za-z0-9_$]/.test(source[i])) {
        ident += source[i];
        i += 1;
      }
      if (ident === 'true' || ident === 'false') {
        tokens.push({ type: 'BOOLEAN', value: ident === 'true', line });
      } else if (ident === 'null' || ident === 'nullptr' || ident === 'NULL') {
        tokens.push({ type: 'NULL', value: null, line });
      } else {
        tokens.push({ type: 'IDENT', value: ident, line });
      }
      continue;
    }

    const three = source.slice(i, i + 3);
    if (three === '===' || three === '!==') {
      tokens.push({ type: 'OP', value: three, line });
      i += 3;
      continue;
    }

    const two = source.slice(i, i + 2);
    if (
      [
        '<=',
        '>=',
        '==',
        '!=',
        '&&',
        '||',
        '++',
        '--',
        '+=',
        '-=',
        '*=',
        '/=',
        '<<',
        '>>',
        '::',
        '=>',
      ].includes(two)
    ) {
      tokens.push({ type: 'OP', value: two, line });
      i += 2;
      continue;
    }

    if ('(){}[];,.:?+-*/%<>!=&'.includes(ch)) {
      tokens.push({ type: 'PUNCT', value: ch, line });
      i += 1;
      continue;
    }

    throw new ParseError(`Unexpected character "${ch}".`, line);
  }

  tokens.push({ type: 'EOF', value: '', line });
  return tokens;
}

function parseCFamilyProgram(tokens, language) {
  let pos = 0;

  const peek = (offset = 0) => tokens[Math.min(pos + offset, tokens.length - 1)];
  const advance = () => tokens[pos++];
  const match = (val) => {
    if (peek().value === val) {
      advance();
      return true;
    }
    return false;
  };
  const expect = (val, msg) => {
    const tok = peek();
    if (tok.value !== val) {
      throw new ParseError(msg || `Expected "${val}" but found "${tok.value || 'end of input'}".`, tok.line);
    }
    return advance();
  };

  function isTypeToken(tok) {
    return tok.type === 'IDENT' && TYPE_KEYWORDS.has(tok.value);
  }

  function consumeOptionalTypePrefix() {
    let consumed = false;
    while (peek().type === 'IDENT' && MODIFIERS.has(peek().value)) {
      advance();
      consumed = true;
    }
    // Support std::string etc.
    if (peek().value === 'std' && peek(1).value === '::') {
      advance();
      advance();
      if (peek().type === 'IDENT') advance();
      consumed = true;
    }
    while (
      peek().type === 'IDENT' &&
      (isTypeToken(peek()) || (/^[A-Z]/.test(peek().value) && peek(1).type === 'IDENT'))
    ) {
      // Stop if this is actually the variable/function name followed by =, (, ;, or ,
      if (['=', '(', ';', ',', ')'].includes(peek(1).value)) break;
      advance();
      consumed = true;
    }
    // Optional C++ reference `&` or pointer `*`
    while (peek().value === '&' || peek().value === '*') {
      if (peek(1).type === 'IDENT') {
        advance();
      } else {
        break;
      }
    }
    return consumed;
  }

  function parseParams() {
    expect('(', 'Expected "(" for parameter list.');
    const params = [];
    if (peek().value !== ')') {
      while (true) {
        consumeOptionalTypePrefix();
        const nameTok = peek();
        if (nameTok.type !== 'IDENT') {
          throw new ParseError(`Expected parameter name, found "${nameTok.value}".`, nameTok.line);
        }
        advance();
        params.push(nameTok.value);
        if (!match(',')) break;
      }
    }
    expect(')', 'Expected ")" after parameter list.');
    return params;
  }

  function parseFunction() {
    const startLine = peek().line;

    // Skip `using namespace std;` if present at top level
    if (peek().type === 'IDENT' && peek().value === 'using') {
      while (peek().type !== 'EOF' && peek().value !== ';') advance();
      match(';');
      return null;
    }

    let isStaticTyped = false;

    // JS arrow function: const fun = (n) => { ... } or const fun = n => { ... }
    if (
      peek().type === 'IDENT' &&
      ['const', 'let', 'var'].includes(peek().value) &&
      peek(1).type === 'IDENT' &&
      peek(2).value === '='
    ) {
      advance(); // const/let/var
      const nameTok = advance();
      advance(); // =
      let params = [];
      if (peek().value === '(') {
        params = parseParams();
      } else if (peek().type === 'IDENT') {
        params = [advance().value];
      }
      expect('=>', 'Expected "=>" in arrow function.');
      const body = peek().value === '{' ? parseBlock() : {
        type: 'Block',
        statements: [{ type: 'ReturnStatement', argument: parseExpression(), line: peek().line }],
        line: peek().line,
        endLine: peek().line,
      };
      match(';');
      return {
        type: 'FunctionDecl',
        name: nameTok.value,
        params,
        body,
        isStaticTyped: false,
        line: startLine,
      };
    }

    while (peek().type === 'IDENT' && MODIFIERS.has(peek().value)) {
      isStaticTyped = true;
      advance();
    }

    if (peek().type === 'IDENT' && peek().value === 'function') {
      advance();
    } else if (consumeOptionalTypePrefix()) {
      isStaticTyped = true;
    }

    const nameTok = peek();
    if (nameTok.type !== 'IDENT') {
      throw new ParseError(
        'Expected a function definition like "void fun(int n) { ... }" or "function fun(n) { ... }".',
        nameTok.line
      );
    }
    advance();

    const params = parseParams();
    const body = parseBlock();

    return {
      type: 'FunctionDecl',
      name: nameTok.value,
      params,
      body,
      isStaticTyped: isStaticTyped || language === 'c' || language === 'cpp' || language === 'java',
      line: startLine,
    };
  }

  function parseBlock() {
    const openTok = expect('{', 'Expected "{" to open block.');
    const statements = [];
    while (peek().type !== 'EOF' && peek().value !== '}') {
      statements.push(parseStatement());
    }
    const closeTok = expect('}', 'Expected "}" to close block.');
    return {
      type: 'Block',
      statements,
      line: openTok.line,
      endLine: closeTok.line,
    };
  }

  function isVarDeclStart() {
    const t0 = peek(0);
    const t1 = peek(1);
    if (t0.type !== 'IDENT') return false;
    if (t0.value === 'std' && t1.value === '::') {
      return peek(2).type === 'IDENT' && peek(3).type === 'IDENT';
    }
    if ((TYPE_KEYWORDS.has(t0.value) || MODIFIERS.has(t0.value)) && t1.type === 'IDENT') {
      return true;
    }
    return false;
  }

  function parseVarDecl(requireSemi = true) {
    const startTok = peek();
    consumeOptionalTypePrefix();
    const varType = startTok.value;
    const decls = [];
    while (true) {
      const nameTok = peek();
      if (nameTok.type !== 'IDENT') {
        throw new ParseError(`Expected variable name, found "${nameTok.value}".`, nameTok.line);
      }
      advance();
      let init = null;
      if (match('=')) {
        init = parseExpression();
      }
      decls.push({ name: nameTok.value, init, line: nameTok.line });
      if (!match(',')) break;
    }
    if (requireSemi) match(';');
    return {
      type: 'VarDecl',
      varType,
      decls,
      line: startTok.line,
    };
  }

  function parseStatement() {
    const tok = peek();

    if (tok.value === '{') return parseBlock();

    if (tok.type === 'IDENT' && tok.value === 'if') {
      advance();
      expect('(', 'Expected "(" after "if".');
      const test = parseExpression();
      expect(')', 'Expected ")" after if condition.');
      const consequent = parseStatement();
      let alternate = null;
      if (peek().type === 'IDENT' && peek().value === 'else') {
        advance();
        alternate = parseStatement();
      }
      return { type: 'IfStatement', test, consequent, alternate, line: tok.line };
    }

    if (tok.type === 'IDENT' && tok.value === 'while') {
      advance();
      expect('(', 'Expected "(" after "while".');
      const test = parseExpression();
      expect(')', 'Expected ")" after while condition.');
      const body = parseStatement();
      return { type: 'WhileStatement', test, body, line: tok.line };
    }

    if (tok.type === 'IDENT' && tok.value === 'for') {
      advance();
      expect('(', 'Expected "(" after "for".');
      let init = null;
      if (peek().value !== ';') {
        init = isVarDeclStart() ? parseVarDecl(false) : parseExpression();
      }
      expect(';', 'Expected ";" after for-loop initializer.');
      let test = null;
      if (peek().value !== ';') test = parseExpression();
      expect(';', 'Expected ";" after for-loop condition.');
      let update = null;
      if (peek().value !== ')') update = parseExpression();
      expect(')', 'Expected ")" after for-loop header.');
      const body = parseStatement();
      return { type: 'ForStatement', init, test, update, body, line: tok.line };
    }

    if (tok.type === 'IDENT' && tok.value === 'return') {
      advance();
      let argument = null;
      if (peek().value !== ';' && peek().value !== '}' && peek().type !== 'EOF') {
        argument = parseExpression();
      }
      match(';');
      return { type: 'ReturnStatement', argument, line: tok.line };
    }

    if (isVarDeclStart()) return parseVarDecl(true);

    if (tok.value === ';') {
      advance();
      return { type: 'EmptyStatement', line: tok.line };
    }

    const expr = parseExpression();
    match(';');
    return { type: 'ExpressionStatement', expression: expr, line: tok.line };
  }

  function parseExpression() {
    return parseAssignment();
  }

  function parseAssignment() {
    const left = parseTernary();
    const tok = peek();
    if (['=', '+=', '-=', '*=', '/='].includes(tok.value)) {
      advance();
      const right = parseAssignment();
      if (left.type !== 'Identifier') {
        throw new ParseError('Invalid assignment target.', tok.line);
      }
      return { type: 'AssignmentExpression', operator: tok.value, left, right, line: tok.line };
    }
    return left;
  }

  function parseTernary() {
    const test = parseLogicalOr();
    if (match('?')) {
      const consequent = parseExpression();
      expect(':', 'Expected ":" in ternary expression.');
      const alternate = parseTernary();
      return { type: 'ConditionalExpression', test, consequent, alternate, line: test.line };
    }
    return test;
  }

  function parseLogicalOr() {
    let left = parseLogicalAnd();
    while (peek().value === '||') {
      const op = advance();
      const right = parseLogicalAnd();
      left = { type: 'LogicalExpression', operator: '||', left, right, line: op.line };
    }
    return left;
  }

  function parseLogicalAnd() {
    let left = parseEquality();
    while (peek().value === '&&') {
      const op = advance();
      const right = parseEquality();
      left = { type: 'LogicalExpression', operator: '&&', left, right, line: op.line };
    }
    return left;
  }

  function parseEquality() {
    let left = parseRelational();
    while (['==', '!=', '===', '!=='].includes(peek().value)) {
      const op = advance();
      const right = parseRelational();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseRelational() {
    let left = parseShift();
    while (['<', '<=', '>', '>='].includes(peek().value)) {
      const op = advance();
      const right = parseShift();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseShift() {
    let left = parseAdditive();
    while (peek().value === '<<' || peek().value === '>>') {
      const op = advance();
      const right = parseAdditive();
      left = { type: 'ShiftExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseAdditive() {
    let left = parseMultiplicative();
    while (['+', '-'].includes(peek().value)) {
      const op = advance();
      const right = parseMultiplicative();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseMultiplicative() {
    let left = parseUnary();
    while (['*', '/', '%'].includes(peek().value)) {
      const op = advance();
      const right = parseUnary();
      left = { type: 'BinaryExpression', operator: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseUnary() {
    const tok = peek();
    if (['!', '-', '+', '++', '--'].includes(tok.value)) {
      advance();
      return {
        type: 'UnaryExpression',
        operator: tok.value,
        argument: parseUnary(),
        prefix: true,
        line: tok.line,
      };
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let expr = parseCallOrMember();
    while (['++', '--'].includes(peek().value)) {
      const op = advance();
      if (expr.type !== 'Identifier') {
        throw new ParseError('Invalid increment/decrement target.', op.line);
      }
      expr = { type: 'UpdateExpression', operator: op.value, argument: expr, prefix: false, line: op.line };
    }
    return expr;
  }

  function parseCallOrMember() {
    let expr = parsePrimary();
    while (true) {
      if (match('.') || match('::')) {
        const prop = peek();
        if (prop.type !== 'IDENT') {
          throw new ParseError('Expected identifier after member operator.', prop.line);
        }
        advance();
        expr = { type: 'MemberExpression', object: expr, property: prop.value, line: prop.line };
      } else if (match('(')) {
        const args = [];
        if (peek().value !== ')') {
          while (true) {
            args.push(parseExpression());
            if (!match(',')) break;
          }
        }
        expect(')', 'Expected ")" after function arguments.');
        expr = { type: 'CallExpression', callee: expr, arguments: args, line: expr.line };
      } else {
        break;
      }
    }
    return expr;
  }

  function parsePrimary() {
    const tok = peek();
    if (tok.type === 'NUMBER' || tok.type === 'STRING' || tok.type === 'BOOLEAN' || tok.type === 'NULL') {
      advance();
      return { type: 'Literal', value: tok.value, line: tok.line };
    }
    if (tok.type === 'IDENT') {
      advance();
      return { type: 'Identifier', name: tok.value, line: tok.line };
    }
    if (match('(')) {
      const expr = parseExpression();
      expect(')', 'Expected ")" after grouped expression.');
      return expr;
    }
    throw new ParseError(`Unexpected token "${tok.value || 'end of file'}".`, tok.line);
  }

  const functions = {};
  const functionOrder = [];

  while (peek().type !== 'EOF') {
    const fn = parseFunction();
    if (fn) {
      functions[fn.name] = fn;
      functionOrder.push(fn.name);
    }
  }

  if (functionOrder.length === 0) {
    throw new ParseError('Please enter a recursive function definition.', 1);
  }

  return { functions, entryName: functionOrder[0] };
}

/* ==========================================
 * SHARED HELPERS & STEP-EMITTING INTERPRETER
 * ========================================== */

function getCalleePath(callee) {
  if (callee.type === 'Identifier') return callee.name;
  if (callee.type === 'MemberExpression') {
    return `${getCalleePath(callee.object)}.${callee.property}`;
  }
  return '';
}

function formatArgs(args) {
  return args.map((v) => (typeof v === 'string' ? `"${v}"` : String(v))).join(', ');
}

function formatPrintf(args) {
  if (args.length === 0) return '';
  if (typeof args[0] !== 'string') return String(args[0]);
  let argIdx = 1;
  const formatted = args[0].replace(/%(?:\.\d+)?(?:ll|l)?[diufscx]/g, (spec) => {
    if (argIdx >= args.length) return spec;
    const val = args[argIdx++];
    const precMatch = spec.match(/%\.(\d+)f/);
    if (precMatch && typeof val === 'number') {
      return val.toFixed(Number(precMatch[1]));
    }
    return String(val);
  });
  return formatted.replace(/\n+$/, '');
}

function flattenCoutChain(expr) {
  const parts = [];
  let cur = expr;
  while (cur.type === 'ShiftExpression' && cur.operator === '<<') {
    parts.unshift(cur.right);
    cur = cur.left;
  }
  const rootName = getCalleePath(cur);
  if (rootName === 'cout' || rootName === 'std.cout') {
    return parts;
  }
  return null;
}

export function parseInitialArgs(argsText, expectedCount) {
  const trimmed = String(argsText ?? '').trim();
  if (!trimmed) {
    if (expectedCount === 0) return [];
    throw new Error('Please provide an initial input value (e.g., 5).');
  }

  const parts = trimmed.split(',').map((s) => s.trim()).filter(Boolean);
  const parsed = parts.map((part) => {
    if (/^-?\d+(\.\d+)?$/.test(part)) return Number(part);
    if (part === 'true' || part === 'True') return true;
    if (part === 'false' || part === 'False') return false;
    if (
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith("'") && part.endsWith("'"))
    ) {
      return part.slice(1, -1);
    }
    throw new Error(
      `Invalid initial argument "${part}". Use numbers (e.g. 5 or 4, 2), booleans, or quoted strings.`
    );
  });

  if (parsed.length !== expectedCount) {
    throw new Error(
      `Expected ${expectedCount} argument${expectedCount === 1 ? '' : 's'} for this function, got ${parsed.length}.`
    );
  }

  return parsed;
}

/**
 * Parses and executes user-entered recursive code (Java, C, C++, JS, or Python)
 * into a deterministic trace matching the RecursionViz steps[] schema.
 */
export function generateCustomExecutionTrace(
  sourceCode,
  argsInput,
  layoutTreeFn,
  preferredLanguage = 'auto'
) {
  const language = detectLanguage(sourceCode, preferredLanguage);
  const codeLines = sourceCode.replace(/\r\n/g, '\n').split('\n');

  const { functions, entryName } =
    language === 'python'
      ? parsePythonProgram(tokenizePython(sourceCode))
      : parseCFamilyProgram(tokenizeCFamily(sourceCode), language);

  const entryFn = functions[entryName];
  const initialArgs = parseInitialArgs(argsInput, entryFn.params.length);
  const usesIntDivision = language === 'c' || language === 'cpp' || language === 'java';

  const nodes = {};
  const edges = [];
  const steps = [];
  const currentStack = [];
  const currentTreeState = {};
  const currentConsole = [];
  const currentConsoleMeta = [];
  let nodeCounter = 0;

  function ensureLimits(line) {
    if (steps.length >= MAX_STEPS) {
      throw new RuntimeLimitError(
        `Execution exceeded ${MAX_STEPS} steps. Check your base case or try a smaller input.`,
        line
      );
    }
  }

  function snapshot(action, activeLine, explanation, activeNodeId = null) {
    ensureLimits(activeLine);
    steps.push({
      stepIndex: steps.length,
      action,
      activeLine,
      activeNodeId,
      stack: currentStack.map((frame) => ({ ...frame })),
      treeState: { ...currentTreeState },
      consoleOutput: [...currentConsole],
      consoleMeta: currentConsoleMeta.map((item) => ({ ...item })),
      explanation,
    });
  }

  function updateTopFrameLabel(label) {
    if (currentStack.length > 0) {
      currentStack[currentStack.length - 1] = {
        ...currentStack[currentStack.length - 1],
        statusLabel: label,
      };
    }
  }

  function createEnv(parent = null) {
    return { vars: Object.create(null), parent };
  }

  function resolveVar(env, name) {
    let cur = env;
    while (cur) {
      if (Object.prototype.hasOwnProperty.call(cur.vars, name)) return cur;
      cur = cur.parent;
    }
    return null;
  }

  function getVar(env, name, line) {
    const owner = resolveVar(env, name);
    if (!owner) throw new RuntimeLimitError(`Undefined variable "${name}".`, line);
    return owner.vars[name];
  }

  function setVar(env, name, value, line, createIfMissing = false) {
    const owner = resolveVar(env, name);
    if (!owner) {
      if (createIfMissing) {
        env.vars[name] = value;
        return value;
      }
      throw new RuntimeLimitError(`Undefined variable "${name}".`, line);
    }
    owner.vars[name] = value;
    return value;
  }

  function emitPrint(outputVal, line, sourceDesc, frameCtx) {
    const cleanVal =
      typeof outputVal === 'string' ? outputVal.replace(/\n+$/, '') : outputVal;
    currentTreeState[frameCtx.nodeId] = 'active';
    updateTopFrameLabel(`Printing ${cleanVal}`);
    currentConsole.push(cleanVal);
    currentConsoleMeta.push({
      value: cleanVal,
      nodeId: frameCtx.nodeId,
      stepIndex: steps.length,
    });
    snapshot(
      'print',
      line,
      `${frameCtx.callLabel} runs ${sourceDesc}, printing ${cleanVal} to the console.`,
      frameCtx.nodeId
    );
  }

  function evalExpression(expr, env, frameCtx) {
    switch (expr.type) {
      case 'Literal':
        return expr.value;
      case 'Identifier':
        return getVar(env, expr.name, expr.line);
      case 'UnaryExpression': {
        if (expr.operator === '++' || expr.operator === '--') {
          const cur = getVar(env, expr.argument.name, expr.line);
          const next = expr.operator === '++' ? cur + 1 : cur - 1;
          return setVar(env, expr.argument.name, next, expr.line);
        }
        const val = evalExpression(expr.argument, env, frameCtx);
        if (expr.operator === '!') return !val;
        if (expr.operator === '-') return -val;
        if (expr.operator === '+') return +val;
        return val;
      }
      case 'UpdateExpression': {
        const cur = getVar(env, expr.argument.name, expr.line);
        const next = expr.operator === '++' ? cur + 1 : cur - 1;
        setVar(env, expr.argument.name, next, expr.line);
        return cur;
      }
      case 'ShiftExpression': {
        const coutParts = flattenCoutChain(expr);
        if (coutParts) {
          const pieces = [];
          for (const part of coutParts) {
            if (part.type === 'Identifier' && part.name === 'endl') continue;
            if (
              part.type === 'MemberExpression' &&
              getCalleePath(part) === 'std.endl'
            ) {
              continue;
            }
            const val = evalExpression(part, env, frameCtx);
            if (val === '\n') continue;
            pieces.push(val);
          }
          const combined = pieces.length === 1 ? pieces[0] : pieces.join('');
          emitPrint(combined, expr.line, `cout << ...`, frameCtx);
          return undefined;
        }
        const l = evalExpression(expr.left, env, frameCtx);
        const r = evalExpression(expr.right, env, frameCtx);
        return expr.operator === '<<' ? l << r : l >> r;
      }
      case 'BinaryExpression': {
        const l = evalExpression(expr.left, env, frameCtx);
        const r = evalExpression(expr.right, env, frameCtx);
        switch (expr.operator) {
          case '+':
            return l + r;
          case '-':
            return l - r;
          case '*':
            return l * r;
          case '**':
            return l ** r;
          case '//':
            if (r === 0) throw new RuntimeLimitError('Division by zero.', expr.line);
            return Math.floor(l / r);
          case '/':
            if (r === 0) throw new RuntimeLimitError('Division by zero.', expr.line);
            if (usesIntDivision && Number.isInteger(l) && Number.isInteger(r)) {
              return Math.trunc(l / r);
            }
            return l / r;
          case '%':
            return l % r;
          case '<':
            return l < r;
          case '<=':
            return l <= r;
          case '>':
            return l > r;
          case '>=':
            return l >= r;
          case '==':
          case '===':
            return l === r;
          case '!=':
          case '!==':
            return l !== r;
          default:
            return undefined;
        }
      }
      case 'LogicalExpression': {
        const l = evalExpression(expr.left, env, frameCtx);
        if (expr.operator === '&&') return l ? evalExpression(expr.right, env, frameCtx) : false;
        return l ? true : evalExpression(expr.right, env, frameCtx);
      }
      case 'ConditionalExpression': {
        return evalExpression(expr.test, env, frameCtx)
          ? evalExpression(expr.consequent, env, frameCtx)
          : evalExpression(expr.alternate, env, frameCtx);
      }
      case 'AssignmentExpression': {
        const name = expr.left.name;
        const r = evalExpression(expr.right, env, frameCtx);
        const allowCreate = language === 'python' && expr.operator === '=';
        if (expr.operator === '=') return setVar(env, name, r, expr.line, allowCreate);
        const cur = getVar(env, name, expr.line);
        if (expr.operator === '+=') return setVar(env, name, cur + r, expr.line);
        if (expr.operator === '-=') return setVar(env, name, cur - r, expr.line);
        if (expr.operator === '*=') return setVar(env, name, cur * r, expr.line);
        if (expr.operator === '/=') return setVar(env, name, cur / r, expr.line);
        if (expr.operator === '//=') return setVar(env, name, Math.floor(cur / r), expr.line);
        return r;
      }
      case 'CallExpression': {
        const calleeName = getCalleePath(expr.callee);
        const argValues = expr.arguments.map((arg) => evalExpression(arg, env, frameCtx));

        if (
          calleeName === 'System.out.println' ||
          calleeName === 'System.out.print' ||
          calleeName === 'console.log' ||
          calleeName === 'print'
        ) {
          const outputVal =
            argValues.length <= 1 ? argValues[0] ?? '' : argValues.join(' ');
          emitPrint(
            outputVal,
            expr.line,
            `${calleeName}(${formatArgs(argValues)})`,
            frameCtx
          );
          return undefined;
        }

        if (calleeName === 'printf') {
          const out = formatPrintf(argValues);
          emitPrint(out, expr.line, `printf(...)`, frameCtx);
          return undefined;
        }

        // Standard math built-ins across Java / C / C++ / JS / Python
        const cleanBuiltin = calleeName.replace(/^(?:Math|std)\./, '');
        if (['max', 'min', 'abs', 'floor', 'ceil', 'pow', 'round', 'sqrt'].includes(cleanBuiltin)) {
          return Math[cleanBuiltin](...argValues);
        }
        if (calleeName === 'int') return Math.trunc(Number(argValues[0]));
        if (calleeName === 'float') return Number(argValues[0]);
        if (calleeName === 'str') return String(argValues[0]);
        if (calleeName === 'len') return String(argValues[0] ?? '').length;

        if (functions[calleeName]) {
          frameCtx.callCount += 1;
          const callOrdinal = frameCtx.callCount;
          const action = callOrdinal === 1 ? 'call1' : 'call2';
          const childCallLabel = `${calleeName}(${formatArgs(argValues)})`;

          currentTreeState[frameCtx.nodeId] = 'active';
          updateTopFrameLabel(`Calling #${callOrdinal} ${childCallLabel}`);
          snapshot(
            action,
            expr.line,
            `${frameCtx.callLabel} invokes ${childCallLabel} (call #${callOrdinal}).`,
            frameCtx.nodeId
          );

          currentTreeState[frameCtx.nodeId] = 'waiting';
          updateTopFrameLabel(`Waiting on ${childCallLabel}`);

          const branch =
            callOrdinal === 1 ? 'left' : callOrdinal === 2 ? 'right' : `child-${callOrdinal}`;
          const retVal = invokeFunction(
            calleeName,
            argValues,
            frameCtx.nodeId,
            frameCtx.depth + 1,
            branch,
            callOrdinal
          );

          currentTreeState[frameCtx.nodeId] = 'active';
          return retVal;
        }

        throw new RuntimeLimitError(`Unknown function "${calleeName}".`, expr.line);
      }
      default:
        return undefined;
    }
  }

  function execStatement(stmt, env, frameCtx) {
    ensureLimits(stmt.line);
    switch (stmt.type) {
      case 'EmptyStatement':
        return;
      case 'Block': {
        const blockEnv = language === 'python' ? env : createEnv(env);
        for (const inner of stmt.statements) {
          execStatement(inner, blockEnv, frameCtx);
        }
        return;
      }
      case 'VarDecl': {
        for (const d of stmt.decls) {
          env.vars[d.name] = d.init ? evalExpression(d.init, env, frameCtx) : undefined;
        }
        return;
      }
      case 'ExpressionStatement': {
        evalExpression(stmt.expression, env, frameCtx);
        return;
      }
      case 'IfStatement': {
        const cond = evalExpression(stmt.test, env, frameCtx);
        if (cond) {
          execStatement(stmt.consequent, env, frameCtx);
        } else if (stmt.alternate) {
          execStatement(stmt.alternate, env, frameCtx);
        }
        return;
      }
      case 'WhileStatement': {
        let iter = 0;
        while (evalExpression(stmt.test, env, frameCtx)) {
          iter += 1;
          if (iter > MAX_LOOP_ITERATIONS) {
            throw new RuntimeLimitError(
              `While loop exceeded ${MAX_LOOP_ITERATIONS} iterations.`,
              stmt.line
            );
          }
          execStatement(stmt.body, env, frameCtx);
        }
        return;
      }
      case 'ForStatement': {
        const loopEnv = createEnv(env);
        if (stmt.init) {
          if (stmt.init.type === 'VarDecl') {
            execStatement(stmt.init, loopEnv, frameCtx);
          } else {
            evalExpression(stmt.init, loopEnv, frameCtx);
          }
        }
        let iter = 0;
        while (stmt.test ? evalExpression(stmt.test, loopEnv, frameCtx) : true) {
          iter += 1;
          if (iter > MAX_LOOP_ITERATIONS) {
            throw new RuntimeLimitError(
              `For loop exceeded ${MAX_LOOP_ITERATIONS} iterations.`,
              stmt.line
            );
          }
          execStatement(stmt.body, loopEnv, frameCtx);
          if (stmt.update) {
            evalExpression(stmt.update, loopEnv, frameCtx);
          }
        }
        return;
      }
      case 'PyRangeForStatement': {
        const vals = stmt.rangeArgs.map((a) => evalExpression(a, env, frameCtx));
        let start = 0;
        let stop = 0;
        let step = 1;
        if (vals.length === 1) {
          stop = vals[0];
        } else if (vals.length === 2) {
          [start, stop] = vals;
        } else if (vals.length >= 3) {
          [start, stop, step] = vals;
        }
        if (step === 0) throw new RuntimeLimitError('range() step cannot be 0.', stmt.line);

        let iter = 0;
        for (
          let cur = start;
          step > 0 ? cur < stop : cur > stop;
          cur += step
        ) {
          iter += 1;
          if (iter > MAX_LOOP_ITERATIONS) {
            throw new RuntimeLimitError(
              `For loop exceeded ${MAX_LOOP_ITERATIONS} iterations.`,
              stmt.line
            );
          }
          env.vars[stmt.varName] = cur;
          execStatement(stmt.body, env, frameCtx);
        }
        return;
      }
      case 'ReturnStatement': {
        const val = stmt.argument
          ? evalExpression(stmt.argument, env, frameCtx)
          : undefined;
        throw new ReturnSignal(val, stmt.line);
      }
      default:
        return;
    }
  }

  function invokeFunction(fnName, argValues, parentId, depth, branch, callOrdinal = null) {
    const fn = functions[fnName];
    if (depth > MAX_DEPTH) {
      throw new RuntimeLimitError(
        `Maximum call stack depth (${MAX_DEPTH + 1}) exceeded. Check your base case!`,
        fn.line
      );
    }
    if (nodeCounter >= MAX_NODES) {
      throw new RuntimeLimitError(
        `Recursion tree exceeded ${MAX_NODES} calls. Try a smaller input.`,
        fn.line
      );
    }

    const nodeId = parentId === null ? '0' : `${parentId}.${nodeCounter}`;
    nodeCounter += 1;

    const argsText = formatArgs(argValues);
    const callLabel = `${fnName}(${argsText})`;

    const node = {
      id: nodeId,
      fnName,
      n: argValues.length === 1 ? argValues[0] : argsText,
      args: argValues,
      argsLabel: argsText,
      label: callLabel,
      depth,
      parentId,
      branch,
      isBaseCase: false,
      returnValue: undefined,
      childrenIds: [],
      x: 0,
      y: 0,
    };

    nodes[nodeId] = node;
    if (parentId !== null) {
      nodes[parentId].childrenIds.push(nodeId);
      edges.push({ id: `${parentId}->${nodeId}`, from: parentId, to: nodeId, branch });
    }

    const fnEnv = createEnv(null);
    fn.params.forEach((paramName, idx) => {
      fnEnv.vars[paramName] = argValues[idx];
    });

    const frameCtx = { nodeId, depth, callLabel, callCount: 0 };

    currentTreeState[nodeId] = 'active';
    currentStack.push({
      id: nodeId,
      fnName,
      n: node.n,
      label: callLabel,
      branch,
      statusLabel: `Entered ${callLabel}`,
    });

    const pushMsg =
      parentId === null
        ? `Initial call ${callLabel} is pushed onto the call stack.`
        : `${callLabel} (call #${callOrdinal}) is pushed onto the call stack.`;
    snapshot('push', fn.line, pushMsg, nodeId);

    let returnValue;
    let returnLine = fn.body.endLine || fn.line;

    try {
      execStatement(fn.body, fnEnv, frameCtx);
    } catch (err) {
      if (err instanceof ReturnSignal) {
        returnValue = err.value;
        returnLine = err.line;
      } else {
        throw err;
      }
    }

    node.returnValue = returnValue;
    const isBaseCase = frameCtx.callCount === 0;
    node.isBaseCase = isBaseCase;

    if (isBaseCase) {
      currentTreeState[nodeId] = 'base_case';
      const retSuffix = returnValue !== undefined ? ` returning ${returnValue}` : '';
      updateTopFrameLabel(`Base case${retSuffix} — returning`);
      snapshot(
        'base_case',
        returnLine,
        `${callLabel} reached a base case (no recursive calls)${
          returnValue !== undefined ? ` and returned ${returnValue}` : ' and returned'
        }.`,
        nodeId
      );

      currentStack.pop();
      const isRootDone = currentStack.length === 0;
      snapshot(
        'pop',
        returnLine,
        `${callLabel} returned from the base case and popped off the stack.${
          isRootDone ? ' Execution complete!' : ''
        }`,
        null
      );
      return returnValue;
    }

    currentStack.pop();
    currentTreeState[nodeId] = 'completed';
    const isRootDone = currentStack.length === 0;
    const retDesc = returnValue !== undefined ? `returned ${returnValue} and ` : '';
    snapshot(
      'pop',
      returnLine,
      `${callLabel} finished ${frameCtx.callCount} recursive call${
        frameCtx.callCount === 1 ? '' : 's'
      }, ${retDesc}popped off the stack.${isRootDone ? ' Execution complete!' : ''}`,
      null
    );

    return returnValue;
  }

  invokeFunction(entryName, initialArgs, null, 0, 'root');

  const allNodeIds = Object.keys(nodes);
  for (const step of steps) {
    for (const id of allNodeIds) {
      if (!step.treeState[id]) {
        step.treeState[id] = 'unvisited';
      }
    }
  }

  const tree = layoutTreeFn(nodes, '0', edges);

  return {
    preset: {
      id: 'custom',
      name: `Custom: ${entryName}(${entryFn.params.join(', ')})`,
      description: `Custom ${language.toUpperCase()} recursive function ${entryName}(${formatArgs(initialArgs)}).`,
      codeLines,
      minN: 1,
      maxN: 6,
    },
    language,
    isCustom: true,
    entryName,
    paramCount: entryFn.params.length,
    n: initialArgs.length === 1 && typeof initialArgs[0] === 'number' ? initialArgs[0] : null,
    initialArgsText: formatArgs(initialArgs),
    tree,
    steps,
  };
}

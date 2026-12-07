import { describe, it } from 'node:test'

import { RuleTester } from 'eslint'
import tsEslint from 'typescript-eslint'

import paddingAfterHangingLine from '../rules/padding-after-hanging-line.js'

RuleTester.describe = describe
RuleTester.it = it

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 'latest',
    parser: tsEslint.parser,
    sourceType: 'module',
  },
})

const lines = (...l) => l.join('\n')
const error = { messageId: 'missingPadding' }

tester.run('padding-after-hanging-line', paddingAfterHangingLine, {
  invalid: [
    {
      code: lines(
        'function f(node) {',
        '  if (',
        "    node?.type !== 'Literal' ||",
        "    typeof node.value !== 'string'",
        '  )',
        '    return',
        '  const value = node.value',
        '}',
      ),
      errors: [{ ...error, line: 7 }],
      output: lines(
        'function f(node) {',
        '  if (',
        "    node?.type !== 'Literal' ||",
        "    typeof node.value !== 'string'",
        '  )',
        '    return',
        '',
        '  const value = node.value',
        '}',
      ),
    },
    {
      code: lines(
        'function f(s) {',
        "  if (s.startsWith('@/'))",
        '    return s.slice(2)',
        "  if (s.startsWith('./')) return s",
        '}',
      ),
      errors: [{ ...error, line: 4 }],
      output: lines(
        'function f(s) {',
        "  if (s.startsWith('@/'))",
        '    return s.slice(2)',
        '',
        "  if (s.startsWith('./')) return s",
        '}',
      ),
    },
    {
      code: lines(
        'const path = list',
        '  .slice(1)',
        "  .join('/')",
        "const slash = path.indexOf('/')",
      ),
      errors: [{ ...error, line: 4 }],
      output: lines(
        'const path = list',
        '  .slice(1)',
        "  .join('/')",
        '',
        "const slash = path.indexOf('/')",
      ),
    },
    {
      // A trailing comment stays on the hanging line; a leading comment of the next statement is separated too
      code: lines('const total =', '  a + b // sum', '// next', 'use(total)'),
      errors: [{ ...error, line: 3 }],
      output: lines(
        'const total =',
        '  a + b // sum',
        '',
        '// next',
        'use(total)',
      ),
    },
    {
      code: lines(
        'switch (x) {',
        '  case 1:',
        '    y = a ? b',
        '      : c',
        '    break',
        '}',
      ),
      errors: [{ ...error, line: 5 }],
      output: lines(
        'switch (x) {',
        '  case 1:',
        '    y = a ? b',
        '      : c',
        '',
        '    break',
        '}',
      ),
    },
    {
      code: 'const a = b\r\n  .c()\r\nuse(a)',
      errors: [{ ...error, line: 3 }],
      output: 'const a = b\r\n  .c()\r\n\r\nuse(a)',
    },
    {
      code: lines(
        'namespace N {',
        '  export const a = b',
        '    .c()',
        '  export const d = 1',
        '}',
      ),
      errors: [{ ...error, line: 4 }],
      output: lines(
        'namespace N {',
        '  export const a = b',
        '    .c()',
        '',
        '  export const d = 1',
        '}',
      ),
    },
  ],
  valid: [
    // One-liners
    lines('if (!a) return', 'if (!b) return', 'use(a, b)'),
    // Closed at its own indentation
    lines('report({', '  node,', '})', 'next()'),
    lines('if (a) {', '  b()', '}', 'next()'),
    lines('const a = [', '  1,', ']', 'next()'),
    // Already padded
    lines('const a = b', '  .c()', '', 'next()'),
    // Last statement in a block
    lines('function f() {', '  return a', '    .b()', '}'),
    // Multiline template literal: its content is not indentation
    lines('const s = `', '    indented text', '`', 'next()'),
    lines('const s = `first', '    indented text`', 'next()'),
    // The hanging part of an `if` without braces belongs to the same statement
    lines('if (a)', '  b()', 'else', '  c()', ''),
  ],
})

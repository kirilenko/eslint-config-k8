/**
 * A statement whose last line is a hanging continuation (indented deeper than the statement start)
 * must be followed by a blank line, so the next statement doesn't read as part of it:
 *
 *   const id = list          if (!ok)
 *     .map(toId)               return
 *     .join('/')
 *                            const next = 1
 *   const next = 1
 *
 * Statements closed at their own indentation (`foo({ … })`, `if (…) { … }`) and one-liners are left alone.
 */

/**
 * @typedef {import('eslint').AST.Token} Token
 * @typedef {import('eslint').SourceCode} SourceCode
 * @typedef {import('estree').Node} Node
 */

/**
 * Indentation width of a line (leading spaces and tabs).
 * @param {string} line
 * @returns {number}
 */
const indentOf = (line) => line.length - line.trimStart().length

/**
 * First token that starts on the same line as `token` starts.
 * Uses tokens rather than line text, so the content of multiline template literals is not mistaken for indentation.
 * @param {SourceCode} sourceCode
 * @param {Token} token
 * @returns {Token}
 */
const firstTokenOnLine = (sourceCode, token) => {
  let first = token
  for (
    let before = sourceCode.getTokenBefore(first);
    before && before.loc.start.line === token.loc.start.line;
    before = sourceCode.getTokenBefore(first)
  ) {
    first = before
  }

  return first
}

/** @type {import('eslint').Rule.RuleModule} */
const paddingAfterHangingLine = {
  create({ report, sourceCode }) {
    /** @param {Node[]} statements */
    const checkStatements = (statements) => {
      for (let i = 0; i < statements.length - 1; i++) {
        const statementFirstToken = sourceCode.getFirstToken(statements[i])
        const statementLastToken = sourceCode.getLastToken(statements[i])
        if (!statementFirstToken || !statementLastToken) continue

        const startLine = statementFirstToken.loc.start.line
        const endLine = statementLastToken.loc.end.line
        if (statementLastToken.loc.start.line === startLine) continue

        const lastLineToken = firstTokenOnLine(sourceCode, statementLastToken)
        const startIndent = indentOf(sourceCode.lines[startLine - 1])
        if (lastLineToken.loc.start.column <= startIndent) continue

        const nextToken = sourceCode.getTokenAfter(statementLastToken, {
          filter: (token) => (token.loc?.start.line ?? 0) > endLine,
          includeComments: true,
        })
        const nextLoc = nextToken?.loc
        if (nextLoc?.start.line !== endLine + 1) continue

        const nextLineStart = sourceCode.getIndexFromLoc({
          column: 0,
          line: endLine + 1,
        })
        const lineBreak =
          sourceCode.text.slice(nextLineStart - 2, nextLineStart) === '\r\n'
            ? '\r\n'
            : '\n'

        report({
          fix: (fixer) =>
            fixer.insertTextBeforeRange(
              [nextLineStart, nextLineStart],
              lineBreak,
            ),
          loc: nextLoc,
          messageId: 'missingPadding',
        })
      }
    }

    return {
      BlockStatement: (node) => checkStatements(node.body),
      Program: (node) => checkStatements(node.body),
      StaticBlock: (node) => checkStatements(node.body),
      SwitchCase: (node) => checkStatements(node.consequent),
      /** @param {any} node TSModuleBlock is not part of estree types */
      TSModuleBlock: (node) => checkStatements(node.body),
    }
  },
  meta: {
    docs: {
      description:
        'Require a blank line after a statement that ends with a hanging line',
    },
    fixable: 'whitespace',
    messages: {
      missingPadding:
        'Add a blank line: the previous statement ends with a hanging line.',
    },
    schema: [],
    type: 'layout',
  },
}

export default paddingAfterHangingLine

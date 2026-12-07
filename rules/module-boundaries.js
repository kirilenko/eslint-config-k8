import path from 'node:path'

/**
 * Modules live in `src/modules/<name>/` and expose their public API via `index`.
 * Any import that resolves into another module must target the module root
 * (`@/modules/<name>` or a relative path to it), without a trailing `/` or `/index`.
 * Inside its own module, code imports relatively; `@/modules/<own>` is a self-import through the public API.
 */

/**
 * @typedef {{ name: string, rest: string }} ModuleLocation
 * @typedef {import('estree').ImportDeclaration
 *   | import('estree').ExportNamedDeclaration
 *   | import('estree').ExportAllDeclaration
 *   | import('estree').ImportExpression} ModuleReference
 */

/**
 * Root `src` directory of the file (the last `/src/` segment, so it works inside monorepo packages too).
 * @param {string} currentFile
 * @returns {string | null}
 */
const findSrcRoot = (currentFile) => {
  const marker = `${path.sep}src${path.sep}`
  const at = currentFile.lastIndexOf(marker)
  return at === -1 ? null : currentFile.slice(0, at + marker.length - 1)
}

/**
 * Splits an absolute path inside `<src>/modules/` into module name and the rest (`''`, `/index.ts`, `/ops/merge`).
 * @param {string} currentSrcRoot
 * @param {string} currentFileOrImportedPath
 * @returns {ModuleLocation | null}
 */
const getModuleLocation = (currentSrcRoot, currentFileOrImportedPath) => {
  const modulesDir = path.join(currentSrcRoot, 'modules') + path.sep
  if (!currentFileOrImportedPath.startsWith(modulesDir)) return null
  const pathInModules = currentFileOrImportedPath
    .slice(modulesDir.length)
    .split(path.sep)
    .join('/')
  const slash = pathInModules.indexOf('/')
  return slash === -1
    ? { name: pathInModules, rest: '' }
    : { name: pathInModules.slice(0, slash), rest: pathInModules.slice(slash) }
}

/**
 * Resolves an `@/` or relative import to an absolute path; other specifiers (packages, other aliases) give `null`.
 * @param {string} currentSrcRoot
 * @param {string} currentFile
 * @param {string} importSpecifier
 * @returns {string | null}
 */
const resolveImportPath = (currentSrcRoot, currentFile, importSpecifier) => {
  if (importSpecifier.startsWith('@/'))
    return path.join(currentSrcRoot, importSpecifier.slice(2))
  if (
    importSpecifier === '.' ||
    importSpecifier === '..' ||
    importSpecifier.startsWith('./') ||
    importSpecifier.startsWith('../')
  ) {
    return path.resolve(path.dirname(currentFile), importSpecifier)
  }
  return null
}

/** `rest` values that still point at the module's public `index`. */
const INDEX_REST = /^\/(index(\.(ts|tsx|js|jsx))?)?$/

/** Trailing `/` or `/index(.ext)` of a specifier, removed by the autofix. */
const INDEX_SUFFIX = /\/(index(\.(ts|tsx|js|jsx))?)?$/

/** @type {import('eslint').Rule.RuleModule} */
const moduleBoundaries = {
  create({ filename: currentFile, report }) {
    const currentSrcRoot = findSrcRoot(currentFile)
    if (!currentSrcRoot) return {}

    const currentModule = getModuleLocation(currentSrcRoot, currentFile)

    /** @param {ModuleReference} node */
    const checkImport = (node) => {
      const specifierNode = node.source
      if (
        specifierNode?.type !== 'Literal' ||
        typeof specifierNode.value !== 'string'
      )
        return
      const importSpecifier = specifierNode.value
      const importedPath = resolveImportPath(
        currentSrcRoot,
        currentFile,
        importSpecifier,
      )
      if (!importedPath) return
      const importedModule = getModuleLocation(currentSrcRoot, importedPath)
      if (!importedModule?.name) return

      if (currentModule && importedModule.name === currentModule.name) {
        if (importSpecifier.startsWith('@/')) {
          report({
            data: { name: currentModule.name },
            messageId: 'selfAlias',
            node: specifierNode,
          })
        }
        return
      }

      if (importedModule.rest === '' && !importSpecifier.endsWith('/')) return

      if (importedModule.rest === '' || INDEX_REST.test(importedModule.rest)) {
        const rootSpecifier = importSpecifier.replace(INDEX_SUFFIX, '')
        const quote = specifierNode.raw?.[0] ?? "'"
        report({
          data: { root: rootSpecifier, source: importSpecifier },
          fix: (fixer) =>
            fixer.replaceText(specifierNode, `${quote}${rootSpecifier}${quote}`),
          messageId: 'indexImport',
          node: specifierNode,
        })
        return
      }

      report({
        data: { name: importedModule.name, source: importSpecifier },
        messageId: 'deepImport',
        node: specifierNode,
      })
    }

    return {
      ExportAllDeclaration: checkImport,
      ExportNamedDeclaration: checkImport,
      ImportDeclaration: checkImport,
      ImportExpression: checkImport,
    }
  },
  meta: {
    docs: {
      description: 'Import other modules only through their public index',
    },
    fixable: 'code',
    messages: {
      deepImport:
        "'{{source}}' reaches inside module '{{name}}'. Import its public API instead: '@/modules/{{name}}'.",
      indexImport:
        "'{{source}}' points at the module's index. Import the module root instead: '{{root}}'.",
      selfAlias:
        "Module '{{name}}' imports itself through '@/modules/{{name}}'. Use a relative import inside the module.",
    },
    schema: [],
    type: 'problem',
  },
}

export default moduleBoundaries

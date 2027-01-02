/**
 * RTLCSS https://github.com/MohammadYounes/rtlcss
 * Framework for transforming Cascading Style Sheets (CSS) from Left-To-Right (LTR) to Right-To-Left (RTL).
 * Copyright 2017 Mohammad Younes.
 * Licensed under MIT <https://opensource.org/licenses/mit-license.php>
 */

'use strict'

const postcss = require('postcss')
const directives = require('./state.js')
const config = require('./config.js')
const util = require('./util.js')

const REGEX_WHITESPACE = /\s/
const REGEX_IDENT_CHAR = /[\p{L}\p{N}_\\-]/u

// The at-rule param helpers below are hand-written scanners instead of regular expressions:
// quoted strings with escapes nested in lazy groups backtrack polynomially on adversarial input.
// Every scan advances forward only, and positions from which a scan already failed are
// remembered (see createScanner), so processing a param is O(n).

function isWhitespace (value, index) {
  return index < value.length && REGEX_WHITESPACE.test(value[index])
}

function skipWhitespace (value, index) {
  while (isWhitespace(value, index)) index++
  return index
}

// index of the character after a backslash escape starting at `index`, or -1 when nothing is escaped
function skipEscape (value, index) {
  if (index + 1 >= value.length) return -1
  const code = value.charCodeAt(index + 1)
  const isPair = code >= 0xD800 && code <= 0xDBFF && index + 2 < value.length &&
    (value.charCodeAt(index + 2) & 0xFC00) === 0xDC00
  return index + (isPair ? 3 : 2)
}

function precededByIdentifier (value, index) {
  if (index === 0) return false
  let start = index - 1
  if (start > 0 && (value.charCodeAt(start) & 0xFC00) === 0xDC00 && (value.charCodeAt(start - 1) & 0xFC00) === 0xD800) start--
  return REGEX_IDENT_CHAR.test(value.slice(start, index))
}

// Scans `value` for the first unescaped `terminator` starting at `from` and returns its index, or -1.
// Failed scans mark every position they went through, a later scan reaching one of them fails at once.
function createScanner (value) {
  const failed = {}
  return function scan (terminator, from) {
    const marks = failed[terminator] || (failed[terminator] = new Uint8Array(value.length + 1))
    const visited = []
    let index = from
    while (index < value.length && !marks[index]) {
      visited.push(index)
      const char = value[index]
      if (char === terminator) return index
      if (char === '\\') {
        index = skipEscape(value, index)
        if (index === -1) break
      } else {
        index++
      }
    }
    for (const position of visited) marks[position] = 1
    return -1
  }
}

const isQuote = (char) => char === '"' || char === "'"

// at-rule params: quoted strings are skipped, url() arguments are processed
function replaceAtRuleUrls (params, replacer) {
  const scan = createScanner(params)
  let result = ''
  let copied = 0
  let index = 0
  while (index < params.length) {
    const char = params[index]
    if (isQuote(char)) {
      const end = scan(char, index + 1)
      index = end === -1 ? index + 1 : end + 1
    } else if ((char === 'u' || char === 'U') && /^url\($/i.test(params.slice(index, index + 4)) && !precededByIdentifier(params, index)) {
      const start = index + 4
      const first = skipWhitespace(params, start)
      let close = -1
      if (isQuote(params[first])) {
        // quoted argument, only when the closing parenthesis follows it
        const end = scan(params[first], first + 1)
        if (end !== -1) {
          const after = skipWhitespace(params, end + 1)
          if (params[after] === ')') close = after
        }
      }
      // otherwise the argument is everything up to the first unescaped parenthesis
      if (close === -1) close = scan(')', start)
      if (close === -1) {
        index++
      } else {
        result += params.slice(copied, start) + replacer(params.slice(start, close))
        copied = close
        index = close + 1
      }
    } else {
      index++
    }
  }
  return result + params.slice(copied)
}

// quoted URL leading @import or @namespace params, e.g. @import "ltr.css" or @namespace svg "ltr"
function replaceAtRuleLeadingUrl (params, replacer) {
  let index = skipWhitespace(params, 0)
  if (!isQuote(params[index])) {
    // optional prefix, a single token followed by whitespace, e.g. the prefix of @namespace
    const tokenStart = index
    while (index < params.length && !isWhitespace(params, index) && !/["'()]/.test(params[index])) index++
    if (index === tokenStart || !isWhitespace(params, index)) return params
    index = skipWhitespace(params, index)
    if (!isQuote(params[index])) return params
  }
  const end = createScanner(params)(params[index], index + 1)
  if (end === -1) return params
  return params.slice(0, index) + replacer(params.slice(index, end + 1)) + params.slice(end + 1)
}

// Everything here belongs to a single run, so nothing carries over from one file to the next.
const prepare = (processed, options, plugins, hooks) => {
  const state = { ...directives, stack: [] }
  const configuration = config.configure(options, plugins, hooks)
  const context = {
    // provides access to postcss
    postcss,
    // provides access to the current configuration
    config: configuration,
    // provides access to utilities object
    util: util.configure(configuration),
    // configs to go back to when an options or config directive ends
    stack: [],
    // processed symbol
    symbol: processed
  }
  let flipped = 0
  const toBeRenamed = []

  function shouldProcess (node, result) {
    if (node[processed]) return false

    let prevent = false
    state.walk((current) => {
      // check if current directive is expecting this node
      if (!current.metadata.blacklist && current.directive.expect[node.type]) {
        // perform action and prevent further processing if result equals true
        if (current.directive.begin(node, current.metadata, context)) {
          prevent = true
        }

        // if should end? end it.
        if (current.metadata.end && current.directive.end(node, current.metadata, context)) {
          state.pop(current)
        }
      }
    })

    node[processed] = true
    return !prevent
  }

  return {
    Once (root) {
      context.config.hooks.pre(root, postcss)
      shouldProcess(root)
    },
    Rule (node) {
      if (shouldProcess(node)) {
        // new rule, reset flipped decl count to zero
        flipped = 0
      }
    },
    AtRule (node) {
      if (!shouldProcess(node)) return

      // the pages of a book change sides, and so do their margin boxes, such as @top-left
      const page = /^page\b/i // the name of @page:left is page:left
      if (page.test(node.name)) {
        node.name = context.util.swapPageSides(node.name)
        node.params = context.util.swapPageSides(node.params)
      } else if (page.test(node.parent.name)) {
        node.name = context.util.swapLeftRight(node.name)
      } else if (/* other @rules require url flipping only */ context.config.processUrls === true || context.config.processUrls.atrule === true) {
        if (/^(import|namespace)$/i.test(node.name)) {
          node.params = replaceAtRuleLeadingUrl(node.params, (url) => context.util.applyStringMap(url, true))
        }
        node.params = replaceAtRuleUrls(node.params, (arg) => context.util.applyStringMap(arg, true))
      }
    },
    Comment (node, { result }) {
      if (!shouldProcess(node)) return

      state.parse(node, result, (current) => {
        let push = true
        if (current.directive === null) {
          current.preserve = !context.config.clean
          context.util.each(context.config.plugins, (plugin) => {
            const blacklist = context.config.blacklist[plugin.name]
            if (blacklist && blacklist[current.metadata.name] === true) {
              current.metadata.blacklist = true
              if (current.metadata.end) {
                push = false
              }

              if (current.metadata.begin) {
                result.warn(`directive "${plugin.name}.${current.metadata.name}" is blacklisted.`, { node: current.source })
              }

              // break each
              return false
            }

            current.directive = plugin.directives.control[current.metadata.name]
            if (current.directive) {
              // break each
              return false
            }
          })
        }

        if (current.directive) {
          if (!current.metadata.begin && current.metadata.end) {
            if (current.directive.end(node, current.metadata, context)) {
              state.pop(current)
            }

            push = false
          } else if (
            current.directive.expect.self && current.directive.begin(node, current.metadata, context) &&
              current.metadata.end && current.directive.end(node, current.metadata, context)
          ) {
            push = false
          }
        } else if (!current.metadata.blacklist) {
          push = false
          result.warn(`unsupported directive "${current.metadata.name}".`, { node: current.source })
        }

        return push
      })
    },
    Declaration (node, { result }) {
      if (!shouldProcess(node)) return

      // if broken by a matching value directive .. break
      if (!context.util.each(context.config.plugins, (plugin) => {
        return context.util.each(plugin.directives.value, (directive) => {
          const hasRawValue = node.raws.value && node.raws.value.raw
          const expr = context.util.regexDirective(directive.name)
          if (expr.test(`${node.raws.between}${hasRawValue ? node.raws.value.raw : node.value}${node.important && node.raws.important ? node.raws.important : ''}`)) {
            expr.lastIndex = 0
            if (directive.action(node, expr, context)) {
              if (context.config.clean) {
                node.raws.between = context.util.trimDirective(node.raws.between)
                if (node.important && node.raws.important) {
                  node.raws.important = context.util.trimDirective(node.raws.important)
                }

                node.value = hasRawValue
                  ? (node.raws.value.raw = context.util.trimDirective(node.raws.value.raw))
                  : context.util.trimDirective(node.value)
              }

              flipped++
              // break
              return false
            }
          }
        })
      })) return

      const alias = context.config.aliases[node.prop]
      const raw = node.raws.value && node.raws.value.raw ? node.raws.value.raw : node.value
      const state = context.util.saveComments(raw)
      if (context.config.processEnv) {
        state.value = context.util.swapSafeArea(state.value)
      }

      // loop over all plugins/property processors
      let prop = node.prop
      context.util.each(context.config.plugins, (plugin) => {
        return context.util.each(plugin.processors, (processor) => {
          if ((alias || node.prop).match(processor.expr)) {
            ({ prop, value: state.value } = processor.action(prop, state.value, context))

            // match found, break
            return false
          }
        })
      })

      const value = context.util.restoreComments(state)
      if ((!alias && prop !== node.prop) || value !== raw) {
        flipped++
        node.prop = prop
        node.value = value
      }

      // if last decl, apply auto rename
      // decl. may be found inside @rules
      if (!(context.config.autoRename && !flipped && node.parent.type === 'rule' && context.util.isLastOfType(node))) {
        return
      }

      const renamed = context.util.applyStringMap(node.parent.selector)
      if (context.config.autoRenameStrict === true) {
        toBeRenamed.push({ rule: node.parent, renamed })
      } else {
        node.parent.selector = renamed
      }
    },
    OnceExit (root, { result }) {
      state.walk((item) => {
        result.warn(`unclosed directive "${item.metadata.name}".`, { node: item.source })
      })

      const selectors = new Set(toBeRenamed.map(({ rule }) => rule.selector))
      for (const { rule, renamed } of toBeRenamed) {
        if (selectors.has(renamed)) {
          rule.selector = renamed
        } else {
          result.warn('renaming skipped due to lack of a matching pair.', { node: rule })
        }
      }

      context.config.hooks.post(root, postcss)
    }
  }
}

module.exports = (options, plugins, hooks) => {
  const processed = Symbol('processed')
  return {
    postcssPlugin: 'rtlcss',
    prepare: () => prepare(processed, options, plugins, hooks)
  }
}

module.exports.postcss = true

/**
 * Creates a new RTLCSS instance, process the input and return its result.
 * @param {String}  css  A string containing input CSS.
 * @param {Object}  options  An object containing RTLCSS settings.
 * @param {Object|Array}  plugins An array containing a list of RTLCSS plugins or a single RTLCSS plugin.
 * @param {Object}  hooks An object containing pre/post hooks.
 * @returns {String} A string contining the RTLed css.
 */
module.exports.process = function (css, options, plugins, hooks) {
  return postcss([this(options, plugins, hooks)]).process(css).css
}

/**
 * Creates a new instance of RTLCSS using the passed configuration object
 * @param {Object}  config  An object containing RTLCSS options, plugins and hooks.
 * @returns {Object}  A new RTLCSS instance.
 */
module.exports.configure = function (config = {}) {
  return postcss([this(config.options, config.plugins, config.hooks)])
}

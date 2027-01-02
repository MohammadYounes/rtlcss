'use strict'

const config = require('./config.js')

module.exports = {
  name: 'rtlcss',
  priority: 100,
  directives: {
    control: {
      ignore: {
        expect: { atrule: true, comment: true, decl: true, rule: true },
        endNode: null,
        begin (node, metadata, context) {
          // find the ending node in case of self-closing directive
          if (this.endNode === null && metadata.begin && metadata.end) {
            let n = node
            while (n && n.nodes && n.nodes.length) {
              n = n.nodes[n.nodes.length - 1]
            }

            this.endNode = n
          }

          return node.type !== 'comment' || !/^\s*!?\s*rtl:end:ignore/.test(node.text)
        },
        end (node, metadata, context) {
          // end if:
          //  1. block directive and the node is comment
          //  2. self-closing directive and node is endNode
          if ((metadata.begin !== metadata.end && node.type === 'comment') || (metadata.begin && metadata.end && node === this.endNode)) {
            // clear ending node
            this.endNode = null
            return true
          }

          return false
        }
      },
      rename: {
        expect: { rule: true },
        begin (node, metadata, context) {
          node.selector = context.util.applyStringMap(node.selector, false)
          return false
        },
        end (node, context) {
          return true
        }
      },
      raw: {
        expect: { self: true },
        begin (node, metadata, context) {
          const nodes = context.postcss.parse(metadata.param, { from: node.source.input.from })
          nodes.walk((node) => {
            node[context.symbol] = true
          })
          node.parent.insertBefore(node, nodes)
          return true
        },
        end (node, context) {
          return true
        }
      },
      remove: {
        expect: { atrule: true, rule: true, decl: true },
        begin (node, metadata, context) {
          let prevent = false
          switch (node.type) {
            case 'atrule':
            case 'rule':
            case 'decl':
              prevent = true
              node.remove()
          }

          return prevent
        },
        end (node, metadata, context) {
          return true
        }
      },
      options: {
        expect: { self: true },
        begin (node, metadata, context) {
          context.stack.push(context.util.extend({}, context.config))
          let options
          try {
            options = JSON.parse(metadata.param)
          } catch (e) {
            throw node.error('Invalid options object', { details: e })
          }

          // the blacklist can't be changed from a comment
          options = { ...options, blacklist: context.config.blacklist }
          context.config = config.configure(options, context.config.plugins, context.config.hooks)
          context.util = context.util.configure(context.config)
          return true
        },
        end (node, metadata, context) {
          const config = context.stack.pop()
          if (config && !metadata.begin) {
            context.config = config
            context.util = context.util.configure(context.config)
          }

          return true
        }
      },
      config: {
        expect: { self: true },
        begin (node, metadata, context) {
          context.stack.push(context.util.extend({}, context.config))
          let configuration
          try {
            configuration = eval(`(${metadata.param})`) // eslint-disable-line no-eval
          } catch (e) {
            throw node.error('Invalid config object', { details: e })
          }

          // the blacklist can't be changed from a comment
          const options = { ...configuration.options, blacklist: context.config.blacklist }
          context.config = config.configure(options, configuration.plugins, context.config.hooks)
          context.util = context.util.configure(context.config)
          return true
        },
        end (node, metadata, context) {
          const config = context.stack.pop()
          if (config && !metadata.begin) {
            context.config = config
            context.util = context.util.configure(context.config)
          }

          return true
        }
      }
    },
    value: [
      {
        name: 'ignore',
        action (decl, expr, context) {
          return true
        }
      },
      {
        name: 'prepend',
        action (decl, expr, context) {
          let prefix = ''
          const hasRawValue = decl.raws.value && decl.raws.value.raw
          const raw = `${decl.raws.between.substr(1).trim()}${hasRawValue ? decl.raws.value.raw : decl.value}${decl.raws.important ? decl.raws.important.substr(9).trim() : ''}`
          raw.replace(expr, (m, v) => {
            prefix += v
          })
          decl.value = hasRawValue
            ? (decl.raws.value.raw = prefix + decl.raws.value.raw)
            : prefix + decl.value
          return true
        }
      },
      {
        name: 'append',
        action (decl, expr, context) {
          let suffix = ''
          const hasRawValue = decl.raws.value && decl.raws.value.raw
          const raw = `${decl.raws.between.substr(1).trim()}${hasRawValue ? decl.raws.value.raw : decl.value}${decl.raws.important ? decl.raws.important.substr(9).trim() : ''}`
          raw.replace(expr, (m, v) => {
            suffix = v + suffix
          })
          decl.value = hasRawValue ? (decl.raws.value.raw += suffix) : decl.value + suffix
          return true
        }
      },
      {
        name: 'insert',
        action (decl, expr, context) {
          const hasRawValue = decl.raws.value && decl.raws.value.raw
          const raw = `${decl.raws.between.substr(1).trim()}${hasRawValue ? decl.raws.value.raw : decl.value}${decl.raws.important ? decl.raws.important.substr(9).trim() : ''}`
          const result = raw.replace(expr, (match, value) => value + match)
          decl.value = hasRawValue ? (decl.raws.value.raw = result) : result
          return true
        }
      },
      {
        name: '',
        action (decl, expr, context) {
          const hasRawValue = decl.raws.value && decl.raws.value.raw
          const raw = `${decl.raws.between.substr(1).trim()}${hasRawValue ? decl.raws.value.raw : ''}${decl.raws.important ? decl.raws.important.substr(9).trim() : ''}`
          raw.replace(expr, (match, value) => {
            decl.value = hasRawValue
              ? (decl.raws.value.raw = value + match)
              : value
          })
          return true
        }
      }
    ]
  },
  processors: [
    {
      name: 'variable',
      expr: /^--/im,
      action (prop, value) {
        return { prop, value }
      }
    },
    {
      name: 'direction',
      expr: /direction/im,
      action (prop, value, context) {
        return { prop, value: context.util.swapLtrRtl(value, true) }
      }
    },
    {
      name: 'left',
      expr: /left/im,
      action (prop, value, context) {
        return { prop: prop.replace(this.expr, 'right'), value: context.util.swapAnchorSides(value) }
      }
    },
    {
      name: 'right',
      expr: /right/im,
      action (prop, value, context) {
        return { prop: prop.replace(this.expr, 'left'), value: context.util.swapAnchorSides(value) }
      }
    },
    {
      name: 'logical inset',
      expr: /^inset-inline(-start|-end)?$/i,
      action (prop, value, context) {
        return { prop, value: context.util.swapAnchorSides(value) }
      }
    },
    {
      name: 'position area',
      expr: /^position-(area|try|try-fallbacks)$/i,
      action (prop, value, context) {
        return { prop, value: context.util.swapSides(value) }
      }
    },
    {
      name: 'four-value syntax',
      expr: /^(margin|padding|border-(color|style|width)|(border-image|mask-border|-webkit-mask-box-image)-(width|outset)|inset|scroll-(padding|margin))$/ig,
      cache: null,
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            match: context.util.regex(['component'], 'g')
          }
        }

        const state = context.util.guardFunctions(value)
        const result = state.value.match(this.cache.match)
        if (result && result.length === 4 && (state.store.length > 0 || result[1] !== result[3])) {
          let i = 0
          state.value = state.value.replace(this.cache.match, () => result[(4 - i++) % 4])
        }

        return { prop, value: context.util.swapAnchorSides(context.util.unguardFunctions(state)) }
      }
    },
    {
      name: 'border radius',
      expr: /border-radius/ig,
      cache: null,
      flip (value) {
        const parts = value.match(this.cache.match)
        if (!parts) return value

        let i
        switch (parts.length) {
          case 2:
            i = 1
            if (parts[0] !== parts[1]) {
              value = value.replace(this.cache.match, () => parts[i--])
            }

            break
          case 3:
            // preserve leading whitespace.
            value = value.replace(this.cache.white, (m) => `${m + parts[1]} `)
            break
          case 4:
            i = 0
            if (parts[0] !== parts[1] || parts[2] !== parts[3]) {
              value = value.replace(this.cache.match, () => parts[(5 - i++) % 4])
            }

            break
        }

        return value
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            match: context.util.regex(['component'], 'g'),
            slash: /[^/]+/g,
            white: /(^\s*)/
          }
        }

        const state = context.util.guardFunctions(value)
        state.value = state.value.replace(this.cache.slash, (m) => this.flip(m))
        return { prop, value: context.util.unguardFunctions(state) }
      }
    },
    {
      name: 'shadow',
      expr: /shadow/ig,
      cache: null,
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            replace: /[^,]+/g,
            unit: context.util.regex(['var', 'calc', 'number'], 'ig')
          }
        }

        const colorSafe = context.util.guardHexColors(value)
        const funcSafe = context.util.guardFunctions(colorSafe.value)
        funcSafe.value = funcSafe.value.replace(this.cache.replace, (m) => {
          const state = context.util.saveTokens(m, true, true)
          let i = 0
          state.value = state.value.replace(this.cache.unit, (num) => {
            return ++i === 1 ? context.util.negate(num) : num
          })
          return context.util.restoreTokens(state)
        })
        colorSafe.value = context.util.unguardFunctions(funcSafe)
        return { prop, value: context.util.unguardHexColors(colorSafe) }
      }
    },
    {
      name: 'filter',
      expr: /^(-webkit-)?(backdrop-)?filter$/i,
      cache: null,
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            dropShadow: /shadow$/i, // the name stops at the hyphen in drop-shadow()
            offX: /\boffx\s*=[^,)]+/i,
            unit: context.util.regex(['var', 'calc', 'number'], 'ig')
          }
        }

        const colorSafe = context.util.guardHexColors(value)
        const funcSafe = context.util.guardFunctions(colorSafe.value)
        colorSafe.value = context.util.unguardFunctions(funcSafe, (v, n) => {
          if (!n.match(this.cache.dropShadow)) return v
          // IE filters name their values: DropShadow(OffX=2, OffY=3), Shadow(Strength=4)
          if (v.includes('=')) return v.replace(this.cache.offX, (offX) => context.util.negate(offX))

          // negate the x offset, the first length, like in box-shadow
          const state = context.util.saveTokens(v, true, true)
          let i = 0
          state.value = state.value.replace(this.cache.unit, (num) => {
            return ++i === 1 ? context.util.negate(num) : num
          })
          return context.util.restoreTokens(state)
        })
        return { prop, value: context.util.unguardHexColors(colorSafe) }
      }
    },
    {
      name: 'transform and perspective origin',
      expr: /(?:transform|perspective)-origin(-x)?$/ig,
      cache: null,
      flip (value, context) {
        if (value === '0') {
          value = '100%'
        } else if (value.match(this.cache.percent)) {
          value = context.util.complement(value)
        } else if (value.match(this.cache.length)) {
          value = context.util.flipLength(value)
        }

        return value
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            match: context.util.regex(['func', 'percent', 'length', 'center'], 'ig'),
            percent: context.util.regex(['func', 'percent'], 'i'),
            length: context.util.regex(['length'], 'gi')
          }
        }

        const swapped = context.util.swapLeftRight(value, true)
        if (swapped !== value) {
          value = swapped
        } else {
          const state = context.util.guardFunctions(value)
          const parts = state.value.match(this.cache.match)
          if (parts && parts.length) {
            if (parts[0] !== 'center') {
              parts[0] = this.flip(parts[0], context)
              state.value = state.value.replace(this.cache.match, () => parts.shift())
            }
            value = context.util.unguardFunctions(state)
          }
        }

        return { prop, value }
      }
    },
    {
      name: 'transform',
      expr: /^(?!text-).*?transform$/ig,
      cache: null,
      flip (value, process, context) {
        let i = 0
        return value.replace(this.cache.unit, (num) => process(++i, num))
      },
      flipMatrix (value, context) {
        return this.flip(
          value,
          (i, num) => i === 2 || i === 3 || i === 5 ? context.util.negate(num) : num,
          context
        )
      },
      flipMatrix3D (value, context) {
        return this.flip(
          value,
          (i, num) => i === 2 || i === 3 || i === 4 || i === 5 || i === 9 || i === 13 ? context.util.negate(num) : num,
          context
        )
      },
      flipRotate3D (value, context) {
        return this.flip(
          value,
          (i, num) => i === 1 || i === 4 ? context.util.negate(num) : num,
          context
        )
      },
      flipNegatable (value, context) {
        return this.flip(
          value,
          (i, num) => i === 1 ? context.util.negate(num) : num,
          context
        )
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            negatable: /((translate)(x|3d)?|rotate(z|y)?)$/ig,
            unit: context.util.regex(['func', 'number'], 'g'),
            matrix: /matrix$/i,
            matrix3D: /matrix3d$/i,
            skewXY: /skew(x|y)?$/i,
            rotate3D: /rotate3d$/i
          }
        }

        const state = context.util.guardFunctions(value)
        return {
          prop,
          value: context.util.unguardFunctions(state, (v, n) => {
            if (n.length === 0) return v

            if (n.match(this.cache.matrix3D)) {
              v = this.flipMatrix3D(v, context)
            } else if (n.match(this.cache.matrix)) {
              v = this.flipMatrix(v, context)
            } else if (n.match(this.cache.rotate3D)) {
              v = this.flipRotate3D(v, context)
            } else if (n.match(this.cache.skewXY)) {
              v = context.util.negateAll(v)
            } else if (n.match(this.cache.negatable)) {
              v = this.flipNegatable(v, context)
            }
            return v
          })
        }
      }
    },
    {
      name: 'translate',
      expr: /^translate$/i,
      cache: null,
      flip (value, process, context) {
        let i = 0
        return value.replace(this.cache.unit, (num) => process(++i, num))
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            unit: context.util.regex(['var', 'calc', 'number'], 'ig')
          }
        }
        const funcSafe = context.util.guardFunctions(value)
        const tokenSafe = context.util.saveTokens(funcSafe.value, true, true)
        let i = 0
        tokenSafe.value = tokenSafe.value.replace(this.cache.unit, (num) => {
          return ++i === 1 ? context.util.negate(num) : num
        })
        funcSafe.value = context.util.restoreTokens(tokenSafe)
        return { prop, value: context.util.unguardFunctions(funcSafe) }
      }
    },
    {
      name: 'rotate',
      expr: /^rotate$/i,
      cache: null,
      flip (value, process, context) {
        let i = 0
        return value.replace(this.cache.unit, (num) => process(++i, num))
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            unit: context.util.regex(['func', 'angle', 'number'], 'g'),
            angle: context.util.regex(['angle']),
            xAxis: /x/i
          }
        }
        const state = context.util.guardFunctions(value)
        if (!this.cache.xAxis.test(state.value)) {
          let idx = 4
          state.value = this.flip(state.value, (i, num) => {
            if (i === 1 && this.cache.angle.test(num)) idx = 2 // angle first
            return i === 1 || i === idx ? context.util.negate(num) : num
          })
        }
        return { prop, value: context.util.unguardFunctions(state) }
      }
    },
    {
      name: 'transition',
      expr: /(transition(-property)?|will-change)$/i,
      action (prop, value, context) {
        return { prop, value: context.util.swapLeftRight(value, true) }
      }
    },
    {
      name: 'background',
      expr: /((background|object|mask)(-position(-x)?|-image)?|list-style(-image)?|shape-outside|clip-path|(border-image|mask-border|mask-box-image)(-source)?)$/i,
      cache: null,
      flip (value, context, isPositionX, isPosition) {
        const state = context.util.saveTokens(value, true, isPosition)
        const parts = state.value.match(this.cache.match)

        if (!parts || parts.length === 0) return context.util.restoreTokens(state)

        const keywords = (state.value.match(this.cache.position) || '').length
        if (/* edge offsets */ parts.length >= 3 || /* keywords only */ keywords === 2) {
          state.value = context.util.swapLeftRight(state.value)
        } else if (!parts[0].match(this.cache.var)) {
          if (parts[0] === '0') {
            parts[0] = '100%'
          } else if (parts[0].match(this.cache.percent)) {
            parts[0] = context.util.complement(parts[0])
          } else if (parts[0].match(this.cache.length)) {
            if (isPositionX) {
              parts[0] = context.util.flipLength(parts[0])
            } else if (parts.length === 1) { // X 50% ==> left X top 50%
              parts[0] = `right ${parts[0]} top 50%`
            } else if (parts.length === 2) { // X Y ==> right X top Y
              parts[0] = `right ${parts[0]}`
              parts[1] = `top ${this.cache.offsets[parts[1].toLowerCase()] || parts[1]}`
            }
          } else {
            parts[0] = context.util.swapLeftRight(parts[0])
          }
          state.value = state.value.replace(this.cache.match, () => parts.shift())
        }

        return context.util.restoreTokens(state)
      },
      flipSides (value, sliceFlipped) {
        // slice / width / outset
        return value.split('/').map((part, index) => {
          const sides = part.match(this.cache.side)
          if (!sides || sides.length !== 4 || (index === 0 && !sliceFlipped)) return part

          let i = 0
          return part.replace(this.cache.side, () => sides[(4 - i++) % 4])
        }).join('/')
      },
      flipShape (value, name, context) {
        if (name.match(this.cache.polygon)) { // x y, x y, ...
          if (!context.config.useCalc && value.match(this.cache.lengthX)) return value
          return value.replace(this.cache.point, (point) => point.replace(this.cache.component, (x) => this.flipX(x, context)))
        }
        if (name.match(this.cache.inset)) { // sides round radius
          return value.replace(this.cache.round, (_m, round, part) => round ? `${round}${this.flipRadius(part)}` : this.flipSides(part, true))
        }
        // radius at position
        return value.replace(this.cache.at, (_m, at, position) => `${at}${this.flip(position, context, false, true)}`)
      },
      flipRadius (value) {
        return value.split('/').map((radius) => {
          const parts = radius.match(this.cache.components)
          if (!parts || parts.length === 1) return radius
          // a b c ==> b a b c
          if (parts.length === 3) return radius.replace(this.cache.component, (part) => `${parts[1]} ${part}`)

          let i = 0
          return radius.replace(this.cache.components, () => parts[i++ ^ 1])
        }).join('/')
      },
      flipX (x, context) {
        if (x.match(this.cache.keyword)) return x
        if (x === '0') return '100%'
        return x.match(this.cache.complementable) ? context.util.complement(x) : `calc(100% - ${x})`
      },
      flipAngle (angle, qualified, context) {
        if (!qualified.match(this.cache.vendorPrefixed)) return context.util.negate(angle)
        // vendor gradients start from the right and turn the other way: 45deg ==> 135deg
        if (angle.match(this.cache.complementable)) return `calc(180deg - ${angle})`
        const unit = angle.match(this.cache.unit)[0].toLowerCase()
        return `${Number((this.cache.halfTurn[unit] - Number.parseFloat(angle)).toFixed(12))}${unit}`
      },
      update (context, value, name, qualified) {
        if (name.match(this.cache.shape)) {
          value = this.flipShape(value, name, context)
        } else if (name.match(this.cache.gradient)) {
          if (!qualified.match(this.cache.radial)) {
            value = value.replace(this.cache.angle, (angle) => this.flipAngle(angle, qualified, context))
          }
          // radial-gradient(circle at 66% 40%, ...) ==> radial-gradient(circle at 34% 40%, ...)
          value = value.match(this.cache.at)
            ? value.replace(this.cache.at, (_m, at, position) => `${at}${this.flip(position, context, false, true)}`)
            : context.util.swapLeftRight(value)
        } else if ((context.config.processUrls === true || context.config.processUrls.decl === true) && name.match(this.cache.url) && !value.match(this.cache.dataUrl)) {
          value = context.util.applyStringMap(value, true)
        }
        return value
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            match: context.util.regex(['position', 'percent', 'length', 'calc', 'var'], 'ig'),
            var: context.util.regex(['var'], 'i'),
            percent: context.util.regex(['func', 'percent'], 'i'),
            position: context.util.regex(['position'], 'ig'),
            length: context.util.regex(['length'], 'gi'),
            offsets: { top: '0', center: '50%', bottom: '100%' },
            box: /(border-image|mask-border|mask-box-image)$/i,
            positionless: /(-image|-source|list-style|shape-outside|clip-path)$/i,
            side: context.util.regex(['side'], 'ig'),
            shape: /^(circle|ellipse|inset|polygon)$/i,
            polygon: /polygon/i,
            inset: /inset/i,
            point: /[^(),]+/g,
            lengthX: new RegExp(`(^\\(|,)\\W*([\\d.]+[a-z]|(?!calc)${context.util.regex(['func']).source})`, 'i'), // a point whose x needs calc() to flip
            round: /(\bround\b)?([^()]+?)(?=\bround\b|\))/ig,
            at: /(\bat\b)([^(),]+?)(?=\bin\b|[,)])/i, // up to the color space or the color stops of a gradient
            keyword: /^(nonzero|evenodd|round)$/i,
            component: context.util.regex(['component'], 'i'),
            components: context.util.regex(['component'], 'ig'),
            complementable: context.util.regex(['calc', 'percent'], 'i'),
            gradient: /gradient/i,
            angle: new RegExp(`(?<=^\\(\\W*((in|from)\\b[^,]*)?)([^\\s,]+${context.util.regex(['angleUnit']).source}\\b|(?<!\\bat\\b[^]*)${context.util.regex(['calc']).source})`, 'i'), // not in a position or a color stop
            unit: context.util.regex(['angleUnit'], 'i'),
            halfTurn: { deg: 180, grad: 200, turn: 0.5, rad: Math.PI },
            vendorPrefixed: /^-\w/,
            radial: /radial/i,
            url: context.util.regex(['url'], 'i'),
            dataUrl: context.util.regex(['dataUrl', 'fragmentUrl'], 'i')
          }
        }

        const colorSafe = context.util.guardHexColors(value)
        const funcSafe = context.util.guardFunctions(colorSafe.value)
        const update = this.update.bind(this, context)
        const lprop = prop.toLowerCase()
        if (lprop.match(this.cache.box)) {
          // the slice follows the image: swap it for gradients, and for urls that changed
          const sliceFlipped = funcSafe.value.match(this.cache.gradient) ||
            context.util.unguardFunctions({ ...funcSafe }, update) !== colorSafe.value
          funcSafe.value = this.flipSides(funcSafe.value, sliceFlipped)
        } else if (!lprop.match(this.cache.positionless)) {
          const parts = funcSafe.value.split(',')
          for (let x = 0; x < parts.length; x++) {
            // flip the position only, not the size after the slash
            parts[x] = parts[x].replace(/^[^/]+/, (position) => this.flip(position, context, lprop.endsWith('-x'), lprop.includes('-position')))
          }
          funcSafe.value = parts.join(',')
        }

        colorSafe.value = context.util.unguardFunctions(funcSafe, update)
        return {
          prop,
          value: context.util.unguardHexColors(colorSafe)
        }
      }
    },
    {
      name: 'src',
      expr: /^src$/i,
      cache: null,
      update (context, value, name) {
        return (context.config.processUrls === true || context.config.processUrls.decl === true) && name.match(this.cache.url) && !value.match(this.cache.dataUrl)
          ? context.util.applyStringMap(value, true)
          : value
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            url: context.util.regex(['url'], 'i'),
            dataUrl: context.util.regex(['dataUrl'], 'i')
          }
        }

        const state = context.util.guardFunctions(value)
        return {
          prop,
          value: context.util.unguardFunctions(state, this.update.bind(this, context))
        }
      }
    },
    {
      name: 'keyword',
      expr: /float|clear|text-align|caption-side|(justify|place)-(content|items|self)/i,
      action (prop, value, context) {
        return { prop, value: context.util.swapLeftRight(value, true) }
      }
    },
    {
      name: 'cursor',
      expr: /cursor/i,
      cache: null,
      update (context, value, name) {
        return (context.config.processUrls === true || context.config.processUrls.decl === true) && name.match(this.cache.url) && !value.match(this.cache.dataUrl)
          ? context.util.applyStringMap(value, true)
          : value
      },
      flip (value) {
        return value.replace(this.cache.replace, (s, m) => {
          return s.replace(m, m.replace(this.cache.e, '*')
            .replace(this.cache.w, 'e')
            .replace(this.cache.star, 'w'))
        })
      },
      action (prop, value, context) {
        if (this.cache === null) {
          this.cache = {
            replace: /\b(e|w|ne|nw|se|sw|nesw|nwse)-resize/ig,
            url: context.util.regex(['url'], 'i'),
            dataUrl: context.util.regex(['dataUrl'], 'i'),
            e: /e/i,
            w: /w/i,
            star: /\*/i
          }
        }

        const state = context.util.guardFunctions(value)
        state.value = state.value.split(',')
          .map((part) => this.flip(part))
          .join(',')

        return {
          prop,
          value: context.util.unguardFunctions(state, this.update.bind(this, context))
        }
      }
    }
  ]
}

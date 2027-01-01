'use strict'

module.exports = [
  {
    should: 'Should mirror property value: border-radius (4 values)',
    expected: 'div { border-radius: 40.25px 10.5px 10.75px 40.3px; }',
    input: 'div { border-radius: 10.5px 40.25px 40.3px 10.75px; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-radius (3 values)',
    expected: 'div { border-radius: 40.75px 10.75px 40.75px 40.3px; }',
    input: 'div { border-radius: 10.75px 40.75px 40.3px; }',
    reversable: false
  },
  {
    should: 'Should mirror property value: border-radius (2 values)',
    expected: 'div { border-radius: 40.25px 10.75px; }',
    input: 'div { border-radius: 10.75px 40.25px; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-radius (4 values - double)',
    expected: 'div { border-radius: 40.25px 10.75px .5px 40.75px / .4em 1em 1em 4.5em; }',
    input: 'div { border-radius: 10.75px 40.25px 40.75px .5px / 1em .4em 4.5em 1em; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-radius (3 values - double)',
    expected: 'div { border-radius: .40px 10.5px .40px 40px / 4em 1em 4em 3em; }',
    input: 'div { border-radius: 10.5px .40px 40px / 1em 4em 3em; }',
    reversable: false
  },
  {
    should: 'Should mirror property value: border-radius (2 values- double)',
    expected: 'div { border-radius: 40px 10px / 2.5em .75em; }',
    input: 'div { border-radius: 10px 40px / .75em 2.5em; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-width',
    expected: 'div { border-width: 1px 4px .3em 2.5em; }',
    input: 'div { border-width: 1px 2.5em .3em 4px; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-width (none length)',
    expected: 'div { border-width: thin medium thick none; }',
    input: 'div { border-width: thin none thick medium; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-style (4 values)',
    expected: 'div { border-style: none dashed dotted solid; }',
    input: 'div { border-style: none solid dotted dashed; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: border-color (4 values)',
    expected: 'div { border-color: rgba(255, 255, 255, 1) rgb( 0, 0, 0) #000 hsla(0, 100%, 50%, 1); }',
    input: 'div { border-color: rgba(255, 255, 255, 1) hsla(0, 100%, 50%, 1) #000 rgb( 0, 0, 0); }',
    reversable: true
  },
  {
    should: 'Should not mirror property value: border-color (3 values)',
    expected: 'div { border-color: #000 rgb( 0, 0, 0) hsla(0, 100%, 50%, 1); }',
    input: 'div { border-color: #000 rgb( 0, 0, 0) hsla(0, 100%, 50%, 1); }',
    reversable: false
  },
  {
    should: 'Should not mirror property value: border-color (2 values)',
    expected: 'div { border-color:rgb( 0, 0, 0) hsla(0, 100%, 50%, 1); }',
    input: 'div { border-color:rgb( 0, 0, 0) hsla(0, 100%, 50%, 1); }',
    reversable: false
  },
  {
    should: 'Should mirror property value: margin',
    expected: 'div { margin: .1em auto 3.5rem 2px; }',
    input: 'div { margin: .1em 2px 3.5rem auto; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: padding',
    expected: 'div { padding: 1px 4px .3rem 2.5em; }',
    input: 'div { padding: 1px 2.5em .3rem 4px; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: inset',
    expected: 'div { inset: 0 0 auto auto; }',
    input: 'div { inset: 0 auto auto 0; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: scroll-padding',
    expected: 'div { scroll-padding: 0 80px 0 0; }',
    input: 'div { scroll-padding: 0 0 0 80px; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: scroll-margin',
    expected: 'div { scroll-margin: 0 0 0 16px; }',
    input: 'div { scroll-margin: 0 16px 0 0; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: box-shadow',
    expected: 'div { box-shadow: -60px -16px rgba(0, 128, 128, 0.98), -10.25px 5px 5px #ff0, inset -0.5em 1em 0 white; }',
    input: 'div { box-shadow: 60px -16px rgba(0, 128, 128, 0.98), 10.25px 5px 5px #ff0, inset 0.5em 1em 0 white; }',
    reversable: true
  },
  {
    should: 'Should not mirror property value with var: box-shadow',
    expected: 'div { box-shadow: var(--a) -16px rgba(0, 128, 128, 0.98), var(--b) 5px 5px #ff0, inset var(--c) 1em 0 white; }',
    input: 'div { box-shadow: var(--a) -16px rgba(0, 128, 128, 0.98), var(--b) 5px 5px #ff0, inset var(--c) 1em 0 white; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: text-shadow',
    expected: 'div { text-shadow: -60px -16px rgba(0, 128, 128, 0.98), -10.25px 5px 5px #ff0, inset -0.5em 1em 0 white; }',
    input: 'div { text-shadow: 60px -16px rgba(0, 128, 128, 0.98), 10.25px 5px 5px #ff0, inset 0.5em 1em 0 white; }',
    reversable: true
  },
  {
    should: 'Should not mirror property value with var: text-shadow',
    expected: 'div { text-shadow: var(--a) -16px rgba(0, 128, 128, 0.98), var(--b) 5px 5px #ff0, inset var(--c) 1em 0 white; }',
    input: 'div { text-shadow: var(--a) -16px rgba(0, 128, 128, 0.98), var(--b) 5px 5px #ff0, inset var(--c) 1em 0 white; }',
    reversable: true
  },
  {
    should: 'Should mirror property value (no digit before the dot): box-shadow, text-shadow',
    expected: 'div { box-shadow: inset -0.5em 1em 0 white; text-shadow: inset -0.5em 1em 0 white; }',
    input: 'div { box-shadow: inset .5em 1em 0 white; text-shadow: inset .5em 1em 0 white; }',
    reversable: false
  },
  {
    should: 'Should mirror property value: filter drop-shadow',
    expected: 'div { filter: drop-shadow(-2px 4px 6px black); }',
    input: 'div { filter: drop-shadow(2px 4px 6px black); }',
    reversable: true
  },
  {
    should: 'Should mirror property value: filter drop-shadow with the color first',
    expected: 'div { filter: drop-shadow(rgb(0 128 128 / 50%) -2px 4px) drop-shadow(#ff0 -10.25px 5px); }',
    input: 'div { filter: drop-shadow(rgb(0 128 128 / 50%) 2px 4px) drop-shadow(#ff0 10.25px 5px); }',
    reversable: true
  },
  {
    should: 'Should mirror only the drop-shadow in a filter list',
    expected: 'div { filter: blur(2px) drop-shadow(-3px 0 1px rgba(0, 0, 0, .5)) hue-rotate(90deg); }',
    input: 'div { filter: blur(2px) drop-shadow(3px 0 1px rgba(0, 0, 0, .5)) hue-rotate(90deg); }',
    reversable: true
  },
  {
    should: 'Should mirror property value: -webkit-filter and backdrop-filter drop-shadow',
    expected: 'div { -webkit-filter: drop-shadow(-2px 4px red); backdrop-filter: drop-shadow(-2px 4px red); }',
    input: 'div { -webkit-filter: drop-shadow(2px 4px red); backdrop-filter: drop-shadow(2px 4px red); }',
    reversable: true
  },
  {
    should: 'Should not mirror property value with var: filter drop-shadow',
    expected: 'div { filter: drop-shadow(var(--a) 4px red); }',
    input: 'div { filter: drop-shadow(var(--a) 4px red); }',
    reversable: true
  },
  {
    should: 'Should mirror the x offset of a drop-shadow with case-insensitive calc',
    expected: 'div { filter: drop-shadow(CALC(-1*(2px + 3px)) 4px red) drop-shadow(CaLc(-1*(VAR(--X) + 2px)) 4px red); }',
    input: 'div { filter: drop-shadow(CALC(2px + 3px) 4px red) drop-shadow(CaLc(VAR(--X) + 2px) 4px red); }',
    reversable: false
  },
  {
    should: 'Should preserve case-insensitive drop-shadow value functions as the x offset',
    expected: 'div { filter: drop-shadow(VAR(--X) 4px red) drop-shadow(MIN(2px, 3px) 4px red); }',
    input: 'div { filter: drop-shadow(VAR(--X) 4px red) drop-shadow(MIN(2px, 3px) 4px red); }',
    reversable: true
  },
  {
    should: 'Should mirror case-insensitive drop-shadow calc in a filter list',
    expected: 'div { -webkit-filter: blur(2px) DROP-SHADOW(CALC(-1*(2px + 3px)) 4px red) hue-rotate(90deg); backdrop-filter: drop-shadow(VAR(--X) 4px red); }',
    input: 'div { -webkit-filter: blur(2px) DROP-SHADOW(CALC(2px + 3px) 4px red) hue-rotate(90deg); backdrop-filter: drop-shadow(VAR(--X) 4px red); }',
    reversable: false
  },
  ...[
    'border-image-width',
    'border-image-outset',
    'mask-border-width',
    'mask-border-outset',
    '-webkit-mask-box-image-width',
    '-webkit-mask-box-image-outset'
  ].map((prop) => ({
    should: `Should mirror property value: ${prop}`,
    expected: `div { ${prop}: 1px 4 3px 2; }`,
    input: `div { ${prop}: 1px 2 3px 4; }`,
    reversable: true
  })),
  ...['border-image-slice', 'mask-border-slice'].map((prop) => ({
    should: `Should not mirror property value: ${prop}`,
    expected: `div { ${prop}: 1 2 3 4; }`,
    input: `div { ${prop}: 1 2 3 4; }`,
    reversable: false
  }))
]

'use strict'

module.exports = [
  {
    should: 'Should not process variables starting with direction',
    expected: ':root {--left-margin: 1em}',
    input: ':root {--left-margin: 1em}',
    reversable: true
  },
  {
    should: 'Should not process variables containing direction',
    expected: ':root {--brightest: red}',
    input: ':root {--brightest: red}',
    reversable: true
  },
  {
    should: 'Should flip variable values if it is flagged as an alias',
    expected: ':root {--pad: 10px 4px 2px 5px}',
    input: ':root {--pad: 10px 5px 2px 4px}',
    reversable: true,
    options: { aliases: { '--pad': 'padding' } }
  },
  {
    should: 'Should not flip variable names starting with direction included in aliases',
    expected: ':root {--left-margin: 10px}',
    input: ':root {--left-margin: 10px}',
    reversable: true,
    options: { aliases: { '--left-margin': 'left' } }
  },
  {
    should: 'Should not flip variable names containing direction included in aliases',
    expected: ':root {--brightest: 10px}',
    input: ':root {--brightest: 10px}',
    reversable: true,
    options: { aliases: { '--brightest': 'right' } }
  },
  {
    should: 'Should keep the name of a variable (transition)',
    expected: 'div { transition: margin-right 0s var(--toast-right-delay), --panel-left 1s; }',
    input: 'div { transition: margin-left 0s var(--toast-right-delay), --panel-left 1s; }',
    reversable: true
  },
  {
    should: 'Should keep the name of a variable, and flip its fallback',
    expected: 'div { float: var(--float-left, right); direction: var(--ltr, rtl); }',
    input: 'div { float: var(--float-left, left); direction: var(--ltr, ltr); }',
    reversable: true
  },
  {
    should: 'Should not take the name of a variable for a keyword (transform-origin)',
    expected: 'div { transform-origin: 80% var(--right-y); }',
    input: 'div { transform-origin: 20% var(--right-y); }',
    reversable: true
  }
]

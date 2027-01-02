'use strict'

module.exports = [
  {
    should: 'Should mirror position (keywords only)',
    expected: 'div {background-position:top left, right bottom}',
    input: 'div {background-position:top right, left bottom}',
    reversable: true
  },
  {
    should: 'Should mirror position keywords regardless of case',
    expected: 'div {background-position:TOP left, bottom right, top CENTER;}',
    input: 'div {background-position:TOP RIGHT, bottom Left, top CENTER;}',
    reversable: false
  },
  {
    should: 'Should ignore mirroring invalid position',
    expected: 'div {background-position:25% left, right 25%;}',
    input: 'div {background-position:75% left, left 25%;}',
    reversable: true
  },
  {
    should: 'Should flip position expressed in length unit (one-value syntax)',
    expected: 'div {background-position:right 10px top 50%}',
    input: 'div {background-position:10px}',
    reversable: false
  },
  {
    should: 'Should flip position expressed in length unit (two-value syntax)',
    expected: 'div {background-position:right 10px top 20px}',
    input: 'div {background-position:10px 20px}',
    reversable: false
  },
  {
    should: 'Should flip position expressed in length unit (vertical keyword)',
    expected: 'div {background-position:right 10px top 50%, right -1.5em top 0, right 0px top 100%}',
    input: 'div {background-position:10px center, -1.5em top, 0px bottom}',
    reversable: false
  },
  {
    should: 'Should complement percentage horizontal position ',
    expected: 'div {background-position:100% 75%, 64% 64%;}',
    input: 'div {background-position:0 75%, 36% 64%;}',
    reversable: false
  },
  {
    should: 'Should complement percentage horizontal position with exponent',
    expected: 'div {background-position:75% 5e1%;}',
    input: 'div {background-position:2.5e1% 5e1%;}',
    reversable: false
  },
  {
    should: 'Should complement percentage horizontal position with calc',
    expected: 'div {background-position:calc(100% - (30% + 50px)) 75%;}',
    input: 'div {background-position:calc(30% + 50px) 75%;}',
    reversable: false
  },
  {
    should: 'Should complement percentage horizontal position ',
    expected: 'div {background-position:81.25% 75%, 10.75% top;}',
    input: 'div {background-position:18.75% 75%, 89.25% top;}',
    reversable: true
  },
  {
    should: 'Should complement percentage horizontal position with calc',
    expected: 'div {background-position:calc(100% - (30% + 50px)) calc(30% + 50px), 10.75% top;}',
    input: 'div {background-position:calc(30% + 50px) calc(30% + 50px), 89.25% top;}',
    reversable: false
  },
  {
    should: 'Should mirror background-position',
    expected: 'div {background-position:right 75%, left top;}',
    input: 'div {background-position:left 75%, right top;}',
    reversable: true
  },
  {
    should: 'Should mirror background-position (calc)',
    expected: 'div {background-position:right -ms-calc(30% + 50px), left top;}',
    input: 'div {background-position:left -ms-calc(30% + 50px), right top;}',
    reversable: true
  },
  {
    should: 'Should complement percentage: position-x (treat 0 as 0%)',
    expected: 'div {background-position-x:100%, 0%;}',
    input: 'div {background-position-x:0, 100%;}',
    reversable: false
  },
  {
    should: 'Should complement percentage: position-x',
    expected: 'div {background-position-x:81.75%, 11%;}',
    input: 'div {background-position-x:18.25%, 89%;}',
    reversable: true
  },
  {
    should: 'Should complement percentage with calc: position-x',
    expected: 'div {background-position-x:calc(100% - (30% + 50px)), -webkit-calc(100% - (30% + 50px));}',
    input: 'div {background-position-x:calc(30% + 50px), -webkit-calc(30% + 50px);}',
    reversable: false
  },
  {
    should: 'Should mirror position-x',
    expected: 'div {background-position-x:right, left;}',
    input: 'div {background-position-x:left, right;}',
    reversable: true
  },
  {
    should: 'Should mirror position-x (calc)',
    expected: 'div {background-position-x:calc(100% - (30% + 50px)), calc(100% - (50px * 5));}',
    input: 'div {background-position-x:calc(30% + 50px), calc(50px * 5);}',
    reversable: false
  },
  {
    should: 'Should keep as is: position-x',
    expected: 'div {background-position-x:100px, 0px;}',
    input: 'div {background-position-x:100px, 0px;}',
    reversable: true
  },
  {
    should: 'Should mirror background-position edge offsets (4 values)',
    expected: 'div {background-position: left 5px bottom 5px, bottom 15px right 15px;}',
    input: 'div {background-position: right 5px bottom 5px, bottom 15px left 15px;}',
    reversable: true
  },
  {
    should: 'Should mirror background-position edge offsets (3 values)',
    expected: 'div {background-position: left 5px bottom, top 15px right;}',
    input: 'div {background-position: right 5px bottom, top 15px left;}',
    reversable: true
  },
  {
    should: 'Should not mirror background-position with var',
    expected: 'div {background-position: var(--x) 0, var(--x) var(--y);}',
    input: 'div {background-position: var(--x) 0, var(--x) var(--y);}',
    reversable: true
  },
  {
    should: 'Should mirror background-position x when y is var',
    expected: 'div {background-position: right 10px top var(--y), 70% var(--y);}',
    input: 'div {background-position: 10px var(--y), 30% var(--y);}',
    reversable: false
  },
  {
    should: 'Should not mirror position-x with var',
    expected: 'div {background-position-x:var(--x), left var(--y);}',
    input: 'div {background-position-x:var(--x), right var(--y);}',
    reversable: true
  },
  {
    should: 'Should not mirror y when x is a math function',
    expected: 'div {background-position: min(10px, 2%) 5px, env(--x) 0;}',
    input: 'div {background-position: min(10px, 2%) 5px, env(--x) 0;}',
    reversable: true
  },
  {
    should: 'Should mirror x when y is a math function',
    expected: 'div {background-position: right 10px top max(5px, 2%);}',
    input: 'div {background-position: 10px max(5px, 2%);}',
    reversable: false
  },
  {
    should: 'Should complement percentage without floating point errors',
    expected: 'div {background-position: 35.9% 0, 0.1% 0, 66.666666666667% 0;}',
    input: 'div {background-position: 64.1% 0, 99.9% 0, 33.333333333333% 0;}',
    reversable: true
  },
  {
    should: 'Should flip position expressed in container and viewport units',
    expected: 'div { background-position: right 10cqw top 50%, right 10dvw top 20px; }',
    input: 'div { background-position: 10cqw, 10dvw 20px; }',
    reversable: false
  }
]

'use strict'

// mask-* properties take the same position and gradient values as background-*
module.exports = [
  {
    should: 'Should mirror mask-position (keywords only)',
    expected: 'div {mask-position:top left}',
    input: 'div {mask-position:top right}',
    reversable: true
  },
  {
    should: 'Should mirror mask gradient and position keywords regardless of case',
    expected: 'div {mask-image: radial-gradient(at TOP left, black, transparent); mask-position: Top left;}',
    input: 'div {mask-image: radial-gradient(at TOP RIGHT, black, transparent); mask-position: Top Right;}',
    reversable: false
  },
  {
    should: 'Should mirror mask-position (percentage)',
    expected: 'div {mask-position:25% 10px;}',
    input: 'div {mask-position:75% 10px;}',
    reversable: true
  },
  {
    should: 'Should mirror mask-position (multiple layers)',
    expected: 'div {mask-position:top left, right bottom}',
    input: 'div {mask-position:top right, left bottom}',
    reversable: true
  },
  {
    should: 'Should complement mask-position percentage (treat 0 as 0%)',
    expected: 'div {mask-position:100% 75%, 64% 64%;}',
    input: 'div {mask-position:0 75%, 36% 64%;}',
    reversable: false
  },
  {
    should: 'Should complement mask-position with calc',
    expected: 'div {mask-position:calc(100% - (30% + 50px)) 75%;}',
    input: 'div {mask-position:calc(30% + 50px) 75%;}',
    reversable: false
  },
  {
    should: 'Should mirror prefixed -webkit-mask-position',
    expected: 'div {-webkit-mask-position:right 10px top 5px}',
    input: 'div {-webkit-mask-position:left 10px top 5px}',
    reversable: true
  },
  {
    should: 'Should mirror -webkit-mask-position-x (keywords)',
    expected: 'div {-webkit-mask-position-x:right, left;}',
    input: 'div {-webkit-mask-position-x:left, right;}',
    reversable: true
  },
  {
    should: 'Should complement -webkit-mask-position-x percentage',
    expected: 'div {-webkit-mask-position-x:81.75%, 11%;}',
    input: 'div {-webkit-mask-position-x:18.25%, 89%;}',
    reversable: true
  },
  {
    should: 'Should complement -webkit-mask-position-x with calc',
    expected: 'div {-webkit-mask-position-x:calc(100% - (30% + 50px)), -webkit-calc(100% - (30% + 50px));}',
    input: 'div {-webkit-mask-position-x:calc(30% + 50px), -webkit-calc(30% + 50px);}',
    reversable: false
  },
  {
    should: 'Should mirror mask-image linear gradient direction',
    expected: 'div {mask-image:linear-gradient(to left, #000, transparent)}',
    input: 'div {mask-image:linear-gradient(to right, #000, transparent)}',
    reversable: true
  },
  {
    should: 'Should mirror -webkit-mask-image gradient angle',
    expected: 'div {-webkit-mask-image:linear-gradient(-90deg, #000, transparent)}',
    input: 'div {-webkit-mask-image:linear-gradient(90deg, #000, transparent)}',
    reversable: true
  },
  {
    should: 'Should complement the x position of a mask-image radial gradient',
    expected: 'div {mask-image:radial-gradient(circle at 34% 40%, #000 0%, transparent 100%);}',
    input: 'div {mask-image:radial-gradient(circle at 66% 40%, #000 0%, transparent 100%);}',
    reversable: true
  },
  {
    should: 'Should complement the x position of a mask-image conic gradient',
    expected: 'div {mask-image:conic-gradient(from -90deg at 75% 50%, #000, transparent);}',
    input: 'div {mask-image:conic-gradient(from 90deg at 25% 50%, #000, transparent);}',
    reversable: true
  },
  {
    should: 'Should mirror mask shorthand position',
    expected: 'div {mask:url(a.svg) no-repeat right 10px top 5px}',
    input: 'div {mask:url(a.svg) no-repeat 10px 5px}'
  },
  {
    should: 'Should mirror mask shorthand keyword position',
    expected: 'div {mask:url(a.svg) no-repeat right top}',
    input: 'div {mask:url(a.svg) no-repeat left top}',
    reversable: true
  },
  {
    should: 'Should mirror mask shorthand keyword position (with offset)',
    expected: 'div {mask:url(a.svg) no-repeat top 50% left 16px}',
    input: 'div {mask:url(a.svg) no-repeat top 50% right 16px}',
    reversable: true
  },
  {
    should: 'Should complement mask shorthand percentage position',
    expected: 'div {mask:url(a.svg) no-repeat 81% top}',
    input: 'div {mask:url(a.svg) no-repeat 19% top}',
    reversable: true
  },
  {
    should: 'Should mirror mask shorthand position followed by a size',
    expected: 'div {mask:url(a.svg) right 10px top 5px / 30px 40px no-repeat}',
    input: 'div {mask:url(a.svg) 10px 5px / 30px 40px no-repeat}',
    reversable: false
  },
  {
    should: 'Should complement mask shorthand percentage position followed by a size',
    expected: 'div {-webkit-mask:url(a.svg) 81% 0 / 30px 40px}',
    input: 'div {-webkit-mask:url(a.svg) 19% 0 / 30px 40px}',
    reversable: true
  }
]

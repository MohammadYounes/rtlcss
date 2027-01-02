'use strict'

module.exports = [
  {
    should: 'Should process string map in url (processUrls:true)',
    expected: 'div { background-image: url(images/rtl.png), url(images/right.png);}',
    input: 'div { background-image: url(images/ltr.png), url(images/left.png);}',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process string map in src() (processUrls:true)',
    expected: 'div { background-image: src("images/rtl.png");}',
    input: 'div { background-image: src("images/ltr.png");}',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not process string map in src() (processUrls:{atrule:true})',
    expected: 'div { background-image: src("images/ltr.png");}',
    input: 'div { background-image: src("images/ltr.png");}',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should not process string map in data url (processUrls:true)',
    expected: 'div { background-image: url(data:image/svg+xml;base64,ltr), url(data:image/png;base64,something/rtl);}',
    input: 'div { background-image: url(data:image/svg+xml;base64,ltr), url(data:image/png;base64,something/rtl);}',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not negate color value for linear gradient',
    expected: 'div { background-image: linear-gradient(rgba(255, 255, 255, 0.3) 0%, #ff8 100%);}',
    input: 'div { background-image: linear-gradient(rgba(255, 255, 255, 0.3) 0%, #ff8 100%);}',
    reversable: true
  },
  {
    should: 'Should not negate color value for linear gradient with calc',
    expected: 'div { background-image: linear-gradient(rgba(255, 255, calc((125 * 2) + 5), 0.3) 0%, #ff8 100%);}',
    input: 'div { background-image: linear-gradient(rgba(255, 255, calc((125 * 2) + 5), 0.3) 0%, #ff8 100%);}',
    reversable: true
  },
  {
    should: 'Should negate angle value for linear gradient',
    expected: 'div { background-image: linear-gradient(13.25deg, rgba(255, 255, 255, .15) 25%, transparent 25%);}',
    input: 'div { background-image: linear-gradient(-13.25deg, rgba(255, 255, 255, .15) 25%, transparent 25%);}',
    reversable: true
  },
  {
    should: 'Should not negate angle value for linear gradient with var',
    expected: 'div { background-image: linear-gradient(var(--a), rgba(255, 255, 255, .15) 25%, transparent 25%);}',
    input: 'div { background-image: linear-gradient(var(--a), rgba(255, 255, 255, .15) 25%, transparent 25%);}',
    reversable: true
  },
  {
    should: 'Should complement the x position of a radial gradient',
    expected: 'div { background-image: radial-gradient(circle at 34% 40%, rgb(255, 165, 0) 0%, rgb(0, 0, 255) 100%);}',
    input: 'div { background-image: radial-gradient(circle at 66% 40%, rgb(255, 165, 0) 0%, rgb(0, 0, 255) 100%);}',
    reversable: true
  },
  {
    should: 'Should not complement the x position of a radial gradient with var',
    expected: 'div { background-image: radial-gradient(circle at var(--x) 40%, rgb(255, 165, 0) 0%, rgb(0, 0, 255) 100%);}',
    input: 'div { background-image: radial-gradient(circle at var(--x) 40%, rgb(255, 165, 0) 0%, rgb(0, 0, 255) 100%);}',
    reversable: true
  },
  {
    should: 'Should complement the x position of a conic gradient',
    expected: 'div { background-image: conic-gradient(from -90deg at 75% 50%, red, blue);}',
    input: 'div { background-image: conic-gradient(from 90deg at 25% 50%, red, blue);}',
    reversable: true
  },
  {
    should: 'Should not complement the x position of a conic gradient with var',
    expected: 'div { background-image: conic-gradient(from var(--a) at var(--x) 50%, red, blue);}',
    input: 'div { background-image: conic-gradient(from var(--a) at var(--x) 50%, red, blue);}',
    reversable: true
  },
  {
    should: 'Should swap the x keyword of a conic gradient',
    expected: 'div { background-image: conic-gradient(from -90deg at left 40%, red, blue);}',
    input: 'div { background-image: conic-gradient(from 90deg at right 40%, red, blue);}',
    reversable: true
  },
  {
    should: 'Should swap the x keyword of a radial gradient',
    expected: 'div { background-image: radial-gradient(at left top, red, blue);}',
    input: 'div { background-image: radial-gradient(at right top, red, blue);}',
    reversable: true
  },
  {
    should: 'Should flip the x position of a radial gradient (zero)',
    expected: 'div { background-image: radial-gradient(circle at 100% 100%, red, blue);}',
    input: 'div { background-image: radial-gradient(circle at 0 100%, red, blue);}',
    reversable: false
  },
  {
    should: 'Should flip the x position of a radial gradient (length)',
    expected: 'div { background-image: radial-gradient(circle at right 10px top 20px, red 5px, blue 50%);}',
    input: 'div { background-image: radial-gradient(circle at left 10px top 20px, red 5px, blue 50%);}',
    reversable: true
  },
  {
    should: 'Should flip the x position of a radial gradient (length, without keywords)',
    expected: 'div { background-image: radial-gradient(circle at right 10px top 20px, red 5px, blue 50%);}',
    input: 'div { background-image: radial-gradient(circle at 10px 20px, red 5px, blue 50%);}',
    reversable: false
  },
  {
    should: 'Should flip the x position of a radial gradient (calc)',
    expected: 'div { background-image: radial-gradient(circle at calc(100% - (100% - 10px)) 20px, red, blue);}',
    input: 'div { background-image: radial-gradient(circle at calc(100% - 10px) 20px, red, blue);}',
    reversable: false
  },
  {
    should: 'Should flip the x position of a conic gradient (zero)',
    expected: 'div { background-image: conic-gradient(from -90deg at 100% 0, red, blue);}',
    input: 'div { background-image: conic-gradient(from 90deg at 0 0, red, blue);}',
    reversable: false
  },
  {
    should: 'Should flip the x position of a radial gradient followed by a color space',
    expected: 'div { background-image: radial-gradient(at 80% 30% in display-p3, red, blue);}',
    input: 'div { background-image: radial-gradient(at 20% 30% in display-p3, red, blue);}',
    reversable: true
  },
  {
    should: 'Should flip radial and conic gradient positions with case-insensitive keywords',
    expected: 'div { background-image: radial-gradient(at TOP left, red, blue), radial-gradient(at bottom right, red, blue), conic-gradient(at Top left, red, blue);}',
    input: 'div { background-image: radial-gradient(at TOP RIGHT, red, blue), radial-gradient(at bottom LEFT, red, blue), conic-gradient(at Top Right, red, blue);}',
    reversable: false
  },
  {
    should: 'Should not negate the angle of a color stop (conic gradient)',
    expected: 'div { background-image: conic-gradient(red 10deg, blue 90deg), conic-gradient(at 80% 30%, red 10deg, blue 90deg);}',
    input: 'div { background-image: conic-gradient(red 10deg, blue 90deg), conic-gradient(at 20% 30%, red 10deg, blue 90deg);}',
    reversable: true
  },
  {
    should: 'Should mirror angle after a color space with a number (linear and conic gradient)',
    expected: 'div { background-image: linear-gradient(in display-p3 -45deg, red, blue), conic-gradient(in display-p3 from -45deg, red, blue);}',
    input: 'div { background-image: linear-gradient(in display-p3 45deg, red, blue), conic-gradient(in display-p3 from 45deg, red, blue);}',
    reversable: true
  },
  {
    should: 'Should mirror angle after a comment (linear gradient)',
    expected: 'div { background-image: linear-gradient(/* angle */ -45deg, red, blue);}',
    input: 'div { background-image: linear-gradient(/* angle */ 45deg, red, blue);}',
    reversable: true
  },
  {
    should: 'Should mirror angle in calc() (linear and conic gradient)',
    expected: 'div { background-image: linear-gradient(calc(-1*(10deg + 35deg)), red, blue), conic-gradient(from calc(-1*(10deg + 35deg)) at 80% 30%, red, blue);}',
    input: 'div { background-image: linear-gradient(calc(10deg + 35deg), red, blue), conic-gradient(from calc(10deg + 35deg) at 20% 30%, red, blue);}',
    reversable: false
  },
  {
    should: 'Should not negate calc() in a size, a position or a color stop',
    expected: 'div { background-image: radial-gradient(calc(5px + 60px) 40px at 75% 50%, red, blue), conic-gradient(from var(--angle) at calc(100% - (10px + 5%)) 30%, red, blue), linear-gradient(red calc(10% + 5px), blue);}',
    input: 'div { background-image: radial-gradient(calc(5px + 60px) 40px at 25% 50%, red, blue), conic-gradient(from var(--angle) at calc(10px + 5%) 30%, red, blue), linear-gradient(red calc(10% + 5px), blue);}',
    reversable: false
  },
  {
    should: 'Should mirror angle in a prefixed linear gradient',
    expected: 'div { background-image: -webkit-linear-gradient(135deg, red, blue), -webkit-repeating-linear-gradient(225deg, red, blue 20px);}',
    input: 'div { background-image: -webkit-linear-gradient(45deg, red, blue), -webkit-repeating-linear-gradient(-45deg, red, blue 20px);}',
    reversable: true
  },
  {
    should: 'Should mirror angle in a prefixed linear gradient (calc)',
    expected: 'div { background-image: -webkit-linear-gradient(calc(180deg - calc(10deg + 35deg)), red, blue);}',
    input: 'div { background-image: -webkit-linear-gradient(calc(10deg + 35deg), red, blue);}',
    reversable: false
  },
  {
    should: 'Should mirror angle in a prefixed linear gradient (other units)',
    expected: 'div { background-image: -webkit-linear-gradient(0.4turn, red, blue), -webkit-linear-gradient(150grad, red, blue), -webkit-linear-gradient(2.14159265359rad, red, blue);}',
    input: 'div { background-image: -webkit-linear-gradient(0.1turn, red, blue), -webkit-linear-gradient(50grad, red, blue), -webkit-linear-gradient(1rad, red, blue);}',
    reversable: false
  },
  {
    should: 'Should process a very long url quickly',
    expected: `div { background-image: url("${'abcdefghij'.repeat(100000)}");}`,
    input: `div { background-image: url("${'abcdefghij'.repeat(100000)}");}`,
    reversable: false
  }
]

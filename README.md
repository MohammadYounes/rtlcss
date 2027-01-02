# RTLCSS

[![Join the chat at https://gitter.im/MohammadYounes/rtlcss](https://img.shields.io/gitter/room/MohammadYounes/rtlcss?color=%2340aa8b)](https://gitter.im/MohammadYounes/rtlcss)

<img src="https://github.com/MohammadYounes/rtlcss/blob/master/.github/logo.svg" alt="" align="right" width="100" height="100" title="RTLCSS">

[![GitHub version](https://img.shields.io/github/v/tag/MohammadYounes/rtlcss)](https://github.com/MohammadYounes/rtlcss/releases)
[![npm version](https://img.shields.io/npm/v/rtlcss)](https://www.npmjs.com/package/rtlcss)
[![CI Status](https://img.shields.io/github/actions/workflow/status/MohammadYounes/rtlcss/ci.yml?branch=master&label=CI)](https://github.com/MohammadYounes/rtlcss/actions/workflows/ci.yml?query=branch%3Amaster)

[![js-standard-style](https://img.shields.io/badge/code%20style-standard-blue)](https://standardjs.com/)
[![editor](https://img.shields.io/badge/editor-vscode-blue)](https://code.visualstudio.com/)
[![X](https://img.shields.io/badge/follow-%40rtlcss-blue)](https://x.com/rtlcss)

RTLCSS is a framework for converting left-to-right (LTR) CSS into right-to-left (RTL) CSS.

```sh
npm install --save-dev rtlcss
npx rtlcss styles.css # writes styles.rtl.css
```

```css
/* styles.css */
.card {
  float: left;
  padding: 8px 16px 8px 4px;
}

/* styles.rtl.css */
.card {
  float: right;
  padding: 8px 4px 8px 16px;
}
```

## Documentation

Visit <https://rtlcss.com/docs/>

There are recipes for [build tools](https://rtlcss.com/docs/recipes/build-tools/), [preprocessors](https://rtlcss.com/docs/recipes/preprocessors/), [style loading](https://rtlcss.com/docs/recipes/style-loading/), [webpack](https://rtlcss.com/docs/recipes/webpack-plugin/) and [Vite](https://rtlcss.com/docs/recipes/vite-plugin/).

Community contributed: [Using RTLCSS with Frameworks and Build Tools](docs/using-with-frameworks.md), for React, Vue, Next.js, Tailwind CSS and Laravel.

## Try it online

- [RTLCSS Online](https://rtlcss.com/playground/): convert CSS in the browser, with every option.
- [Playground](https://rtlcss.com/playground/html/): see your page in both directions, side by side.

## Bugs and Issues

Have a bug or a feature request? [Open a new issue](https://github.com/MohammadYounes/rtlcss/issues/new).

## Release Notes

To view changes in recent versions, see the [CHANGELOG](CHANGELOG.md).

## Support

Is RTLCSS saving you and your team time and effort? [Buy Me a Coffee ☕](https://www.paypal.me/MohammadYounes)
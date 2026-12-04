---
layout: default
title: Hot Module Replacement for Nunjucks templates
description: Update a rendered Nunjucks template without reloading the page.
---

# Hot Module Replacement for Nunjucks templates

Use Webpack Dev Server to update a browser-rendered Nunjucks template while
keeping the rest of the page in place. The loader compiles the template into a
render function. In `src/index.js`, the browser entry point accepts template
updates and rerenders the preview each time Webpack replaces the template module.

```js
if (import.meta.webpackHot) {
    import.meta.webpackHot.accept('./templates/message.njk', render);
}
```

The dev server uses `hot: 'only'` and disables live reload so a full page
refresh cannot mask a missed template update.

## Run demo

From a checkout of the [example source](https://github.com/ogonkov/nunjucks-loader/tree/gh-pages/examples/hmr),
run these commands with Node.js 20.9 or newer.

```bash
cd examples/hmr
npm ci
npm start
```

Open [localhost:8080](http://localhost:8080) and type something in the text field.
Change the greeting in `src/templates/message.njk` and save. The preview updates
in place and the text field keeps its value.

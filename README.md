# Web-Project-Template

A repository containing my preferred default setup when making a new web project.

## Contents

- [How to Use](#how-to-use)
  - [Configuring](#configuring)
  - [FAQs](#faqs)
- [How to Deploy](#how-to-deploy)
- [Credits](#credits)

## How to Use

1. Create a new remote repository using this template.
2. Clone your newly-made repository into your local machine via `git clone`.
3. [Configure the set-up](#configuring)
4. Once ready, run `npm install` to install all the [dependencies](package.json#L15-L23).
   > **Note:** There is no need to initialize npm since there is already a [package.json](package.json) file.
5. Load the whole project using [pre-made scripts](package.json#L6-L10). `npm run build` to bundle the source code, or `npm run dev` to do the same thing but also updates live for every new change you make and hosts a live preview of the web project. After doing so, the distribution code will appear.

### Configuring

#### Removing Dependencies

1. If you will not be using CSS files.

- remove the [css-loader](package.json#L16) and [style-loader](package.json#L18) dependencies.
- remove all the CSS files in the [source code](./src/).
- remove the [rule](webpack.common.js#L24-L27).

2. If you will not be using HTML files.

- remove the [dependency](package.json#L17).
- remove the [plugin](webpack.common.js#L18-L20).
- remove the [import](webpack.common.js#L2).
- remove the [watch files](webpack.dev.js#L9).
- remove the HTML files in the [source code](./src/).

#### Removing SVG Rule

If you do not need to load SVG files with [this method](#how-to-load-images), remove this SVG [rule](webpack.common.js#L28-L31).

#### Renaming Important Files

> **Note :** When renaming these files, you must configure some settings so that webpack does not break.

1. [template.html](./src/template.html) - configure in [template](webpack.common.js#L19) and [watchFiles](webpack.dev.js#L9).
2. [index.js](./src/index.js) - configure in [entry](webpack.common.js#L10) and [main in package.json](package.json#L5).
3. `Final output (bundled JS file)` - configure in [file name output](webpack.common.js#L13).

### FAQs

#### What does `css-loader` and `style-loader` do?

It tells webpack that if it encounters an imported file ending with `.css`, it will use the loaders to process that CSS file.

- `css-loader` - will read any CSS files we import in a JavaScript file and store the result in a string.
- `style-loader` - takes the string from the `css-loader` and actually adds the JavaScript code that will apply those styles to the page.

#### Why does order matter for these loaders?

Webpack run loaders starting at the end as such:

```js
/// runs css-loader first, then style-loader.
{
    test: /\.css$/i,
    use: ["style-loader", "css-loader"],
},
```

This is because we want to convert the CSS files into a string with `css-loader` first before using the `style-loader` to inject the JavaScript that applies the CSS in that string to the HTML page.

#### How to apply CSS files?

Just simply import the file in a JavaScript file that is part of the dependency graph. For instance...

```js
import "./styles.css";
```

#### How to load images?

1. Image files used in CSS inside `url()` - Nothing to do. `css-loader` already handles this.
2. Image files referenced in HTML (e.g. `src` of an `<img>`) - you must install `html-loader`. Follow the guide in [TOP's webpack lesson](https://www.theodinproject.com/lessons/javascript-webpack#loading-images) on how to install and apply it.
3. Images used in JavaScript where they are imported - Follow the guide in [TOP's webpack lesson](https://www.theodinproject.com/lessons/javascript-webpack#loading-images).

#### How to load SVGs?

Simply by adding this [rule](webpack.common.js#L28-L31).

```js
{
    test: /\.svg$/,
    type: "asset/source",
}
```

With this rule, every `.svg` file imported in a JavaScript file, will return the source code of the SVG file itself in a string. You can convert this string into an actual DOM element using the [createDOM() function](src/createDOM.js).

#### How to Use ESLint?

Once you have the necessary packages installed for ESLint, run `npx eslint project-dir/ file-name.extension ` to detect any linting warning or errors from a **JavaScript or CSS file**.

#### How to Use Prettier?

Once you have the necessary packages installed for Prettier, rund the following commands...
1. To check files unformatted with the prettier rules:
```console
npx prettier file-name.extension --check
```
2. To format files, following prettier rules:
```console
npx prettier file-name.extension --write
```

#### How to Know If There Are Conflicting Rules Between ESLint and Prettier?

Run the following command to know conflicting rules.
```console
npx eslint-config-prettier path/to/main.js
```
(Change path/to/main.js to a file that exists in your project.)

## How to Deploy

1. Manually create a branch called gh-pages via `git branch gh-pages`. You only need to do this the first time you deploy. The rest of the steps should be done every time you deploy or redeploy your project.
2. Run `npm run deploy` to do the following script:

```json
"scripts:" {
  "deploy": "git checkout gh-pages && git merge main --no-edit && npm run build && git add dist -f && git commit -m \"Deployment commit\" && git subtree push --prefix dist origin gh-pages && git checkout main"
}
```

3. Switch the source branch of Github Pages (in settings) to `gh-pages`.

## Credits

1. [reset.css](src/reset.css) is a direct copy of [Josh Comeau](https://www.joshwcomeau.com/about-josh/)'s [Modern CSS Reset](https://www.joshwcomeau.com/css/custom-css-reset/). Although I added a new addition to it [check line 27](src/reset.css#L27) by making the body element have a default style of the user's operating system which is based around [Geoff Graham](https://css-tricks.com/author/geoffgraham/)'s [System Font Stack](https://css-tricks.com/snippets/css/system-font-stack/).
2. [README-template.md](README-template.md) is based around [Frontend Mentor](https://www.frontendmentor.io/)'s challenge template for README.md files.
3. [package.json](package.json) uses the default setup for initializing `npm`. Its [scripts](package.json#L6-L10) and [devDependencies](package.json#L15-L23) are compiled based on [The Odin Project](https://www.theodinproject.com/)'s recommendations for setting up webpack through these lessons: (1) [Webpack](https://www.theodinproject.com/lessons/javascript-webpack), and (2) [Revisiting Webpack](https://www.theodinproject.com/lessons/node-path-javascript-revisiting-webpack).
4. [webpack.common.js](webpack.common.js), [webpack.dev.js](webpack.dev.js), and [webpack.prod.js](webpack.prod.js) are files that are configured based around [Webpack's "Production" guide](https://webpack.js.org/guides/production/).
5. [createDOM.js](src/createDOM.js) is based around [Kyle Shevlin's DOM Element Factory](https://kyleshevlin.com/how-to-write-your-own-javascript-dom-element-factory/), while [turnToDOM.js](src/turnToDOM.js) is gotten from this [StackOverFlow answer](https://stackoverflow.com/a/3104237) on how to convert HTML string into DOM elements.
6. The minimum requirements for ESLint required the [eslint, @eslint/js, and globals dependencies](package.json#L15-#L29), including the [eslint.config.js](eslint.config.js) file, which came from the [Getting Started (ESLint)](https://eslint.org/docs/latest/use/getting-started) documentation. The [prettier](package.json#L23) package came from its [installation page](https://prettier.io/docs/install.html#set-up-your-editor) and setting up [.prettierignore](.prettierignore) & [.prettierrc](.prettierrc). To combine ESLint with Prettier, this Github repository on installing [eslint-config-prettier](https://github.com/prettier/eslint-config-prettier#cli-helper-tool) was followed. Lastly, [CSS ESLint](package.json#L16) was integrated from their [2025 announcement](https://eslint.org/blog/2025/02/eslint-css-support/).

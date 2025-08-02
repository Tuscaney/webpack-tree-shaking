# 🌲 Webpack Tree Shaking & Loaders

## ✅ Tree Shaking

- In `src/utils.js`, we export 3 functions.
- Only `usedFunction()` is imported and used in `index.js`.
- After running Webpack in **production mode**, the final `dist/main.js` does **not** include unused functions — tree shaking successful.
- Switching to `mode: 'development'` keeps all functions bundled.

## 🧵 CSS Loader

- Installed `style-loader` and `css-loader` via npm.
- Created a simple `styles.css` file and imported it in `index.js`.
- Configured a module rule for `.css` in `webpack.config.js`.
- Confirmed that the style was applied by opening `dist/index.html` and observing the background color.

## 🛠 Build Instructions

```bash
npm install
npx webpack

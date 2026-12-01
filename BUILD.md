
# Build Tools and Code Splitting Report

## 1. Introduction

A bundler is a tool that combines, transforms, and optimizes JavaScript, CSS, and other files for production. It helps improve application performance by reducing file sizes and loading only the required code.

In this project, Vite is used as the build tool. React.lazy, Suspense, dynamic imports, and Rolldown code splitting are used to improve loading performance.

## 2. Before and After Build Comparison

### Before Optimization

The original production build generated the following files:

| File | Size | Gzip |
|---|---:|---:|
| Main JavaScript (index) | 242.29 kB | 75.37 kB |
| CSS | 15.86 kB | 3.93 kB |

JavaScript file count: 9

Total JavaScript size: 311.16 kB

Total JavaScript gzip size: 100.53 kB

### After Optimization

The optimized production build generated:

| File | Size | Gzip |
|---|---:|---:|
| react-vendor | 218.75 kB | 68.30 kB |
| index | 51.23 kB | 17.89 kB |
| query | 28.64 kB | 8.84 kB |
| Users | 5.69 kB | 2.46 kB |
| Home | 2.29 kB | 1.03 kB |
| Login | 1.19 kB | 0.65 kB |
| UserDetail | 0.92 kB | 0.50 kB |
| HelpModal | 0.69 kB | 0.44 kB |
| NotFound | 0.66 kB | 0.39 kB |
| Card | 0.27 kB | 0.23 kB |
| useUsers | 0.52 kB | 0.38 kB |
| rolldown-runtime | 0.59 kB | 0.36 kB |

Total JavaScript size: 311.44 kB

Total JavaScript gzip size: 101.47 kB

JavaScript file count: 12

Note: CSS and HTML are excluded from JavaScript totals.

## 3. Chunk Map

| Chunk | Purpose |
|---|---|
| react-vendor | React, React DOM and React Router |
| query | TanStack React Query |
| index | Main application code |
| Home | Home page |
| Users | Users page |
| UserDetail | User details page |
| Login | Login page |
| NotFound | Not found page |
| HelpModal | Dynamically loaded help modal |
| Card | Card component |
| useUsers | Users custom hook |
| rolldown-runtime | Runtime support for generated chunks |

## 4. Bundle Analysis

The three largest emitted JavaScript chunks are:

| Module | Size | Action |
|---|---:|---|
| react-vendor | 218.75 kB | Accept and cache separately |
| index | 51.23 kB | Analyze and remove unnecessary code |
| query | 28.64 kB | Accept because it supports data fetching |

The visualizer treemap helps identify which libraries and modules consume the most space.

## 5. Treemap Screenshot

The bundle analysis screenshot is generated using rollup-plugin-visualizer.

File: `dist/stats.html`

Screenshot: Add the treemap screenshot here.

## 6. Webpack Mapping

The same code splitting can be configured in Webpack using entry, output, and optimization.splitChunks.

```javascript
module.exports = {
  entry: './src/main.jsx',

  output: {
    filename: '[name].[contenthash].js',
    clean: true,
  },

  optimization: {
    splitChunks: {
      chunks: 'all',
    },
  },

  module: {
    rules: [
      {
        test: /\.jsx?$/,
        use: 'babel-loader',
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
};
```

This is an explanatory configuration, not a working Webpack setup.

## 7. Cache Note

Vite generates hashed filenames for production assets.

For example:

`react-vendor-C7zjNxyP.js`

When the file content changes, its hash also changes. Therefore, browsers can cache unchanged files for a long time using Cache-Control: immutable.

This reduces repeated downloads and improves application loading speed.

## 8. Conclusion

In this assignment, I learned how bundlers work and how Vite optimizes production builds. I implemented lazy loading using React.lazy and Suspense, dynamically loaded a Help Modal, and separated vendor libraries using Rolldown code splitting.

The project now generates separate JavaScript chunks, making the application more organized and improving initial loading performance.

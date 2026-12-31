// After `react-scripts build`: writes the page, in English, into build/index.html, and build/llms.txt.
// It loads the sources with the babel preset react-scripts already brings; images get the names the build gave them.
process.env.BABEL_ENV = process.env.NODE_ENV = 'test';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const babel = require('@babel/core');
const { files } = require('./build/asset-manifest.json');

for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => {
    const { code } = babel.transformSync(fs.readFileSync(filename, 'utf8'), {
      filename,
      babelrc: false,
      configFile: false,
      presets: [
        [require.resolve('babel-preset-react-app'), { runtime: 'automatic' }],
      ],
    });
    module._compile(code, filename);
  };
}
for (const extension of ['.jpg', '.png', '.svg']) {
  require.extensions[extension] = (module, filename) => {
    // small bitmaps are inlined by the build instead of written as files
    module.exports =
      files[`static/media/${path.basename(filename)}`] ??
      `data:image/${extension.slice(1)};base64,${fs.readFileSync(
        filename,
        'base64',
      )}`;
  };
}
// Halora only runs in effects, which never run here, and it ships ES modules only.
const load = Module._load;
Module._load = function (request, ...rest) {
  return request.startsWith('@originlabsbr/halora')
    ? {}
    : load.call(this, request, ...rest);
};

const { written, llms } = require('./src/written');
const page = fs.readFileSync('build/index.html', 'utf8');
const empty = '<div id="root"></div>';
if (!page.includes(empty))
  throw new Error('build/index.html has no empty #root');
fs.writeFileSync(
  'build/index.html',
  page.replace(empty, () => `<div id="root">${written()}</div>`),
);
fs.writeFileSync('build/llms.txt', llms());

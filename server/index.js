const path = require('path');
const { readFileSync } = require('fs');
const { createHash } = require('crypto');
const register = require('@babel/register');

const getHash = filename => createHash('md5')
      .update(readFileSync(filename))
      .digest('hex').substring(0, 8);

const importStaticAsset = base => (module, filename) => {
  const { name, ext } = path.parse(filename);
  const hash = getHash(filename)
  module.exports = `/static/${base}/${name}.${hash}${ext}`;
};

const imageExtensions = ['.gif', '.jpeg', '.jpg', '.png', '.svg'];

for (extension of imageExtensions) {
  require.extensions[extension] = importStaticAsset('media');
}

require.extensions['.css'] = () => {};
require.extensions['.scss'] = () => {};

register({
  presets: [
    '@babel/preset-env',
    '@babel/preset-react',
  ],
  plugins: [
    '@babel/plugin-transform-runtime',
    '@babel/plugin-proposal-class-properties',
  ],
});

require('./main');

module.exports = {
  // 2nd command babel preset react a testing library to convert jsx into html so that it can read properly
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
};

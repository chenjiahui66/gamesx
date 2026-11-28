module.exports = {
  env: {
    NODE_ENV: '"production"'
  },
  defineConstants: {},
  mini: {},
  h5: {
    // 相对路径：dist 放到站点任意子目录都能正确加载 js/css
    publicPath: './'
  }
}

// Babel 配置 - Taro 项目标准配置
module.exports = {
  presets: [
    [
      'taro',
      {
        framework: 'vue3',
        compiler: 'webpack5',
        ts: true,
        targets: {
          android: 5,
          ios: 10
        }
      }
    ]
  ]
}

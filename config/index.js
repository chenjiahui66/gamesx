const config = {
  // 项目名称
  projectName: 'dinosaur-math-island',
  // 设计稿宽度
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
    375: 2
  },
  // 源码 / 输出目录
  sourceRoot: 'src',
  outputRoot: 'dist',
  // 框架与编译器
  framework: 'vue3',
  compiler: 'webpack5',
  // 插件
  plugins: [],
  // 常量
  defineConstants: {},
  // 静态资源原样拷贝：图片素材 + 独立 H5 游戏（保证 games.json 中的路径可用）
  copy: {
    patterns: [
      { from: 'src/assets', to: 'dist/assets' },
      { from: 'games', to: 'dist/games' }
    ],
    options: {}
  },
  cache: {
    enable: false
  },
  // 小程序配置（第一期不开发，保留默认占位）
  mini: {
    postcss: {
      pxtransform: {
        enable: true,
        config: {}
      }
    }
  },
  // H5 配置（第一期重点）
  h5: {
    // 开发模式（dev server）必须用根路径 '/'，否则 dev server 资源请求会拿到 HTML。
    // 生产环境的相对路径 './' 在 config/prod.js 中覆盖，两者互不干扰。
    publicPath: '/',
    staticDirectory: 'static',
    router: {
      mode: 'hash'
    },
    postcss: {
      autoprefixer: {
        enable: true,
        config: {}
      },
      pxtransform: {
        enable: true,
        config: {
          // 与设计稿宽度 750 配套：1px 设计稿 px ≈ 手机上 0.5 CSS px
          // PC 端根字号封顶 40px，视觉尺寸与原先一致
          minRootSize: 20,
          maxRootSize: 40
        }
      }
    }
  }
}

module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'))
  }
  return merge({}, config, require('./prod'))
}

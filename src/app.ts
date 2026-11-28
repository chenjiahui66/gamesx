import { createApp } from 'vue'
import './app.scss'
import App from './app.vue'

// Taro 的 H5 入口加载器会接收这个 app 实例，接管路由与挂载，
// 因此这里只创建并导出实例，不调用 mount（由 Taro 完成）。
const app = createApp(App)

export default app

import Taro from '@tarojs/taro'

/**
 * 统一游戏跳转工具
 * ------------------------------------------------------------------
 * 首页组件不直接编写任何跳转判断逻辑，全部通过本模块进入游戏。
 * 支持的 type：
 *   - h5       ：浏览器跳转（外链必须 HTTPS，同时支持站内相对路径）
 *   - internal ：Taro 内部路由跳转（能力预留，第一期无对应页面）
 *   - 其他     ：提示暂不支持
 */

const TOAST_DURATION = 2000

function warn(message: string): void {
  Taro.showToast({ title: message, icon: 'none', duration: TOAST_DURATION })
}

/**
 * 对跳转地址做基本校验
 * - 空链接 / 非字符串：无效
 * - http:// 明文外链：无效（要求 HTTPS）
 * - https:// 外链：有效
 * - 以 ./ ../ / 开头的站内路径：有效（便于本地静态游戏部署）
 * - 其他格式：无效
 */
export function isValidTarget(target: unknown): boolean {
  if (typeof target !== 'string') return false
  const url = target.trim()
  if (!url) return false

  // 绝对 URL：只允许 HTTPS
  if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(url)) {
    return /^https:\/\//i.test(url)
  }

  // 站内相对路径 / 根路径
  if (/^(\.\/|\.\.\/|\/)/.test(url)) return true

  return false
}

/**
 * 统一游戏跳转入口
 * @param game 至少包含 type 与 target 的游戏配置
 * @returns 是否发起了跳转
 */
export function navigateToGame(game: { type?: string; target?: string }): boolean {
  const { type, target } = game

  if (!isValidTarget(target)) {
    warn('游戏地址无效，暂无法进入')
    return false
  }

  const url = (target as string).trim()

  if (type === 'h5') {
    // 浏览器跳转：外链 https://... 或站内路径 ./games/xxx/index.html
    // #ifdef H5
    window.location.href = url
    // #endif
    return true
  }

  if (type === 'internal') {
    // 预留：Taro 内部路由跳转。需在 app.config.ts 注册对应页面后方可使用。
    Taro.navigateTo({ url })
    return true
  }

  warn('暂不支持的游戏类型')
  return false
}

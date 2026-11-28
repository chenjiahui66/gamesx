/** 应用基础信息 */
export interface AppInfo {
  name: string
  subtitle: string
  logo: string
  banner: string
}

/** 游戏跳转类型：h5 外链 / internal 内部路由（预留） */
export type GameType = 'h5' | 'internal'

/** 首页类型筛选项 */
export interface GenreItem {
  /** 类型 id，'all' 表示全部 */
  id: string
  /** 展示名称 */
  name: string
  /** 展示图标 */
  icon?: string
}

/** 单个游戏菜单项 */
export interface GameItem {
  /** 游戏唯一标识 */
  id: string
  /** 游戏名称 */
  name: string
  /** 游戏介绍 */
  description: string
  /** 封面图片地址（紧凑菜单模式下可省略） */
  cover?: string
  /** 图标（emoji 或图标名） */
  icon: string
  /** 角标文案，如「热门」 */
  tag?: string
  /** 所属类型 id，对应 genres 配置 */
  genre?: string
  /** 排序值，越小越靠前 */
  order?: number
  /** 是否展示 */
  enabled: boolean
  /** 跳转类型 */
  type: GameType | string
  /** 跳转目标地址或内部路由 */
  target: string
}

/** 游戏分类 */
export interface GameCategory {
  id: string
  name: string
  description?: string
  icon?: string
  order?: number
  games: GameItem[]
}

/** games.json 的完整结构 */
export interface GamesConfig {
  app: AppInfo
  /** 首页类型筛选栏，第一项通常为「全部」 */
  genres?: GenreItem[]
  categories: GameCategory[]
}

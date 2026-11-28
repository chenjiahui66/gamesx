<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { GameCategory, GameItem } from '../../config/types'
import GameCard from '../GameCard/index.vue'

export default defineComponent({
  name: 'CategorySection',
  components: { GameCard },
  props: {
    category: {
      type: Object as () => GameCategory,
      required: true
    },
    // 在网格末尾追加一个「即将更新」占位格
    placeholder: {
      type: Boolean,
      default: false
    },
    // 按类型筛选时隐藏分类标题，避免「数学小游戏」与所选类型不符
    hideHeading: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    // 只展示 enabled 的游戏，并按 order 排序 —— 全部由 JSON 驱动
    const visibleGames = computed<GameItem[]>(() => {
      const games = Array.isArray(props.category.games) ? props.category.games : []
      return games
        .filter((game) => game && game.enabled)
        .slice()
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    })

    return { visibleGames }
  }
})
</script>

<template>
  <view
    v-if="visibleGames.length > 0"
    class="category-section"
    :class="{ 'category-section--filtered': hideHeading }"
  >
    <view v-if="!hideHeading" class="section-heading">
      <view class="heading-mark">
        <view class="heading-icon">{{ category.icon || '🌿' }}</view>
      </view>
      <view class="heading-text">
        <view class="heading-title">{{ category.name }}</view>
        <view v-if="category.description" class="heading-desc">{{ category.description }}</view>
      </view>
    </view>

    <view class="game-grid">
      <GameCard
        v-for="game in visibleGames"
        :key="game.id"
        :game="game"
      />

      <view v-if="placeholder" class="menu-card menu-card--soon" aria-label="新游戏即将上线">
        <view class="soon-icon">🚧</view>
        <view class="soon-name">新游戏即将上线</view>
        <view class="soon-desc">陆续更新中</view>
      </view>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.category-section {
  margin-top: 64px;
}

.category-section--filtered {
  margin-top: 16px;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding: 0 4px;
}

.heading-mark {
  width: 84px;
  height: 84px;
  flex-shrink: 0;
  border-radius: 26px;
  background: linear-gradient(135deg, #fff3d6, #ffe0a3);
  border: 3px solid rgba(255, 159, 67, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(255, 159, 67, 0.18);
  transform: rotate(-6deg);
}

.heading-icon {
  font-size: 46px;
  line-height: 1;
  transform: rotate(6deg);
}

.heading-text {
  flex: 1;
  min-width: 0;
}

.heading-title {
  font-size: 42px;
  font-weight: 900;
  color: #1b3c2a;
  letter-spacing: 1px;
}

.heading-desc {
  margin-top: 6px;
  font-size: 25px;
  color: #6d8b78;
}

/* 紧凑菜单：所有屏幕统一每行 4 个 */
.game-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

/* 「即将更新」占位格 */
.menu-card--soon {
  justify-content: center;
  min-height: 220px;
  padding: 30px 16px 26px;
  border: 3px dashed #b9d8c4;
  border-radius: 28px;
  background: repeating-linear-gradient(45deg, #f4f8f5, #f4f8f5 14px, #edf4ef 14px, #edf4ef 28px);
  box-shadow: none;
  color: #6d8b78;
  cursor: default;
  animation: none;

  &::before,
  &::after {
    display: none;
  }

  &:hover,
  &:active {
    transform: none;
    box-shadow: none;
  }
}

.soon-icon {
  font-size: 76px;
  line-height: 1;
  opacity: 0.85;
}

.soon-name {
  margin-top: 18px;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
}

.soon-desc {
  margin-top: 10px;
  font-size: 21px;
  line-height: 1.3;
  text-align: center;
  opacity: 0.85;
}

/* 平板竖屏：卡片收窄后同步收敛文字与图标 */
@media screen and (min-width: 601px) and (max-width: 900px) {
  .category-section { margin-top: 48px; }
  .section-heading { margin-bottom: 22px; }
  .heading-mark { width: 72px; height: 72px; border-radius: 22px; }
  .heading-icon { font-size: 38px; }
  .heading-title { font-size: 36px; }
  .heading-desc { font-size: 22px; }
  .game-grid { gap: 16px; }
  .menu-card--soon { min-height: 180px; padding: 22px 10px 18px; border-radius: 22px; }
  .soon-icon { font-size: 56px; }
  .soon-name { margin-top: 12px; font-size: 21px; }
  .soon-desc { margin-top: 8px; font-size: 17px; }
}

@media screen and (min-width: 901px) and (max-width: 1100px) {
  .game-grid { gap: 20px; }
  .menu-card--soon { min-height: 200px; padding: 26px 12px 22px; }
  .soon-icon { font-size: 64px; }
  .soon-name { font-size: 23px; }
  .soon-desc { font-size: 19px; }
}

@media screen and (max-width: 600px) {
  .game-grid {
    gap: 14px;
  }

  .menu-card--soon {
    min-height: 200px;
    padding: 26px 8px 20px;
    border-radius: 22px;
  }

  .soon-icon {
    font-size: 64px;
  }

  .soon-name {
    margin-top: 12px;
    font-size: 23px;
  }

  .soon-desc {
    font-size: 18px;
  }
}
</style>

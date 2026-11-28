<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { GameItem } from '../../config/types'
import { navigateToGame } from '../../utils/navigation'

/** 紧凑菜单色板：按游戏 id 匹配，未匹配时用游戏自带 icon */
const THEMES: Record<string, { emoji: string; gradient: string }> = {
  'shape-match': { emoji: '🔷', gradient: 'linear-gradient(135deg, #ff8fb1 0%, #e8558d 100%)' },
  'dinosaur-math': { emoji: '🦖', gradient: 'linear-gradient(135deg, #2fbf71 0%, #0e7c43 100%)' },
  multiplication: { emoji: '✖️', gradient: 'linear-gradient(135deg, #4fb3ec 0%, #1b6fb0 100%)' },
  'number-treasure': { emoji: '💎', gradient: 'linear-gradient(135deg, #ffbe5c 0%, #ee7d16 100%)' },
  'quick-math': { emoji: '⏱️', gradient: 'linear-gradient(135deg, #b58cff 0%, #6d3fd6 100%)' },
  'dino-number-bond': { emoji: '🔢', gradient: 'linear-gradient(135deg, #5ed6a0 0%, #12805b 100%)' },
  'ten-add-sub': { emoji: '⚡', gradient: 'linear-gradient(135deg, #ff8f6b 0%, #e8542e 100%)' },
  'pattern-game': { emoji: '🔀', gradient: 'linear-gradient(135deg, #4fd1c5 0%, #0e8a8a 100%)' },
  'count-game': { emoji: '🍓', gradient: 'linear-gradient(135deg, #ffd166 0%, #f08c00 100%)' },
  'memory-flip': { emoji: '🃏', gradient: 'linear-gradient(135deg, #c084fc 0%, #7c3aed 100%)' },
  'find-different': { emoji: '👀', gradient: 'linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)' }
}

export default defineComponent({
  name: 'GameCard',
  props: {
    game: {
      type: Object as () => GameItem,
      required: true
    }
  },
  setup(props) {
    const theme = computed(() => {
      return (
        THEMES[props.game.id] || {
          emoji: props.game.icon || '🎮',
          gradient: 'linear-gradient(135deg, #2d9cdb 0%, #1f9d55 100%)'
        }
      )
    })

    // 第三方 HTTPS 游戏加一个小外链标记，点击前用户能看出来
    const isExternal = computed(() => /^https:\/\//i.test(props.game.target || ''))

    const handleTap = () => {
      // 所有跳转统一经过 navigation.ts，组件内不写判断逻辑
      navigateToGame(props.game)
    }

    return { theme, isExternal, handleTap }
  }
})
</script>

<template>
  <view
    class="menu-card"
    :style="{ background: theme.gradient }"
    role="button"
    @tap="handleTap"
  >
    <view v-if="game.tag" class="menu-tag">{{ game.tag }}</view>
    <view class="menu-icon">{{ theme.emoji }}</view>
    <view class="menu-name">{{ game.name }}</view>
    <view v-if="isExternal" class="menu-external" aria-hidden="true">↗</view>
  </view>
</template>

<style lang="scss" scoped>
.menu-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  padding: 30px 16px 26px;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 12px 26px rgba(20, 90, 50, 0.18);
  color: #fff;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
  animation: dino-pop 0.5s ease both;

  &::before {
    content: '';
    position: absolute;
    top: -60px;
    right: -50px;
    width: 180px;
    height: 180px;
    border-radius: 50%;
    border: 3px solid rgba(255, 255, 255, 0.18);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -70px;
    left: -40px;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
  }

  &:hover,
  &:active {
    transform: translateY(-6px);
    box-shadow: 0 20px 36px rgba(20, 90, 50, 0.28);
  }
}

.menu-icon {
  position: relative;
  z-index: 1;
  font-size: 76px;
  line-height: 1;
  filter: drop-shadow(0 8px 10px rgba(0, 0, 0, 0.18));
}

.menu-name {
  position: relative;
  z-index: 1;
  margin-top: 18px;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
  word-break: break-word;
}

.menu-tag {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  font-size: 18px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.95);
  background: rgba(255, 255, 255, 0.2);
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 4px 14px;
  border-radius: 999px;
}

.menu-external {
  position: absolute;
  right: 16px;
  bottom: 14px;
  z-index: 2;
  font-size: 22px;
  opacity: 0.8;
}

/* 平板竖屏：158~171px 宽的卡片需要更小的图标与文字 */
@media screen and (min-width: 601px) and (max-width: 900px) {
  .menu-card { min-height: 180px; padding: 22px 10px 18px; border-radius: 22px; }
  .menu-icon { font-size: 56px; }
  .menu-name { margin-top: 12px; font-size: 21px; }
  .menu-tag { font-size: 15px; top: 10px; left: 10px; padding: 3px 10px; }
  .menu-external { right: 10px; bottom: 10px; font-size: 18px; }
}

@media screen and (min-width: 901px) and (max-width: 1100px) {
  .menu-card { min-height: 200px; padding: 26px 12px 22px; }
  .menu-icon { font-size: 64px; }
  .menu-name { margin-top: 14px; font-size: 23px; }
  .menu-tag { font-size: 16px; }
}

@media screen and (max-width: 600px) {
  .menu-card {
    min-height: 200px;
    padding: 26px 8px 20px;
    border-radius: 22px;
  }

  .menu-icon {
    font-size: 64px;
  }

  .menu-name {
    font-size: 23px;
    margin-top: 12px;
  }

  .menu-tag {
    font-size: 16px;
    top: 8px;
    left: 8px;
    padding: 2px 10px;
  }

  .menu-external {
    right: 10px;
    bottom: 10px;
    font-size: 18px;
  }
}
</style>

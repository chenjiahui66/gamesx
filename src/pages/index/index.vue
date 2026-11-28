<script lang="ts">
import { defineComponent, computed, ref } from 'vue'
import gamesConfig from '../../config/games.json'
import type { GamesConfig, GameCategory, GenreItem, AppInfo } from '../../config/types'
import CategorySection from '../../components/CategorySection/index.vue'

const config = gamesConfig as unknown as GamesConfig

export default defineComponent({
  name: 'IndexPage',
  components: { CategorySection },
  setup() {
    const app = config.app as AppInfo

    const logoFailed = ref(false)
    const bannerFailed = ref(false)

    // 类型筛选栏：配置里的第一项即「全部」
    const genres = computed<GenreItem[]>(() => config.genres || [])
    const activeGenre = ref('all')

    const selectGenre = (id: string) => {
      activeGenre.value = id
    }

    // 分类按 order 排序，并过滤掉没有任何可见游戏的分类
    const categories = computed<GameCategory[]>(() => {
      return (config.categories || [])
        .filter((category) =>
          Array.isArray(category.games) && category.games.some((game) => game && game.enabled)
        )
        .slice()
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
    })

    // 按当前类型过滤游戏；「全部」时展示所有
    const filteredCategories = computed<GameCategory[]>(() => {
      return categories.value
        .map((category) => ({
          ...category,
          games: category.games.filter(
            (game) =>
              game &&
              game.enabled &&
              (activeGenre.value === 'all' || game.genre === activeGenre.value)
          )
        }))
        .filter((category) => category.games.length > 0)
    })

    const scrollToGames = () => {
      // 仅 H5：平滑滚动到游戏列表
      // #ifdef H5
      const el = document.getElementById('games')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // #endif
    }

    return {
      app,
      genres,
      activeGenre,
      filteredCategories,
      selectGenre,
      logoFailed,
      bannerFailed,
      scrollToGames
    }
  }
})
</script>

<template>
  <view class="home-page">
    <!-- ===== 背景装饰：史前森林 / 火山 / 云朵 ===== -->
    <view class="bg-scenery" aria-hidden="true">
      <view class="sun"></view>
      <view class="cloud cloud-a">☁️</view>
      <view class="cloud cloud-b">☁️</view>
      <view class="cloud cloud-c">☁️</view>
      <view class="mountain mountain-back"></view>
      <view class="mountain mountain-front"></view>
      <view class="volcano">🌋</view>
      <view class="tree tree-a">🌴</view>
      <view class="tree tree-b">🌳</view>
      <view class="fern fern-a">🌿</view>
      <view class="fern fern-b">🍃</view>
    </view>

    <view class="container">
      <!-- ===== 顶部品牌区 ===== -->
      <header class="brand">
        <view class="brand-left">
          <view class="logo-wrap">
            <image
              v-if="app.logo && !logoFailed"
              class="logo-image"
              :src="app.logo"
              mode="aspectFit"
              @error="logoFailed = true"
            />
            <view v-else class="logo-fallback">🦕</view>
          </view>
          <view class="brand-copy">
            <view class="brand-name">{{ app.name }}</view>
            <view class="brand-subtitle">{{ app.subtitle }}</view>
          </view>
        </view>
        <view class="brand-badge">🏆 数学小勇士</view>
      </header>

      <!-- ===== 主题 Banner ===== -->
      <section class="hero">
        <image
          v-if="app.banner && !bannerFailed"
          class="hero-image"
          :src="app.banner"
          mode="aspectFill"
          @error="bannerFailed = true"
        />
        <view v-else class="hero-scene" aria-hidden="true">
          <view class="scene-sun">☀️</view>
          <view class="scene-volcano">🌋</view>
          <view class="scene-tree tree-left">🌴</view>
          <view class="scene-tree tree-right">🌳</view>
          <view class="scene-hill"></view>
        </view>

        <view class="hero-content">
          <view class="hero-kicker">🦖 欢迎来到史前数学世界</view>
          <view class="hero-title">
            打败数学怪兽<br />
            成为恐龙岛勇士！
          </view>
          <view class="hero-desc">
            边玩边学，快乐成长，每天都有新发现
          </view>
          <view class="hero-cta" @tap="scrollToGames">
            <view class="cta-text">开始探险</view>
            <view class="cta-arrow">↓</view>
          </view>
        </view>

        <view class="hero-mascot" aria-hidden="true">🦕</view>
        <view class="hero-egg egg-a" aria-hidden="true">🥚</view>
        <view class="hero-egg egg-b" aria-hidden="true">🥚</view>
      </section>

      <!-- ===== 游戏分类列表 ===== -->
      <main id="games" class="content">
        <view class="content-title">
          <view class="title-spark">✨</view>
          <view class="title-text">选择你的冒险</view>
          <view class="title-spark">✨</view>
        </view>
        <view class="title-underline"></view>

        <!-- ===== 类型切换 ===== -->
        <view class="genre-tabs" role="tablist">
          <view
            v-for="genre in genres"
            :key="genre.id"
            class="genre-tab"
            :class="{ 'genre-tab--active': activeGenre === genre.id }"
            role="tab"
            :aria-selected="activeGenre === genre.id"
            @tap="selectGenre(genre.id)"
          >
            <view v-if="genre.icon" class="genre-tab-icon">{{ genre.icon }}</view>
            <view class="genre-tab-name">{{ genre.name }}</view>
          </view>
        </view>

        <CategorySection
          v-for="(category, idx) in filteredCategories"
          :key="category.id"
          :category="category"
          :hide-heading="activeGenre !== 'all'"
          :placeholder="idx === filteredCategories.length - 1 && activeGenre === 'all'"
        />
      </main>

      <!-- ===== 页脚 ===== -->
      <footer class="footer">
        <view class="footer-dino">🦕</view>
        <view class="footer-title">恐龙数学冒险岛</view>
        <view class="footer-desc">
          让每一个孩子在冒险中爱上数学 · 适合 4～10 岁儿童
        </view>
        <view class="footer-copy">© 2026 恐龙数学冒险岛 · 快乐学习，健康成长</view>
      </footer>
    </view>
  </view>
</template>

<style lang="scss" scoped>
.home-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  background: linear-gradient(180deg, #d7f2ff 0%, #eafaf1 38%, #dff3dd 100%);
  padding-bottom: 60px;
}

/* ===== 背景装饰 ===== */
.bg-scenery {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1400px;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.sun {
  position: absolute;
  top: -120px;
  right: -60px;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 226, 120, 0.9) 0%, rgba(255, 211, 42, 0.35) 55%, transparent 72%);
  filter: blur(2px);
}

.cloud {
  position: absolute;
  font-size: 100px;
  opacity: 0.75;
  filter: blur(1px);
  animation: dino-float 7s ease-in-out infinite;

  &.cloud-a { top: 140px; left: 6%; }
  &.cloud-b { top: 320px; right: 10%; font-size: 76px; animation-delay: 1.5s; }
  &.cloud-c { top: 520px; left: 22%; font-size: 60px; animation-delay: 3s; }
}

.mountain {
  position: absolute;
  bottom: 0;
  width: 70%;
  height: 420px;
  clip-path: polygon(0% 100%, 28% 32%, 48% 68%, 70% 12%, 100% 100%);

  &.mountain-back {
    right: -10%;
    background: linear-gradient(180deg, rgba(126, 176, 148, 0.35), rgba(126, 176, 148, 0.05));
  }

  &.mountain-front {
    left: -12%;
    height: 320px;
    background: linear-gradient(180deg, rgba(95, 160, 120, 0.3), rgba(95, 160, 120, 0.02));
  }
}

.volcano {
  position: absolute;
  right: 3%;
  bottom: 120px;
  font-size: 180px;
  opacity: 0.22;
  filter: grayscale(0.2);
}

.tree {
  position: absolute;
  font-size: 130px;
  opacity: 0.28;

  &.tree-a { left: -3%; bottom: 60px; }
  &.tree-b { right: 12%; bottom: 210px; font-size: 90px; }
}

.fern {
  position: absolute;
  font-size: 80px;
  opacity: 0.3;

  &.fern-a { left: 8%; top: 620px; transform: rotate(-20deg); }
  &.fern-b { right: 6%; top: 760px; transform: rotate(25deg); }
}

/* ===== 内容容器 ===== */
.container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 32px;
}

/* ===== 品牌区 ===== */
.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 44px 0 40px;
}

.brand-left {
  display: flex;
  align-items: center;
  gap: 22px;
  min-width: 0;
}

.logo-wrap {
  width: 108px;
  height: 108px;
  flex-shrink: 0;
  border-radius: 32px;
  background: linear-gradient(135deg, #ffffff, #eafaf1);
  border: 4px solid #fff;
  box-shadow: 0 10px 24px rgba(31, 157, 85, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transform: rotate(-5deg);
  animation: dino-bob 4s ease-in-out infinite;
}

.logo-image {
  width: 100%;
  height: 100%;
}

.logo-fallback {
  font-size: 66px;
  line-height: 1;
}

.brand-copy {
  min-width: 0;
}

.brand-name {
  font-size: 46px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #145a32;
  text-shadow: 0 3px 0 rgba(255, 255, 255, 0.8);
  line-height: 1.2;
}

.brand-subtitle {
  margin-top: 8px;
  font-size: 26px;
  color: #4f8c69;
  font-weight: 600;
}

.brand-badge {
  flex-shrink: 0;
  background: linear-gradient(135deg, #ffd32a, #ff9f43);
  color: #7a3b06;
  font-size: 24px;
  font-weight: 800;
  padding: 14px 24px;
  border-radius: 999px;
  box-shadow: 0 6px 14px rgba(255, 159, 67, 0.3);
  transform: rotate(4deg);
}

/* ===== Banner ===== */
.hero {
  position: relative;
  border-radius: 44px;
  overflow: hidden;
  min-height: 520px;
  background: linear-gradient(135deg, #1f9d55 0%, #159150 45%, #2d9cdb 100%);
  box-shadow: 0 24px 50px rgba(21, 145, 80, 0.28);
  border: 5px solid rgba(255, 255, 255, 0.85);
}

.hero-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.85;
}

.hero-scene {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(180deg, #7fd4ff 0%, #bfe9c9 62%, #6cc08a 100%);
}

.scene-sun {
  position: absolute;
  top: 24px;
  right: 60px;
  font-size: 110px;
  filter: drop-shadow(0 0 20px rgba(255, 226, 120, 0.9));
  animation: dino-float 5s ease-in-out infinite;
}

.scene-volcano {
  position: absolute;
  right: 18%;
  bottom: 90px;
  font-size: 200px;
  opacity: 0.85;
}

.scene-tree {
  position: absolute;
  bottom: 40px;
  font-size: 150px;

  &.tree-left { left: -20px; }
  &.tree-right { left: 34%; bottom: 20px; font-size: 100px; }
}

.scene-hill {
  position: absolute;
  bottom: -60px;
  left: -10%;
  width: 120%;
  height: 180px;
  border-radius: 50% 50% 0 0;
  background: rgba(31, 157, 85, 0.55);
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 64px 56px;
  max-width: 66%;
}

.hero-kicker {
  display: inline-block;
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(6px);
  border: 2px solid rgba(255, 255, 255, 0.35);
  color: #fff;
  font-size: 25px;
  font-weight: 700;
  padding: 12px 26px;
  border-radius: 999px;
}

.hero-title {
  margin-top: 26px;
  font-size: 68px;
  font-weight: 900;
  line-height: 1.28;
  color: #fff;
  letter-spacing: 2px;
  text-shadow: 0 6px 0 rgba(20, 90, 50, 0.35), 0 10px 22px rgba(0, 0, 0, 0.18);
}

.hero-desc {
  margin-top: 22px;
  font-size: 29px;
  color: rgba(255, 255, 255, 0.95);
  font-weight: 600;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.hero-cta {
  margin-top: 36px;
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 20px 42px;
  background: linear-gradient(135deg, #ffd32a, #ff9f43);
  color: #7a3b06;
  border-radius: 999px;
  box-shadow: 0 12px 26px rgba(255, 159, 67, 0.42);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover,
  &:active {
    transform: translateY(-4px) scale(1.03);
    box-shadow: 0 18px 34px rgba(255, 159, 67, 0.5);
  }
}

.cta-text {
  font-size: 30px;
  font-weight: 900;
  letter-spacing: 2px;
}

.cta-arrow {
  font-size: 32px;
  font-weight: 900;
}

.hero-mascot {
  position: absolute;
  right: 7%;
  bottom: 34px;
  font-size: 230px;
  line-height: 1;
  z-index: 2;
  filter: drop-shadow(0 16px 20px rgba(0, 0, 0, 0.25));
  animation: dino-bob 3.6s ease-in-out infinite;
}

.hero-egg {
  position: absolute;
  font-size: 66px;
  z-index: 2;

  &.egg-a { right: 32%; bottom: 60px; transform: rotate(-18deg); animation: dino-float 4.5s ease-in-out infinite; }
  &.egg-b { right: 3%; top: 90px; font-size: 46px; transform: rotate(16deg); animation: dino-float 5.5s ease-in-out infinite 1s; }
}

/* ===== 内容标题 ===== */
.content {
  margin-top: 20px;
}

.content-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 56px;
}

.title-spark {
  font-size: 44px;
  animation: dino-float 3s ease-in-out infinite;
}

.title-text {
  font-size: 52px;
  font-weight: 900;
  color: #145a32;
  letter-spacing: 3px;
}

.title-underline {
  width: 160px;
  height: 8px;
  margin: 16px auto 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #ffd32a, #ff9f43, #1f9d55);
}

/* ===== 类型切换 ===== */
.genre-tabs {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 30px;
  padding: 4px 4px 12px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.genre-tabs::-webkit-scrollbar {
  display: none;
}

.genre-tab {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 999px;
  background: #fff;
  border: 2px solid rgba(31, 157, 85, 0.14);
  box-shadow: 0 6px 14px rgba(31, 157, 85, 0.1);
  color: #4f8c69;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  &:active {
    transform: scale(0.95);
  }
}

.genre-tab--active {
  background: linear-gradient(135deg, #2fbf71, #0e7c43);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 18px rgba(31, 157, 85, 0.28);
}

.genre-tab-icon {
  font-size: 26px;
  line-height: 1;
}

.genre-tab-name {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.2;
}

/* ===== 页脚 ===== */
.footer {
  margin-top: 90px;
  text-align: center;
  padding: 50px 24px 20px;
  border-top: 2px dashed rgba(31, 157, 85, 0.22);
}

.footer-dino {
  font-size: 72px;
  animation: dino-bob 4s ease-in-out infinite;
}

.footer-title {
  margin-top: 12px;
  font-size: 34px;
  font-weight: 900;
  color: #145a32;
}

.footer-desc {
  margin-top: 12px;
  font-size: 25px;
  color: #5a7a68;
}

.footer-copy {
  margin-top: 24px;
  font-size: 21px;
  color: #94ad9d;
}

/* ===== 手机端适配 ===== */
@media screen and (max-width: 600px) {
  .container { padding: 0 24px; }
  .brand { padding: 28px 0 26px; }
  .logo-wrap { width: 84px; height: 84px; border-radius: 24px; }
  .logo-fallback { font-size: 52px; }
  .brand-name { font-size: 34px; letter-spacing: 1px; }
  .brand-subtitle { font-size: 21px; }
  .brand-badge { display: none; }

  .hero { min-height: 460px; border-radius: 34px; }
  .hero-content { padding: 40px 34px; max-width: 100%; }
  .hero-kicker { font-size: 20px; padding: 10px 18px; }
  .hero-title { font-size: 46px; line-height: 1.3; }
  .hero-desc { font-size: 23px; }
  .hero-cta { padding: 16px 32px; margin-top: 28px; }
  .cta-text { font-size: 26px; }
  .hero-mascot { font-size: 130px; right: 2%; bottom: 18px; }
  .hero-egg { display: none; }
  .scene-volcano { font-size: 110px; right: 4%; bottom: 60px; }
  .scene-tree { font-size: 90px; }
  .scene-sun { font-size: 70px; right: 20px; }

  .content-title { margin-top: 44px; gap: 12px; }
  .title-text { font-size: 38px; }
  .title-spark { font-size: 30px; }

  .genre-tabs { gap: 10px; margin-top: 22px; }
  .genre-tab { gap: 6px; padding: 9px 16px; border-width: 1px; }
  .genre-tab-icon { font-size: 19px; }
  .genre-tab-name { font-size: 18px; }

  .footer { margin-top: 64px; }
  .footer-title { font-size: 28px; }
  .footer-desc { font-size: 21px; }
  .footer-copy { font-size: 18px; }
}

/* ===== 平板竖屏（601~900px）=====
   根字号在平板已封顶 40px，设计稿 px 会 1:1 变成 CSS 像素，
   因此这里按实际 CSS 像素重新收敛 Banner 与菜单比例。 */
@media screen and (min-width: 601px) and (max-width: 900px) {
  .container { padding: 0 28px; }
  .brand { padding: 32px 0 28px; }
  .logo-wrap { width: 92px; height: 92px; border-radius: 26px; }
  .logo-fallback { font-size: 56px; }
  .brand-name { font-size: 40px; }
  .brand-subtitle { font-size: 23px; }
  .brand-badge { font-size: 21px; padding: 11px 18px; }

  .hero { min-height: 500px; border-radius: 36px; }
  .hero-content { padding: 44px 38px; max-width: 78%; }
  .hero-kicker { font-size: 20px; padding: 10px 18px; }
  .hero-title { margin-top: 18px; font-size: 42px; letter-spacing: 1px; }
  .hero-desc { margin-top: 16px; font-size: 21px; }
  .hero-cta { margin-top: 24px; padding: 16px 32px; gap: 14px; }
  .cta-text { font-size: 24px; }
  .cta-arrow { font-size: 26px; }
  .hero-mascot { font-size: 150px; right: 3%; bottom: 20px; }
  .hero-egg { display: none; }
  .scene-volcano { font-size: 130px; right: 6%; bottom: 60px; }
  .scene-tree { font-size: 100px; }
  .scene-sun { font-size: 80px; right: 30px; }

  .content-title { margin-top: 44px; }
  .title-text { font-size: 44px; }
  .title-spark { font-size: 36px; }

  .genre-tabs { gap: 10px; margin-top: 24px; }
  .genre-tab { padding: 9px 16px; gap: 7px; }
  .genre-tab-icon { font-size: 19px; }
  .genre-tab-name { font-size: 19px; }

  .footer { margin-top: 64px; padding: 38px 20px 16px; }
}

/* ===== 平板横屏 / 小桌面（901~1100px）===== */
@media screen and (min-width: 901px) and (max-width: 1100px) {
  .hero { min-height: 520px; }
  .hero-content { padding: 50px 46px; max-width: 74%; }
  .hero-kicker { font-size: 22px; }
  .hero-title { font-size: 50px; }
  .hero-desc { font-size: 24px; }
  .hero-mascot { font-size: 180px; }
  .scene-volcano { font-size: 160px; }
  .content-title { margin-top: 48px; }
  .genre-tab { padding: 10px 18px; }
}

/* 超窄屏 */
@media screen and (max-width: 360px) {
  .brand-name { font-size: 30px; }
  .hero-title { font-size: 40px; }
}
</style>

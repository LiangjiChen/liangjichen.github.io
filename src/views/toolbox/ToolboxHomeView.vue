<template>
  <div class="page">
    <div class="page-head">
      <p class="page-kicker">Toolbox</p>
      <h1 class="page-title">工具箱</h1>
      <p class="page-desc">在线工具与常用网络资源，集中放在这里，随时取用。</p>
    </div>

    <section class="section">
      <div class="section-head">
        <h2 class="section-title">在线工具</h2>
        <span class="section-note">打开即用，无需安装</span>
      </div>

      <div class="tool-grid">
        <a
          class="tool-card"
          href="https://liangji-tool.traesite.cn/"
          target="_blank"
          rel="noopener"
        >
          <div class="tool-topline">
            <span class="tool-category">Online Tool</span>
            <span class="tool-arrow" aria-hidden="true">↗</span>
          </div>
          <h2 class="tool-name">Mandalorians Home</h2>
          <p class="tool-desc">在线工具站点，在浏览器里直接使用，无需下载或安装。</p>
          <div class="tool-tags">
            <span class="tool-tag">在线工具</span>
          </div>
        </a>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2 class="section-title">网络资源</h2>
        <span class="section-note">开发文档、检索与效率站点</span>
      </div>

      <div class="tool-grid">
        <RouterLink class="tool-card" to="/toolbox/resources">
          <div class="tool-topline">
            <span class="tool-category">Resources</span>
            <span class="tool-arrow" aria-hidden="true">→</span>
          </div>
          <h2 class="tool-name">网络资源清单</h2>
          <p class="tool-desc">
            按开发与调试、文档与学习、运维与部署、效率与设计分类整理的常用站点。
          </p>
          <div class="tool-tags">
            <span class="tool-tag">文档</span>
            <span class="tool-tag">检索</span>
            <span class="tool-tag">效率</span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

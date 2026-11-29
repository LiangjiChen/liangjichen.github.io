<script setup>
import { onMounted, ref } from 'vue'
import { fetchLife } from '../../api/life'

const sections = ref([])
const error = ref('')

onMounted(async () => {
  try {
    sections.value = await fetchLife()
  } catch (err) {
    error.value = err.message
  }
})
</script>

<template>
  <div class="page">
    <div class="page-head">
      <p class="page-kicker">Life</p>
      <h1 class="page-title">生活</h1>
      <p class="page-desc">工作之外的阅读、旅行、影视、动漫与游戏记录。</p>
    </div>

    <p v-if="error" class="state state-error">生活记录加载失败：{{ error }}</p>
    <p v-else-if="!sections.length" class="state">加载中…</p>

    <template v-else>
      <section v-for="section in sections" :key="section.id" class="section">
        <div class="section-head">
          <h2 class="section-title">{{ section.title }}</h2>
          <span class="section-note">{{ section.note }}</span>
        </div>

        <div v-if="section.items.length" class="tool-grid">
          <RouterLink
            v-for="item in section.items"
            :key="item.slug"
            class="tool-card"
            :to="`/life/${section.id}/${item.slug}`"
          >
            <div class="tool-topline">
              <span class="tool-category">{{ section.kicker }}</span>
              <span v-if="item.meta" class="life-meta">{{ item.meta }}</span>
              <span v-else class="tool-arrow" aria-hidden="true">→</span>
            </div>
            <h3 class="tool-name">{{ item.title }}</h3>
            <p v-if="item.description" class="tool-desc">{{ item.description }}</p>
            <div v-if="item.tags && item.tags.length" class="tool-tags">
              <span v-for="tag in item.tags" :key="tag" class="tool-tag">{{ tag }}</span>
            </div>
          </RouterLink>
        </div>

        <p v-else class="state">{{ section.emptyText }}</p>
      </section>
    </template>
  </div>
</template>

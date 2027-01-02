<script setup>
import { onMounted, ref } from 'vue'
import { fetchLife } from '../../api/life'

const sections = ref([])
const error = ref('')

function seriesOf(section) {
  return (section.series || [])
    .map((group) => {
      const books = (group.items || [])
        .map((slug) => section.items.find((item) => item.slug === slug))
        .filter(Boolean)
      return { ...group, books }
    })
    .filter((group) => group.books.length)
}

function standaloneItems(section) {
  const grouped = new Set()
  seriesOf(section).forEach((group) => {
    group.books.forEach((book) => grouped.add(book.slug))
  })
  return section.items.filter((item) => !grouped.has(item.slug))
}

function hasContent(section) {
  return section.items.length > 0 || seriesOf(section).length > 0
}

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

        <div v-if="seriesOf(section).length" class="series-list">
          <article v-for="group in seriesOf(section)" :key="group.id" class="series-block">
            <header class="series-head">
              <div>
                <p class="series-kicker">{{ group.kicker || section.kicker }} · 系列</p>
                <h3 class="series-title">{{ group.title }}</h3>
                <p v-if="group.description" class="series-desc">{{ group.description }}</p>
              </div>
              <span class="series-count">共 {{ group.books.length }} 本</span>
            </header>

            <div class="series-books">
              <RouterLink
                v-for="(book, index) in group.books"
                :key="book.slug"
                class="series-book"
                :to="`/life/${section.id}/${book.slug}`"
              >
                <div class="tool-topline">
                  <span class="tool-category">第 {{ index + 1 }} 本</span>
                  <span v-if="book.meta" class="life-meta">{{ book.meta }}</span>
                  <span v-else class="tool-arrow" aria-hidden="true">→</span>
                </div>
                <h4 class="series-book-title">{{ book.title }}</h4>
                <p v-if="book.description" class="tool-desc">{{ book.description }}</p>
                <div v-if="book.tags && book.tags.length" class="tool-tags">
                  <span v-for="tag in book.tags" :key="tag" class="tool-tag">{{ tag }}</span>
                </div>
              </RouterLink>
            </div>
          </article>
        </div>

        <div v-if="standaloneItems(section).length" class="tool-grid">
          <RouterLink
            v-for="item in standaloneItems(section)"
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

        <p v-if="!hasContent(section)" class="state">{{ section.emptyText }}</p>
      </section>
    </template>
  </div>
</template>

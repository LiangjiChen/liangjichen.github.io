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

function gridEntries(section) {
  const grouped = new Set()
  const seriesEntries = seriesOf(section).map((group) => {
    group.books.forEach((book) => grouped.add(book.slug))
    return {
      key: `series-${group.id}`,
      title: group.title,
      meta: group.meta,
      description: group.description,
      tags: group.tags,
      to: `/life/${section.id}/${group.books[0].slug}`
    }
  })
  const itemEntries = section.items
    .filter((item) => !grouped.has(item.slug))
    .map((item) => ({
      key: item.slug,
      title: item.title,
      meta: item.meta,
      description: item.description,
      tags: item.tags,
      to: `/life/${section.id}/${item.slug}`
    }))
  return [...seriesEntries, ...itemEntries]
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

        <div v-if="gridEntries(section).length" class="tool-grid">
          <RouterLink
            v-for="entry in gridEntries(section)"
            :key="entry.key"
            class="tool-card"
            :to="entry.to"
          >
            <div class="tool-topline">
              <span class="tool-category">{{ section.kicker }}</span>
              <span v-if="entry.meta" class="life-meta">{{ entry.meta }}</span>
              <span v-else class="tool-arrow" aria-hidden="true">→</span>
            </div>
            <h3 class="tool-name">{{ entry.title }}</h3>
            <p v-if="entry.description" class="tool-desc">{{ entry.description }}</p>
            <div v-if="entry.tags && entry.tags.length" class="tool-tags">
              <span v-for="tag in entry.tags" :key="tag" class="tool-tag">{{ tag }}</span>
            </div>
          </RouterLink>
        </div>

        <p v-else class="state">{{ section.emptyText }}</p>
      </section>
    </template>
  </div>
</template>

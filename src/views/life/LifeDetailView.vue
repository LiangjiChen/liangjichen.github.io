<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { fetchLife } from '../../api/life'
import { setPageMeta } from '../../utils/meta'

const route = useRoute()
const section = ref(null)
const item = ref(null)
const error = ref('')

const html = computed(() => (item.value?.content ? marked.parse(item.value.content) : ''))

const activeSeries = computed(() => {
  if (!section.value || !item.value) return null
  const target = item.value.slug
  for (const group of section.value.series || []) {
    const books = (group.items || [])
      .map((slug) => section.value.items.find((entry) => entry.slug === slug))
      .filter(Boolean)
    const currentIndex = books.findIndex((entry) => entry.slug === target)
    if (currentIndex === -1) continue
    return { ...group, books, currentIndex }
  }
  return null
})

watch(
  () => [route.params.sectionId, route.params.slug],
  async () => {
    error.value = ''
    item.value = null
    try {
      const sections = await fetchLife()
      const matched = sections.find((s) => s.id === route.params.sectionId) || null
      section.value = matched
      item.value = matched?.items.find((i) => i.slug === route.params.slug) || null
      if (!item.value) {
        error.value = '没有找到这条记录'
        setPageMeta('记录未找到', '这条生活记录可能已被移动或删除。')
      } else {
        setPageMeta(item.value.title, item.value.description || item.value.meta)
      }
    } catch (err) {
      error.value = err.message
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="page">
    <div class="page-head">
      <RouterLink to="/life" class="back-link">← 返回生活</RouterLink>
      <p v-if="section" class="page-kicker">{{ section.kicker }}</p>
      <h1 class="page-title">{{ item ? item.title : '生活' }}</h1>
      <p v-if="item && item.meta" class="page-desc">{{ item.meta }}</p>
    </div>

    <p v-if="error" class="state state-error">{{ error }}</p>
    <p v-else-if="!item" class="state">加载中…</p>

    <template v-else>
      <nav v-if="activeSeries" class="series-nav" aria-label="系列书目">
        <div class="series-nav-head">
          <div>
            <p class="series-nav-kicker">{{ activeSeries.kicker || section.kicker }} · 系列</p>
            <h2 class="series-nav-title">{{ activeSeries.title }}</h2>
          </div>
          <span class="series-nav-count">
            第 {{ activeSeries.currentIndex + 1 }} / {{ activeSeries.books.length }} 本
          </span>
        </div>
        <ol class="series-nav-list">
          <li v-for="(book, index) in activeSeries.books" :key="book.slug">
            <RouterLink
              class="series-nav-item"
              :class="{ 'is-current': book.slug === item.slug }"
              :to="`/life/${section.id}/${book.slug}`"
              :aria-current="book.slug === item.slug ? 'page' : undefined"
            >
              <span class="series-nav-order">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="series-nav-body">
                <span class="series-nav-name">{{ book.title }}</span>
                <span v-if="book.meta" class="series-nav-meta">{{ book.meta }}</span>
              </span>
              <span v-if="book.slug === item.slug" class="series-nav-flag">当前阅读</span>
              <span v-else class="tool-arrow" aria-hidden="true">→</span>
            </RouterLink>
          </li>
        </ol>
      </nav>

      <div v-if="html" class="prose" v-html="html"></div>
      <section v-else class="section">
        <p class="state">详情内容待添加</p>
      </section>

      <section v-if="item.embed" class="embed">
        <div class="embed-head">
          <span class="embed-title">在线内容</span>
          <a class="embed-link" :href="item.embed" target="_blank" rel="noopener">新窗口打开 ↗</a>
        </div>
        <iframe
          class="embed-frame"
          :src="item.embed"
          :title="item.title"
          loading="lazy"
          referrerpolicy="no-referrer"
        ></iframe>
      </section>
    </template>
  </div>
</template>

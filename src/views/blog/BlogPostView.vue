<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { fetchPost } from '../../api/blog'
import { formatDate } from '../../utils/date'
import { setPageMeta } from '../../utils/meta'

const route = useRoute()
const post = ref(null)
const error = ref('')

const html = computed(() => (post.value ? marked.parse(post.value.content) : ''))

watch(
  () => route.params.slug,
  async (slug) => {
    post.value = null
    error.value = ''
    try {
      post.value = await fetchPost(slug)
      setPageMeta(post.value.title, post.value.summary)
    } catch (err) {
      error.value = err.message
      setPageMeta('文章未找到', '这篇文章可能已被移动或删除。')
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="page">
    <div v-if="error" class="state-block">
      <p class="state state-error">文章加载失败：{{ error }}</p>
      <RouterLink to="/blog" class="back-link">← 返回博客列表</RouterLink>
    </div>
    <p v-else-if="!post" class="state">加载中…</p>

    <article v-else class="article">
      <header class="article-header">
        <p class="page-kicker">Blog</p>
        <h1 class="article-title">{{ post.title }}</h1>
        <p v-if="post.subtitle" class="article-subtitle">{{ post.subtitle }}</p>
        <div class="article-meta">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span aria-hidden="true">·</span>
          <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <p class="article-summary">{{ post.summary }}</p>
        <a
          v-if="post.slug === 'agile-pig-and-chicken-story'"
          class="btn btn-primary interactive-link"
          href="/interactive/scrum-pigs-and-chickens.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          打开互动版 <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div class="prose" v-html="html"></div>

      <a
        v-if="post.cta"
        class="btn btn-primary article-cta"
        :href="post.cta.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ post.cta.label }} <span aria-hidden="true">↗</span>
      </a>

      <RouterLink to="/blog" class="back-link">← 返回博客列表</RouterLink>
    </article>
  </div>
</template>

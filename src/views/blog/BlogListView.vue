<script setup>
import { computed, onMounted, ref } from 'vue'
import { fetchPosts } from '../../api/blog'
import { formatDate } from '../../utils/date'

const posts = ref([])
const error = ref('')

const sortedPosts = computed(() =>
  [...posts.value].sort((a, b) => b.date.localeCompare(a.date))
)

onMounted(async () => {
  try {
    posts.value = await fetchPosts()
  } catch (err) {
    error.value = err.message
  }
})
</script>

<template>
  <div class="page">
    <div class="page-head">
      <p class="page-kicker">Blog</p>
      <h1 class="page-title">博客</h1>
      <p class="page-desc">记录 AI 实践、软件工程、个人思考与生活观察。</p>
    </div>

    <p v-if="error" class="state state-error">博客加载失败：{{ error }}</p>
    <p v-else-if="!posts.length" class="state">加载中…</p>

    <div v-else class="post-list">
      <RouterLink
        v-for="post in sortedPosts"
        :key="post.slug"
        :to="`/blog/${post.slug}`"
        class="post-item"
      >
        <time class="post-date" :datetime="post.date">{{ formatDate(post.date) }}</time>
        <div>
          <h2 class="post-title">{{ post.title }}</h2>
          <p class="post-summary">{{ post.summary }}</p>
          <div class="post-meta">
            <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

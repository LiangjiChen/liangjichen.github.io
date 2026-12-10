<script setup>
import { computed, onMounted, ref } from 'vue'
import { fetchProfile } from '../../api/intro'
import { fetchPosts } from '../../api/blog'

const profile = ref(null)
const error = ref('')
const posts = ref([])

const latestPosts = computed(() =>
  [...posts.value].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2)
)

const formatDate = (value) =>
  new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(value))

onMounted(async () => {
  try {
    profile.value = await fetchProfile()
  } catch (err) {
    error.value = err.message
  }
})

onMounted(async () => {
  try {
    posts.value = await fetchPosts()
  } catch {
    posts.value = []
  }
})
</script>

<template>
  <div class="page">
    <p v-if="error" class="state state-error">
      个人介绍加载失败：{{ error }}，请稍后重试。
    </p>
    <p v-else-if="!profile" class="state">加载中…</p>

    <template v-else>
      <section class="hero">
        <div>
          <h1 class="hero-title">{{ profile.name }}</h1>
          <p class="hero-role">{{ profile.title }}</p>
          <p class="hero-tagline">{{ profile.tagline }}</p>
          <div class="hero-actions">
            <RouterLink class="btn btn-primary" to="/about">了解我</RouterLink>
            <RouterLink class="btn btn-ghost" to="/blog">阅读博客</RouterLink>
          </div>
        </div>
        <div class="hero-photo">
          <img :src="profile.avatar" :alt="`${profile.name}的头像`" />
        </div>
      </section>

      <section id="about" class="section">
        <div class="section-head">
          <h2 class="section-title">关于我</h2>
          <RouterLink to="/about" class="section-note">完整介绍 →</RouterLink>
        </div>
        <div class="bio">
          <p v-for="paragraph in profile.bio" :key="paragraph">{{ paragraph }}</p>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">技术方向</h2>
        </div>
        <div class="skill-groups">
          <div v-for="group in profile.skills" :key="group.group" class="skill-group">
            <h3>{{ group.group }}</h3>
            <div class="chips">
              <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">关注领域</h2>
        </div>
        <div class="focus-grid">
          <article v-for="item in profile.focus" :key="item.title" class="focus-card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </article>
        </div>
      </section>

      <section v-if="latestPosts.length" class="section">
        <div class="section-head">
          <h2 class="section-title">最新博客</h2>
          <RouterLink to="/blog" class="section-note">全部博客 →</RouterLink>
        </div>
        <div class="post-list">
          <RouterLink
            v-for="post in latestPosts"
            :key="post.slug"
            :to="`/blog/${post.slug}`"
            class="post-item"
          >
            <time class="post-date" :datetime="post.date">{{ formatDate(post.date) }}</time>
            <div>
              <h3 class="post-title">{{ post.title }}</h3>
              <p class="post-summary">{{ post.summary }}</p>
              <div class="post-meta">
                <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </RouterLink>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2 class="section-title">联系我</h2>
          <span class="section-note">欢迎交流</span>
        </div>
        <div class="contact-list">
          <a
            v-for="social in profile.socials"
            :key="social.label"
            class="contact-link"
            :href="social.url"
            target="_blank"
            rel="noopener"
          >
            {{ social.label }}
          </a>
        </div>
      </section>
    </template>
  </div>
</template>

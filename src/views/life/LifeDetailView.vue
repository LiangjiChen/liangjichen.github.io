<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchLife } from '../../api/life'

const route = useRoute()
const section = ref(null)
const item = ref(null)
const error = ref('')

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
      if (!item.value) error.value = '没有找到这条记录'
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

    <section v-else class="section">
      <p class="state">详情内容待添加</p>
    </section>
  </div>
</template>

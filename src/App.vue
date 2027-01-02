<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const mainRef = ref(null)

function skipToContent() {
  mainRef.value?.focus()
}
</script>

<template>
  <a class="skip-link" href="#main-content" @click.prevent="skipToContent">跳到正文</a>
  <AppHeader />
  <main id="main-content" ref="mainRef" class="container" tabindex="-1">
    <RouterView />
  </main>
  <AppFooter />
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <span>© {{ year }} 陈良骥 · Liangji Chen</span>
      <div class="footer-links">
        <a href="/feed.xml">RSS</a>
        <a href="https://github.com/LiangjiChen" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:rolandclj@gmail.com">Email</a>
      </div>
    </div>
  </footer>
</template>

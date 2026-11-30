import { createRouter, createWebHashHistory } from 'vue-router'
import ProfileView from '../views/intro/ProfileView.vue'
import AboutView from '../views/intro/AboutView.vue'
import ToolboxHomeView from '../views/toolbox/ToolboxHomeView.vue'
import ResourcesView from '../views/toolbox/ResourcesView.vue'
import BlogListView from '../views/blog/BlogListView.vue'
import BlogPostView from '../views/blog/BlogPostView.vue'
import LifeView from '../views/life/LifeView.vue'
import LifeDetailView from '../views/life/LifeDetailView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'profile', component: ProfileView, meta: { title: '个人介绍' } },
    { path: '/about', name: 'about', component: AboutView, meta: { title: '关于我' } },
    { path: '/toolbox', name: 'toolbox', component: ToolboxHomeView, meta: { title: '工具箱' } },
    { path: '/toolbox/resources', name: 'resources', component: ResourcesView, meta: { title: '网络资源' } },
    { path: '/blog', name: 'blog', component: BlogListView, meta: { title: '博客' } },
    { path: '/blog/:slug', name: 'blog-post', component: BlogPostView, meta: { title: '博客' } },
    { path: '/life', name: 'life', component: LifeView, meta: { title: '生活' } },
    { path: '/life/:sectionId/:slug', name: 'life-detail', component: LifeDetailView, meta: { title: '生活' } },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · 陈良骥` : '陈良骥 · Liangji Chen'
})

export default router

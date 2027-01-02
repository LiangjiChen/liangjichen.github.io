import { createRouter, createWebHashHistory } from 'vue-router'
import { setPageMeta } from '../utils/meta'
import ProfileView from '../views/intro/ProfileView.vue'
import AboutView from '../views/intro/AboutView.vue'
import ToolboxHomeView from '../views/toolbox/ToolboxHomeView.vue'
import ResourcesView from '../views/toolbox/ResourcesView.vue'
import BlogListView from '../views/blog/BlogListView.vue'
import LifeView from '../views/life/LifeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'profile',
      component: ProfileView,
      meta: {
        title: '个人介绍',
        description: '陈良骥（Liangji Chen）的个人介绍：技术方向、工作经历与联系方式。'
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: {
        title: '关于我',
        description: '关于陈良骥：成长经历、技术兴趣与工作方式。'
      }
    },
    {
      path: '/toolbox',
      name: 'toolbox',
      component: ToolboxHomeView,
      meta: {
        title: '工具箱',
        description: '陈良骥整理的常用工具与网络资源。'
      }
    },
    {
      path: '/toolbox/resources',
      name: 'resources',
      component: ResourcesView,
      meta: {
        title: '网络资源',
        description: '日常开发高频使用的文档、检索与效率站点。'
      }
    },
    {
      path: '/blog',
      name: 'blog',
      component: BlogListView,
      meta: {
        title: '博客',
        description: '记录 AI 实践、软件工程、个人思考与生活观察。'
      }
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('../views/blog/BlogPostView.vue'),
      meta: { title: '博客' }
    },
    {
      path: '/life',
      name: 'life',
      component: LifeView,
      meta: {
        title: '生活',
        description: '工作之外的阅读、旅行、影视、动漫与游戏记录。'
      }
    },
    {
      path: '/life/:sectionId/:slug',
      name: 'life-detail',
      component: () => import('../views/life/LifeDetailView.vue'),
      meta: { title: '生活' }
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  setPageMeta(to.meta.title, to.meta.description)
})

export default router

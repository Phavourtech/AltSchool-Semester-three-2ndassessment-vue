import { createRouter, createWebHistory } from 'vue-router'
import PostsPage from '@/pages/PostsPage.vue'
import PostPage from '@/pages/PostPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/posts' },
    { path: '/posts', component: PostsPage },
    { path: '/posts/:id', component: PostPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
})
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import PostsFilters from '@/features/posts/components/PostsFilters.vue'
import PostCard from '@/features/posts/components/PostCard.vue'
import { usePosts } from '@/features/posts/api/get-posts'
import { usePostsState } from '@/composables/usePostsState'

useHead({ title: 'Posts - Exam Starter' })

const route = useRoute()
const page = computed(() => Number(route.query.page ?? 1))
const { state } = usePostsState()
const { data, isLoading, error } = usePosts(page)

const filteredPosts = computed(() => {
  const posts = data.value?.data ?? []

  return posts.filter((post) => {
    const matchesSearch = state.search
      ? post.title.toLowerCase().includes(state.search.toLowerCase())
      : true

    const matchesFilter =
      state.filter === 'all'
        ? true
        : post.status === state.filter

    return matchesSearch && matchesFilter
  })
})
</script>

<template>
  <main>
    <h1>Posts</h1>

    <PostsFilters />

    <p v-if="isLoading">Loading posts...</p>

    <p v-else-if="error">
      Something went wrong.
    </p>

    <p v-else-if="filteredPosts.length === 0">
      No posts found. Try a different search or filter.
    </p>

    <section v-else>
      <PostCard
        v-for="post in filteredPosts"
        :key="post.id"
        :post="post"
      />
    </section>
  </main>
</template>
<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import PostView from '@/features/posts/components/PostView.vue'
import CommentsList from '@/features/comments/components/CommentsList.vue'
import CreateComment from '@/features/comments/components/CreateComment.vue'
import { usePost } from '@/features/posts/api/get-post'
import { useComments } from '@/features/comments/api/get-comments'

const route = useRoute()
const postId = computed(() => String(route.params.id))

const postQuery = usePost(postId)
const commentsQuery = useComments(postId)

watchEffect(() => {
  useHead({ title: postQuery.data.value?.title ?? 'Post' })
})
</script>

<template>
  <main>
    <RouterLink to="/posts">Back</RouterLink>

    <p v-if="postQuery.isLoading.value">Loading post...</p>
    <p v-else-if="postQuery.error.value">Something went wrong loading post.</p>
    <PostView v-else-if="postQuery.data.value" :post="postQuery.data.value" />

    <section>
      <h2>Comments</h2>

      <p v-if="commentsQuery.isLoading.value">
        Loading comments...
      </p>

      <p v-else-if="commentsQuery.error.value">
        Something went wrong loading comments.
      </p>

      <CommentsList
        v-else
        :comments="commentsQuery.data.value?.data ?? []"
      />

      <CreateComment :post-id="postId" />
    </section>
  </main>
</template>
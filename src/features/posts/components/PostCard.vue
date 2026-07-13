<script setup lang="ts">
import type { Post } from '@/types'

defineProps<{ post: Post }>()
</script>

<template>
  <article>
    <RouterLink :to="`/posts/${post.id}`">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
      <time :datetime="post.createdAt">
        {{ new Date(post.createdAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }) }}
      </time>
    </RouterLink>
  </article>
</template>
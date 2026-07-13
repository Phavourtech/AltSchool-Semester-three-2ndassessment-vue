<script setup lang="ts">
import type { Post } from '@/types'

defineProps<{ post: Post }>()
</script>

<template>
  <article>
    <h1>{{ post.title }}</h1>
    <p>{{ post.body }}</p>
    <time :datetime="post.createdAt">
      {{ new Date(post.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }) }}
    </time>
  </article>
</template>
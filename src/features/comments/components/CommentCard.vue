<script setup lang="ts">
import type { Comment } from '@/types'

defineProps<{ comment: Comment }>()
</script>

<template>
  <article>
    <p>{{ comment.body }}</p>
    <p>By: {{ comment.userId }}</p>
    <time :datetime="comment.createdAt">
      {{ new Date(comment.createdAt).toLocaleDateString() }}
    </time>
  </article>
</template>
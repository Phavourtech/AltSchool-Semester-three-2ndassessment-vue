<script setup lang="ts">
import type { Comment } from '@/types'
import CommentCard from './CommentCard.vue'

defineProps<{ comments: Comment[] }>()
</script>

<template>
  <div>
    <p v-if="comments.length === 0">No comments yet.</p>
    <CommentCard
      v-for="comment in comments"
      v-else
      :key="comment.id"
      :comment="comment"
    />
  </div>
</template>
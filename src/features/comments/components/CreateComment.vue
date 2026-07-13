<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCreateComment } from '../api/create-comment'

const props = defineProps<{ postId: string }>()

const body = ref('')
const error = ref('')
const postIdRef = computed(() => props.postId)
const mutation = useCreateComment(postIdRef)

async function submit() {
  error.value = ''

  try {
    await mutation.mutateAsync({ body: body.value })
    body.value = ''
  }
  catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to add comment'
  }
}
</script>

<template>
  <form aria-label="form" @submit.prevent="submit">
    <textarea v-model="body" name="body" />
    <button type="submit" :disabled="mutation.isPending.value">
      {{ mutation.isPending.value ? 'Adding...' : 'Add Comment' }}
    </button>
    <p v-if="error" role="alert">{{ error }}</p>
  </form>
</template>
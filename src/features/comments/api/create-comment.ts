import { useMutation, useQueryClient } from '@tanstack/vue-query'
import type { Ref } from 'vue'
import { apiClient } from '@/lib/api-client'

export function useCreateComment(postId: Ref<string>) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: { body: string }) =>
      apiClient.post(`/posts/${postId.value}/comments`, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['comments', postId.value],
      })
    },
  })
}
import { useQuery } from '@tanstack/vue-query'
import { computed, type Ref } from 'vue'
import { apiClient } from '@/lib/api-client'
import type { Comment, Paginated } from '@/types'

export function useComments(postId: Ref<string>) {
  return useQuery({
    queryKey: computed(() => ['comments', postId.value]),
    queryFn: () =>
      apiClient.get<Paginated<Comment>>(
        `/posts/${postId.value}/comments`,
      ),
  })
}
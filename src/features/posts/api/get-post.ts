import { useQuery } from '@tanstack/vue-query'
import { computed, type Ref } from 'vue'
import { apiClient } from '@/lib/api-client'
import type { Post } from '@/types'

export function usePost(id: Ref<string>) {
  return useQuery({
    queryKey: computed(() => ['posts', id.value]),
    queryFn: () => apiClient.get<Post>(`/posts/${id.value}`),
  })
}
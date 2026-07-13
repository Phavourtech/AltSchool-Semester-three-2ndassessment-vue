import { useQuery } from '@tanstack/vue-query'
import { computed, type Ref } from 'vue'
import { apiClient } from '@/lib/api-client'
import type { Paginated, Post } from '@/types'

export function usePosts(page: Ref<number>) {
  return useQuery({
    queryKey: computed(() => ['posts', page.value]),
    queryFn: () =>
      apiClient.get<Paginated<Post>>(`/posts?page=${page.value}&limit=10`),
  })
}
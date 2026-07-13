import { reactive, readonly } from 'vue'

type Filter = 'all' | 'published' | 'draft'

const state = reactive({
  search: '',
  filter: 'all' as Filter,
})

export function usePostsState() {
  function setSearch(value: string) {
    state.search = value
  }

  function setFilter(value: Filter) {
    state.filter = value
  }

  return {
    state: readonly(state),
    setSearch,
    setFilter,
  }
}
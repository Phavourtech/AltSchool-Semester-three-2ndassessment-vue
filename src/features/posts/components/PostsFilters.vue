<script setup lang="ts">
import { usePostsState } from '@/composables/usePostsState'

const { state, setSearch, setFilter } = usePostsState()
</script>

<template>
  <div>
    <input
      role="searchbox"
      type="search"
      :value="state.search"
      placeholder="Search posts..."
      @input="setSearch(($event.target as HTMLInputElement).value)"
    />
    <select
      role="combobox"
      :value="state.filter"
      @change="setFilter(($event.target as HTMLSelectElement).value as 'all' | 'published' | 'draft')"
    >
      <option value="all">All</option>
      <option value="published">Published</option>
      <option value="draft">Draft</option>
    </select>
  </div>
</template>
export type Post = {
  id: string
  title: string
  body: string
  userId: string
  status?: 'published' | 'draft'
  createdAt: string
}

export type Comment = {
  id: string
  body: string
  postId: string
  userId: string
  createdAt: string
}

export type Paginated<T> = {
  data: T[]
  meta: {
    page: number
    totalPages: number
  }
}
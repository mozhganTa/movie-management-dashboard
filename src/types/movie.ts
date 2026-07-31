export interface Movie {
  id: number
  title: string
  poster: string
  genres: string[]
  images: string[]
  imdb_rating: string | null | number
}
export interface Metadata {
  current_page: number
  per_page: number
  page_count: number
  total_count: number
}

export interface MovieCreatePayload {
  title: string
  imdb_id: string
  country: string
  year: number
  director?: string
  imdb_rating?: string
  imdb_votes?: string
  poster?: string
}

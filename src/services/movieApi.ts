import axios from 'axios'
import type { MovieCreatePayload } from '@/types/movie'

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://moviesapi.ir/api/v1/',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      console.error('The request timed out.')
    }
    return Promise.reject(error)
  },
)

export const movieApi = {
  getMovies: (page: number = 1) => httpClient.get('/movies', { params: { page } }),

  searchMovies: (query: string = '', page: number = 1) =>
    httpClient.get('/movies', { params: { q: query, page } }),

  getMovieById: (movieId: number | string) => httpClient.get(`/movies/${movieId}`),

  createMovie: (payload: MovieCreatePayload) => httpClient.post('/movies', payload),

  getGenres: () => httpClient.get('/genres'),

  getMoviesByGenre: (genreId: number, page: number = 1) =>
    httpClient.get(`/genres/${genreId}/movies`, { params: { page } }),
}

export default httpClient

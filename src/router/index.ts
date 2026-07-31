import { createRouter, createWebHistory } from 'vue-router'
import MovieListView from '@/views/MovieListView.vue'
import MovieCreateView from '@/views/MovieCreateView.vue'
import MovieExplorerView from '@/views/MovieExplorerView.vue'
import GenreListView from '@/views/GenreListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/movies',
    },
    {
      path: '/movies',
      name: 'movie-list',
      component: MovieListView,
    },
    {
      path: '/add-movie',
      name: 'movie-create',
      component: MovieCreateView,
    },
    {
      path: '/movie-info',
      name: 'movie-explorer',
      component: MovieExplorerView,
    },
    {
      path: '/movie-genres',
      name: 'genre-list',
      component: GenreListView,
    },
  ],
})

export default router

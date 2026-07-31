<script setup lang="ts">
import { movieApi } from '@/services/movieApi'
import type { Movie, Metadata } from '@/types/movie'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import Toolbar from '@/components/ui/Toolbar.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  PhArrowClockwise as ArrowClockwise,
  PhCaretLeft as CaretLeft,
  PhCaretRight as CaretRight,
  PhEye as Eye,
  PhFilmSlate as FilmSlate,
  PhMagnifyingGlass as MagnifyingGlass,
  PhPencilSimple as PencilSimple,
  PhStar as Star,
} from '@phosphor-icons/vue'

const router = useRouter()
const movies = ref<Movie[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const metadata = ref<Metadata | null>(null)
const currentPage = ref(1)
const searchQuery = ref('')

const loadMovies = async (page = 1) => {
  loading.value = true
  error.value = null
  try {
    const response = await movieApi.getMovies(page)
    movies.value = response.data?.data ?? []
    metadata.value = response.data?.metadata
    currentPage.value = page
  } catch (caught: any) {
    error.value = caught.message || 'خطا در دریافت اطلاعات'
  } finally {
    loading.value = false
  }
}

const nextPage = () => {
  if (metadata.value && currentPage.value < metadata.value.page_count) {
    loadMovies(currentPage.value + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    loadMovies(currentPage.value - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const handleSearchMovie = async () => {
  if (!searchQuery.value.trim()) return loadMovies(1)
  loading.value = true
  error.value = null
  try {
    const response = await movieApi.searchMovies(searchQuery.value, 1)
    movies.value = response.data?.data ?? []
    metadata.value = response.data?.metadata
    currentPage.value = Number(response.data?.metadata?.current_page) || 1
  } catch (caught: any) {
    error.value = caught.message || 'خطا در دریافت اطلاعات'
  } finally {
    loading.value = false
  }
}

const resetSearch = async () => {
  searchQuery.value = ''
  await loadMovies(1)
}

onMounted(() => loadMovies())
</script>

<template>
  <div class="movies-page">
    <Toolbar title="لیست فیلم‌ها">
      <template #items>
        <div class="search-input">
          <BaseInput
            placeholder="نام فیلم را جستجو کنید..."
            v-model="searchQuery"
            @keyup.enter="handleSearchMovie"
          />
        </div>
        <button class="header-btn header-btn--primary" @click="handleSearchMovie">
          <MagnifyingGlass :size="16" weight="bold" /><span>جستجو</span>
        </button>
        <button class="header-btn header-btn--secondary" @click="resetSearch" aria-label="بازآوری">
          <ArrowClockwise :size="17" />
        </button>
      </template>
    </Toolbar>

    <section class="movies-scroll">
      <div v-if="loading" class="state-card">
        <ArrowClockwise class="spin" :size="30" /><strong>در حال بارگذاری فیلم‌ها...</strong
        ><span>کمی صبر کنید</span>
      </div>
      <div v-else-if="error" class="state-card state-card--error">
        <FilmSlate :size="32" /><strong>دریافت اطلاعات ناموفق بود</strong><span>{{ error }}</span>
      </div>
      <div v-else-if="!movies.length" class="state-card">
        <FilmSlate :size="34" weight="duotone" /><strong>فیلمی پیدا نشد</strong
        ><span>عبارت دیگری را جستجو کنید.</span>
      </div>

      <div v-else class="movies-grid">
        <BaseCard
          v-for="movie in movies"
          :key="movie.id"
          variant="elevated"
          hoverable
          padding="none"
        >
          <template #header>
            <div class="movie-poster-wrapper">
              <img :src="movie.poster" :alt="movie.title" class="movie-poster" loading="lazy" />
              <div v-if="movie.genres?.length" class="movie-genres-overlay">
                <span v-for="genre in movie.genres.slice(0, 2)" :key="genre" class="genre-badge">{{
                  genre
                }}</span>
              </div>
            </div>
          </template>
          <div class="movie-info">
            <h2 class="movie-title">{{ movie.title }}</h2>
            <p class="movie-description">
              اطلاعات، امتیاز و جزئیات این فیلم را از طریق گزینه‌های زیر مشاهده کنید.
            </p>
          </div>
          <template #actions>
            <div class="actions-wrapper">
              <span class="movie-rating"
                ><Star :size="16" weight="fill" />{{ movie.imdb_rating || '—' }}</span
              >
              <div class="action-buttons">
                <button class="action-btn action-btn--primary" @click="router.push('/movie-info')">
                  <Eye :size="15" />مشاهده
                </button>
                <button class="action-btn action-btn--secondary" @click="router.push('/add-movie')">
                  <PencilSimple :size="15" />جزئیات
                </button>
              </div>
            </div>
          </template>
        </BaseCard>
      </div>
    </section>

    <div v-if="metadata && metadata.page_count > 1" class="pagination-bar">
      <div class="pagination">
        <button class="pagination-btn" :disabled="currentPage === 1" @click="prevPage">
          <CaretRight :size="16" />قبلی
        </button>
        <span class="page-info"
          >صفحه <strong>{{ currentPage }}</strong> از {{ metadata.page_count }}</span
        >
        <button
          class="pagination-btn"
          :disabled="currentPage === metadata.page_count"
          @click="nextPage"
        >
          بعدی<CaretLeft :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.movies-page {
  width: calc(100% + 24px);
  height: calc(100vh - 24px);
  display: flex;
  flex-direction: column;
  margin: -12px;
  overflow: hidden;
}
.movies-page :deep(.toolbar) {
  flex: 0 0 auto;
  margin-bottom: 8px;
  padding: 10px 14px;
  border-radius: 13px;
}
.movies-page :deep(.toolbar__icon) {
  width: 38px;
  height: 38px;
}
.movies-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 2px 3px 10px 8px;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.movies-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 11px;
}
.movies-grid :deep(.base-card__actions) {
  padding: 9px 12px;
}
.search-input {
  width: 300px;
}
.header-btn,
.action-btn,
.pagination-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  cursor: pointer;
  transition: 180ms ease;
}
.header-btn {
  height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 700;
}
.header-btn--primary {
  color: white;
  background: #4679c7;
  box-shadow: 0 6px 15px rgba(70, 121, 199, 0.18);
}
.header-btn--primary:hover {
  background: #3568b5;
  transform: translateY(-1px);
}
.header-btn--secondary {
  min-width: 40px;
  color: #514957;
  background: #eeeaf1;
}
.header-btn--secondary:hover {
  color: #7e22ce;
  background: #f3e8ff;
}
.movie-poster-wrapper {
  position: relative;
  height: 172px;
  overflow: hidden;
  background: #eeeaf1;
}
.movie-poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}
.movie-poster-wrapper::after {
  content: '';
  position: absolute;
  inset: 55% 0 0;
  background: linear-gradient(transparent, rgba(20, 13, 26, 0.72));
  pointer-events: none;
}
.base-card:hover .movie-poster {
  transform: scale(1.045);
}
.movie-genres-overlay {
  position: absolute;
  z-index: 1;
  right: 12px;
  bottom: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
}
.genre-badge {
  padding: 4px 9px;
  color: #4a315e;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  backdrop-filter: blur(8px);
}
.movie-info {
  min-height: 84px;
  padding: 10px 12px 7px;
}
.movie-title {
  margin: 0 0 5px;
  overflow: hidden;
  color: #342d3a;
  font-size: 13px;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.movie-description {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  color: #837a8b;
  font-size: 10px;
  line-height: 1.8;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.actions-wrapper {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.movie-rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #e59a08;
  font-size: 12px;
  font-weight: 800;
  direction: ltr;
}
.action-buttons {
  display: flex;
  gap: 6px;
}
.action-btn {
  padding: 5px 8px;
  border-radius: 8px;
  font-size: 9px;
  font-weight: 700;
}
.action-btn--primary {
  color: white;
  background: #9333ea;
}
.action-btn--primary:hover {
  background: #7e22ce;
}
.action-btn--secondary {
  color: #554d5c;
  background: #ebe7ee;
}
.action-btn--secondary:hover {
  color: #7e22ce;
  background: #f3e8ff;
}
.state-card {
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
  color: #9333ea;
  background: white;
  border: 1px solid #ebe7ef;
  border-radius: 16px;
}
.state-card strong {
  color: #413848;
  font-size: 14px;
}
.state-card span {
  color: #8a8191;
  font-size: 11px;
}
.state-card--error {
  color: #dc2626;
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.pagination-bar {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
  padding: 13px 0 0;
  background: #f5f4f7;
}
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: max-content;
  margin: 0 auto;
  padding: 3px 5px;
  background: white;
  border: 1px solid #e8e5ee;
  border-radius: 9px;
  box-shadow: 0 5px 16px rgba(48, 37, 58, 0.055);
}
.pagination-btn {
  height: 27px;
  padding: 0 8px;
  color: white;
  background: #9333ea;
  border-radius: 6px;
  font-size: 9px;
  font-weight: 700;
}
.pagination-btn :deep(svg) {
  width: 13px;
  height: 13px;
}
.pagination-btn:hover:not(:disabled) {
  background: #7e22ce;
}
.pagination-btn:disabled {
  color: #99919f;
  background: #eeeaf1;
  cursor: not-allowed;
}
.page-info {
  padding: 0 2px;
  color: #776e7e;
  font-size: 9px;
}
.page-info strong {
  color: #7e22ce;
}
@media (max-width: 1180px) {
  .movies-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 900px) {
  .movies-page {
    width: calc(100% + 18px);
    height: calc(100vh - 18px);
    margin: -9px;
  }
  .movies-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .movies-page {
    width: calc(100% + 12px);
    height: calc(100vh - 94px);
    margin: -6px;
  }
  .movies-grid {
    grid-template-columns: 1fr;
  }
  .header-btn span {
    display: none;
  }
  .header-btn {
    min-width: 40px;
    padding: 0 10px;
  }
  .search-input {
    width: auto;
  }
  .movie-poster-wrapper {
    height: 235px;
  }
  .pagination-bar {
    padding-top: 10px;
  }
}
</style>

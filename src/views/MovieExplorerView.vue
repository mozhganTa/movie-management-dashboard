<script lang="ts" setup>
import { computed, ref } from 'vue'
import Toolbar from '@/components/ui/Toolbar.vue'
import { movieApi } from '@/services/movieApi'
import type { Metadata, Movie } from '@/types/movie'
import {
  PhArrowClockwise as ArrowClockwise,
  PhCalendarBlank as CalendarBlank,
  PhCaretLeft as CaretLeft,
  PhCaretRight as CaretRight,
  PhFilmSlate as FilmSlate,
  PhGlobe as Globe,
  PhHash as Hash,
  PhListDashes as ListDashes,
  PhMagnifyingGlass as MagnifyingGlass,
  PhStar as Star,
  PhTag as Tag,
  PhUser as User,
  PhWarningCircle as WarningCircle,
} from '@phosphor-icons/vue'

type SectionId = 1 | 2 | 3
type UnknownRecord = Record<string, unknown>

interface Genre {
  id: number
  name: string
}

interface MovieDetails {
  id?: number
  title?: string
  year?: string | number
  country?: string
  director?: string
  imdb_id?: string
  imdb_rating?: string | number | null
  imdb_votes?: string | number
  plot?: string
  poster?: string
  genres?: Array<string | { id?: number; name?: string }>
}

const activeSection = ref<SectionId>(1)
const movieId = ref('1')
const genreId = ref('1')
const genrePage = ref(1)
const loading = ref(false)
const error = ref('')
const movieInfo = ref<MovieDetails | null>(null)
const genres = ref<Genre[]>([])
const genreMovies = ref<Movie[]>([])
const metadata = ref<Metadata | null>(null)

const actions = [
  { id: 1 as const, label: 'اطلاعات بر اساس شناسه', icon: Hash },
  { id: 2 as const, label: 'دریافت لیست ژانرها', icon: ListDashes },
  { id: 3 as const, label: 'فیلم‌ها بر اساس ژانر', icon: Tag },
]

const asRecord = (value: unknown): UnknownRecord | null =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as UnknownRecord)
    : null

const unwrapData = (payload: unknown): unknown => {
  let result = payload
  for (let index = 0; index < 2; index += 1) {
    const record = asRecord(result)
    if (!record || !('data' in record)) break
    result = record.data
  }
  return result
}

const getErrorMessage = (caught: unknown) => {
  const errorRecord = asRecord(caught)
  const response = asRecord(errorRecord?.response)
  const responseData = asRecord(response?.data)
  return String(responseData?.message || errorRecord?.message || 'دریافت اطلاعات با خطا مواجه شد.')
}

const movieGenreLabels = computed(
  () =>
    (movieInfo.value?.genres ?? [])
      .map((genre) => (typeof genre === 'string' ? genre : genre.name))
      .filter(Boolean) as string[],
)

const extractMetadata = (payload: unknown) => {
  const root = asRecord(payload)
  const nested = asRecord(root?.data)
  return (root?.metadata || nested?.metadata || null) as Metadata | null
}

const loadMovieInfo = async () => {
  const id = Number(movieId.value)
  if (!Number.isInteger(id) || id <= 0) {
    error.value = 'شناسه فیلم باید یک عدد معتبر باشد.'
    return
  }
  loading.value = true
  error.value = ''
  movieInfo.value = null
  try {
    const response = await movieApi.getMovieById(id)
    movieInfo.value = unwrapData(response.data) as MovieDetails
  } catch (caught) {
    error.value = getErrorMessage(caught)
  } finally {
    loading.value = false
  }
}

const loadGenres = async () => {
  loading.value = true
  error.value = ''
  genres.value = []
  try {
    const response = await movieApi.getGenres()
    const result = unwrapData(response.data)
    const record = asRecord(result)
    const list = Array.isArray(result) ? result : Array.isArray(record?.genres) ? record.genres : []
    genres.value = (list as unknown[]).map((item, index) => {
      if (typeof item === 'string') return { id: index + 1, name: item }
      const genre = asRecord(item)
      return {
        id: Number(genre?.id ?? index + 1),
        name: String(genre?.name ?? genre?.title ?? 'بدون نام'),
      }
    })
  } catch (caught) {
    error.value = getErrorMessage(caught)
  } finally {
    loading.value = false
  }
}

const loadMoviesByGenre = async (page = 1) => {
  const id = Number(genreId.value)
  if (!Number.isInteger(id) || id <= 0) {
    error.value = 'شناسه ژانر باید یک عدد معتبر باشد.'
    return
  }
  loading.value = true
  error.value = ''
  genreMovies.value = []
  try {
    const response = await movieApi.getMoviesByGenre(id, page)
    const result = unwrapData(response.data)
    const record = asRecord(result)
    genreMovies.value = (
      Array.isArray(result) ? result : Array.isArray(record?.movies) ? record.movies : []
    ) as Movie[]
    metadata.value = extractMetadata(response.data)
    genrePage.value = Number(metadata.value?.current_page) || page
  } catch (caught) {
    error.value = getErrorMessage(caught)
  } finally {
    loading.value = false
  }
}

const selectSection = (section: SectionId) => {
  activeSection.value = section
  error.value = ''
  if (section === 1) loadMovieInfo()
  if (section === 2) loadGenres()
  if (section === 3) loadMoviesByGenre(1)
}

const selectGenre = (genre: Genre) => {
  genreId.value = String(genre.id)
  activeSection.value = 3
  loadMoviesByGenre(1)
}

const changeGenrePage = (direction: -1 | 1) => {
  const nextPage = genrePage.value + direction
  const pageCount = Number(metadata.value?.page_count) || 1
  if (nextPage >= 1 && nextPage <= pageCount) loadMoviesByGenre(nextPage)
}
</script>

<template>
  <div class="info-page">
    <Toolbar title="اطلاعات فیلم‌ها" />

    <section class="info-card">
      <div class="info-tabs">
        <button
          v-for="action in actions"
          :key="action.id"
          :class="{ active: activeSection === action.id }"
          :disabled="loading"
          @click="selectSection(action.id)"
        >
          <component :is="action.icon" :size="17" weight="duotone" />{{ action.label }}
        </button>
      </div>

      <div class="query-bar">
        <template v-if="activeSection === 1">
          <label for="movie-id">شناسه فیلم</label>
          <div class="query-input">
            <Hash :size="17" /><input
              id="movie-id"
              v-model="movieId"
              inputmode="numeric"
              placeholder="مثلاً 1"
              @keyup.enter="loadMovieInfo"
            />
          </div>
          <button @click="loadMovieInfo">
            <MagnifyingGlass :size="16" weight="bold" />دریافت اطلاعات
          </button>
        </template>
        <template v-else-if="activeSection === 2">
          <span class="query-hint"
            ><ListDashes :size="18" />برای دریافت مجدد لیست، روی دکمه بروزرسانی کلیک کنید.</span
          >
          <button @click="loadGenres"><ArrowClockwise :size="16" />بروزرسانی ژانرها</button>
        </template>
        <template v-else>
          <label for="genre-id">شناسه ژانر</label>
          <div class="query-input">
            <Tag :size="17" /><input
              id="genre-id"
              v-model="genreId"
              inputmode="numeric"
              placeholder="مثلاً 1"
              @keyup.enter="loadMoviesByGenre(1)"
            />
          </div>
          <button @click="loadMoviesByGenre(1)">
            <MagnifyingGlass :size="16" weight="bold" />دریافت فیلم‌ها
          </button>
        </template>
      </div>

      <div class="results-area">
        <div v-if="loading" class="status-state">
          <ArrowClockwise class="spin" :size="31" /><strong>در حال دریافت اطلاعات...</strong
          ><span>لطفاً کمی صبر کنید</span>
        </div>
        <div v-else-if="error" class="status-state status-state--error">
          <WarningCircle :size="34" weight="duotone" /><strong>خطا در دریافت اطلاعات</strong
          ><span>{{ error }}</span>
        </div>

        <article v-else-if="activeSection === 1 && movieInfo" class="movie-details">
          <div class="details-poster">
            <img
              v-if="movieInfo.poster"
              :src="movieInfo.poster"
              :alt="movieInfo.title || 'پوستر فیلم'"
            />
            <FilmSlate v-else :size="48" weight="duotone" />
          </div>
          <div class="details-content">
            <div class="details-heading">
              <div>
                <span>شناسه #{{ movieInfo.id || movieId }}</span>
                <h2>{{ movieInfo.title || 'بدون عنوان' }}</h2>
              </div>
              <span class="rating"
                ><Star :size="17" weight="fill" />{{ movieInfo.imdb_rating || '—' }}</span
              >
            </div>
            <div class="details-meta">
              <span><CalendarBlank :size="17" />{{ movieInfo.year || 'سال نامشخص' }}</span>
              <span><Globe :size="17" />{{ movieInfo.country || 'کشور نامشخص' }}</span>
              <span><User :size="17" />{{ movieInfo.director || 'کارگردان نامشخص' }}</span>
              <span><Hash :size="17" />{{ movieInfo.imdb_id || 'شناسه IMDB نامشخص' }}</span>
            </div>
            <div v-if="movieGenreLabels.length" class="genre-chips">
              <span v-for="genre in movieGenreLabels" :key="genre">{{ genre }}</span>
            </div>
            <p>{{ movieInfo.plot || 'توضیحی برای این فیلم ثبت نشده است.' }}</p>
          </div>
        </article>

        <div v-else-if="activeSection === 2 && genres.length" class="genres-grid">
          <button v-for="genre in genres" :key="genre.id" @click="selectGenre(genre)">
            <span><Tag :size="19" weight="duotone" /></span>
            <div>
              <strong>{{ genre.name }}</strong
              ><small>شناسه {{ genre.id }}</small>
            </div>
            <CaretLeft :size="15" />
          </button>
        </div>

        <template v-else-if="activeSection === 3 && genreMovies.length">
          <div class="genre-movies-grid">
            <article v-for="movie in genreMovies" :key="movie.id" class="mini-movie-card">
              <div class="mini-poster">
                <img v-if="movie.poster" :src="movie.poster" :alt="movie.title" /><FilmSlate
                  v-else
                  :size="30"
                />
              </div>
              <div>
                <h3>{{ movie.title }}</h3>
                <span><Star :size="14" weight="fill" />{{ movie.imdb_rating || '—' }}</span>
              </div>
            </article>
          </div>
          <div v-if="metadata && metadata.page_count > 1" class="results-pagination">
            <button :disabled="genrePage <= 1" @click="changeGenrePage(-1)">
              <CaretRight :size="15" />قبلی
            </button>
            <span>صفحه {{ genrePage }} از {{ metadata.page_count }}</span>
            <button :disabled="genrePage >= metadata.page_count" @click="changeGenrePage(1)">
              بعدی<CaretLeft :size="15" />
            </button>
          </div>
        </template>

        <div v-else class="status-state status-state--empty">
          <span class="empty-icon"><MagnifyingGlass :size="32" weight="duotone" /></span>
          <strong>نتیجه‌ای برای نمایش وجود ندارد</strong>
          <span>شناسه مورد نظر را وارد کنید یا یکی از سرویس‌های بالا را اجرا کنید.</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.info-page {
  height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.info-page :deep(.toolbar) {
  flex: 0 0 auto;
}
.info-card {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 14px;
  background: white;
  border: 1px solid #e8e5ee;
  border-radius: 18px;
  box-shadow: 0 10px 35px rgba(48, 37, 58, 0.055);
}
.info-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eeeaf1;
}
.info-tabs button {
  min-height: 38px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 13px;
  color: #5e5665;
  background: #f2eff4;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  transition: 180ms ease;
}
.info-tabs button:hover {
  color: #4679c7;
  background: #edf4ff;
}
.info-tabs button.active {
  color: white;
  background: linear-gradient(110deg, #5a8edb, #4679c7);
  box-shadow: 0 7px 16px rgba(70, 121, 199, 0.2);
}
.info-tabs button:disabled {
  cursor: wait;
  opacity: 0.7;
}
.query-bar {
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 2px;
  border-bottom: 1px solid #eeeaf1;
}
.query-bar label {
  color: #5e5665;
  font-size: 11px;
  font-weight: 700;
}
.query-input {
  width: 210px;
  height: 38px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 10px;
  color: #9333ea;
  background: #fbfafc;
  border: 1px solid #ded9e3;
  border-radius: 9px;
}
.query-input:focus-within {
  border-color: #a855f7;
  box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.1);
}
.query-input input {
  width: 100%;
  min-width: 0;
  color: #3d3544;
  background: transparent;
  border: 0;
  outline: 0;
  font-size: 11px;
}
.query-bar > button {
  height: 38px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 13px;
  color: white;
  background: #9333ea;
  border: 0;
  border-radius: 9px;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}
.query-bar > button:hover {
  background: #7e22ce;
}
.query-hint {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
  color: #7c7283;
  font-size: 10px;
}
.results-area {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 12px;
  padding: 2px 2px 10px 8px;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.status-state {
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 7px;
  color: #4679c7;
  text-align: center;
  background: linear-gradient(145deg, #f8fbff, #f0f6ff);
  border: 1px solid #e0ebf8;
  border-radius: 13px;
}
.status-state strong {
  color: #3f4c5f;
  font-size: 13px;
}
.status-state > span {
  max-width: 450px;
  color: #8190a5;
  font-size: 10px;
}
.status-state--error {
  color: #dc2626;
  background: #fff8f8;
  border-color: #fee2e2;
}
.status-state--empty {
  min-height: 300px;
}
.empty-icon {
  width: 62px;
  height: 62px;
  display: grid;
  place-items: center !important;
  color: #4679c7 !important;
  background: white;
  border-radius: 19px;
  box-shadow: 0 10px 24px rgba(70, 121, 199, 0.12);
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.movie-details {
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 22px;
  min-height: 100%;
  padding: 18px;
  background: #fbfafc;
  border: 1px solid #ece8ef;
  border-radius: 14px;
}
.details-poster {
  min-height: 320px;
  display: grid;
  place-items: center;
  overflow: hidden;
  color: #a78bbd;
  background: #eee9f2;
  border-radius: 12px;
}
.details-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.details-content {
  min-width: 0;
  padding: 7px 5px;
}
.details-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e8e3eb;
}
.details-heading span {
  color: #95899d;
  font-size: 9px;
}
.details-heading h2 {
  margin: 2px 0 0;
  color: #332b39;
  font-size: 22px;
  font-weight: 800;
}
.details-heading .rating {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 10px;
  color: #d68b00;
  background: #fff8e6;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 800;
  direction: ltr;
}
.details-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
  margin-top: 16px;
}
.details-meta span {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px;
  color: #675e6e;
  background: white;
  border: 1px solid #ebe7ee;
  border-radius: 9px;
  font-size: 10px;
}
.details-meta svg {
  color: #9333ea;
}
.genre-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 15px;
}
.genre-chips span {
  padding: 4px 9px;
  color: #7e22ce;
  background: #f3e8ff;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 700;
}
.details-content > p {
  margin: 16px 0 0;
  color: #756c7c;
  font-size: 11px;
  line-height: 2.1;
}
.genres-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.genres-grid button {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 68px;
  padding: 10px 12px;
  text-align: right;
  color: #4f4656;
  background: #fbfafc;
  border: 1px solid #e9e5ec;
  border-radius: 11px;
  cursor: pointer;
  transition: 180ms ease;
}
.genres-grid button:hover {
  color: #7e22ce;
  background: #f9f2ff;
  border-color: #d8b4fe;
  transform: translateY(-1px);
}
.genres-grid button > span {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #9333ea;
  background: #f3e8ff;
  border-radius: 10px;
}
.genres-grid button > div {
  display: flex;
  flex: 1;
  flex-direction: column;
}
.genres-grid strong {
  font-size: 11px;
  font-weight: 800;
}
.genres-grid small {
  color: #9b929f;
  font-size: 9px;
}
.genre-movies-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}
.mini-movie-card {
  overflow: hidden;
  background: white;
  border: 1px solid #e8e4eb;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(48, 37, 58, 0.05);
}
.mini-poster {
  height: 155px;
  display: grid;
  place-items: center;
  color: #9c7eb5;
  background: #eeeaf1;
}
.mini-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mini-movie-card > div:last-child {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  padding: 10px;
}
.mini-movie-card h3 {
  margin: 0;
  overflow: hidden;
  color: #423849;
  font-size: 10px;
  font-weight: 800;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mini-movie-card span {
  display: flex;
  align-items: center;
  gap: 3px;
  flex: 0 0 auto;
  color: #d99200;
  font-size: 9px;
  direction: ltr;
}
.results-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 12px;
}
.results-pagination button {
  height: 29px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 9px;
  color: white;
  background: #9333ea;
  border: 0;
  border-radius: 7px;
  font-size: 9px;
  cursor: pointer;
}
.results-pagination button:disabled {
  color: #99909e;
  background: #eae6ed;
  cursor: not-allowed;
}
.results-pagination span {
  color: #776d7e;
  font-size: 9px;
}
@media (max-width: 1050px) {
  .genre-movies-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .genres-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 900px) {
  .info-page {
    height: calc(100vh - 36px);
  }
  .movie-details {
    grid-template-columns: 180px 1fr;
  }
  .details-poster {
    min-height: 270px;
  }
}
@media (max-width: 640px) {
  .info-page {
    height: calc(100vh - 106px);
  }
  .info-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
  .info-tabs button {
    flex: 0 0 auto;
  }
  .query-bar {
    align-items: stretch;
    flex-wrap: wrap;
  }
  .query-input {
    flex: 1;
  }
  .query-hint {
    width: 100%;
    margin: 0;
  }
  .movie-details {
    grid-template-columns: 1fr;
  }
  .details-poster {
    height: 260px;
    min-height: 0;
  }
  .details-meta {
    grid-template-columns: 1fr;
  }
  .genres-grid {
    grid-template-columns: 1fr;
  }
  .genre-movies-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

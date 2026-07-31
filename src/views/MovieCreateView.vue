<script lang="ts" setup>
import BaseInput from '@/components/ui/BaseInput.vue'
import Toolbar from '@/components/ui/Toolbar.vue'
import { movieApi } from '@/services/movieApi'
import type { MovieCreatePayload } from '@/types/movie'
import { reactive, ref } from 'vue'
import {
  PhArrowClockwise as ArrowClockwise,
  PhCalendarBlank as CalendarBlank,
  PhCheck as Check,
  PhCheckCircle as CheckCircle,
  PhFilmSlate as FilmSlate,
  PhFloppyDisk as FloppyDisk,
  PhGlobe as Globe,
  PhHash as Hash,
  PhImage as Image,
  PhMagnifyingGlass as MagnifyingGlass,
  PhPlus as Plus,
  PhSpinnerGap as SpinnerGap,
  PhStar as Star,
  PhUploadSimple as UploadSimple,
  PhUser as User,
  PhX as X,
} from '@phosphor-icons/vue'

const addMovie = ref(false)
const searchQuery = ref('')
const posterFile = ref<File | null>(null)
const posterPreview = ref('')
const posterBase64 = ref('')
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const movieForm = reactive<MovieCreatePayload>({
  title: '',
  imdb_id: '',
  country: '',
  year: new Date().getFullYear(),
  director: '',
  imdb_rating: '',
  imdb_votes: '',
  poster: '',
})

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  posterFile.value = file
  const reader = new FileReader()
  reader.onload = (loadEvent) => {
    const result = loadEvent.target?.result as string
    posterPreview.value = result
    posterBase64.value = result
    movieForm.poster = result
  }
  reader.readAsDataURL(file)
}

const removePoster = () => {
  posterFile.value = null
  posterPreview.value = ''
  posterBase64.value = ''
  movieForm.poster = ''
}

const handleSearchMovie = () => console.log('جستجو:', searchQuery.value)
const resetSearch = () => {
  searchQuery.value = ''
}

const resetForm = () => {
  Object.assign(movieForm, {
    title: '',
    imdb_id: '',
    country: '',
    year: new Date().getFullYear(),
    director: '',
    imdb_rating: '',
    imdb_votes: '',
    poster: '',
  })
  removePoster()
}

const submitMovie = async () => {
  if (!movieForm.title || !movieForm.imdb_id || !movieForm.country || !movieForm.year) {
    errorMessage.value = 'لطفاً تمام فیلدهای اجباری را پر کنید'
    window.setTimeout(() => (errorMessage.value = ''), 5000)
    return
  }
  isLoading.value = true
  errorMessage.value = ''
  successMessage.value = ''
  try {
    await movieApi.createMovie(movieForm)
    successMessage.value = 'فیلم با موفقیت ثبت شد!'
    window.setTimeout(() => {
      resetForm()
      addMovie.value = false
    }, 2000)
  } catch {
    errorMessage.value = 'خطای غیرمنتظره در ثبت فیلم'
  } finally {
    isLoading.value = false
    window.setTimeout(() => {
      errorMessage.value = ''
      successMessage.value = ''
    }, 5000)
  }
}

const fields = [
  { key: 'imdb_id', label: 'شناسه فیلم در IMDB', icon: Hash, required: true },
  { key: 'country', label: 'کشور سازنده فیلم', icon: Globe, required: true },
  { key: 'year', label: 'سال ساخت فیلم', icon: CalendarBlank, required: true },
  { key: 'director', label: 'نام کارگردان فیلم', icon: User, required: false },
  { key: 'imdb_rating', label: 'امتیاز فیلم در IMDB', icon: Star, required: false },
  { key: 'imdb_votes', label: 'تعداد رأی فیلم در IMDB', icon: CheckCircle, required: false },
] as const
</script>

<template>
  <div class="page-stack">
    <Toolbar title="ثبت فیلم جدید">
      <template #items>
        <div class="search-input"><BaseInput placeholder="جستجو ..." v-model="searchQuery" /></div>
        <button class="toolbar-btn toolbar-btn--blue" @click="handleSearchMovie">
          <MagnifyingGlass :size="16" weight="bold" /><span>جستجو</span>
        </button>
        <button class="toolbar-btn toolbar-btn--muted" @click="resetSearch" aria-label="بازآوری">
          <ArrowClockwise :size="17" />
        </button>
      </template>
    </Toolbar>

    <section class="add-movie-shell" :class="{ 'add-movie-shell--open': addMovie }">
      <aside class="intro-panel">
        <div class="intro-panel__content">
          <div class="intro-icon"><FilmSlate :size="43" weight="duotone" /></div>
          <span class="eyebrow">آرشیو فیلم‌ها</span>
          <h2>افزودن فیلم جدید</h2>
          <p>اطلاعات فیلم مورد نظر را وارد و پوستر آن را به آرشیو اضافه کنید.</p>
          <div class="benefits">
            <div>
              <span><Check :size="14" weight="bold" /></span>ثبت سریع و آسان اطلاعات فیلم
            </div>
            <div>
              <span><Check :size="14" weight="bold" /></span>اتصال خودکار به پایگاه داده IMDB
            </div>
            <div>
              <span><Check :size="14" weight="bold" /></span>آپلود پوستر با فرمت Base64
            </div>
            <div>
              <span><Check :size="14" weight="bold" /></span>اعتبارسنجی خودکار فیلدها
            </div>
          </div>
        </div>
        <div class="intro-actions">
          <button class="primary-cta" @click="addMovie = true">
            <Plus :size="19" weight="bold" />{{
              addMovie ? 'فرم آماده ثبت است' : 'شروع ثبت فیلم جدید'
            }}
          </button>
          <button v-if="!addMovie" class="secondary-cta">
            <MagnifyingGlass :size="18" />جستجوی فیلم
          </button>
        </div>
      </aside>

      <Transition name="form-slide">
        <form v-if="addMovie" class="movie-form" @submit.prevent="submitMovie">
          <div class="form-heading">
            <div>
              <span>مشخصات فیلم</span>
              <h3>اطلاعات اصلی را تکمیل کنید</h3>
            </div>
            <button type="button" class="icon-btn" aria-label="بستن فرم" @click="addMovie = false">
              <X :size="18" />
            </button>
          </div>

          <div v-if="errorMessage" class="notice notice--error">
            <X :size="18" weight="bold" />{{ errorMessage }}
          </div>
          <div v-if="successMessage" class="notice notice--success">
            <CheckCircle :size="18" weight="fill" />{{ successMessage }}
          </div>

          <div class="form-fields">
            <div class="field-row field-row--full">
              <span class="field-icon"><FilmSlate :size="20" weight="duotone" /></span>
              <BaseInput
                label-width="120px"
                label="نام فیلم *"
                v-model="movieForm.title"
                placeholder="مثلاً The Godfather"
              />
            </div>
            <div v-for="field in fields" :key="field.key" class="field-row">
              <span class="field-icon"
                ><component :is="field.icon" :size="20" weight="duotone"
              /></span>
              <BaseInput
                label-width="120px"
                :label="`${field.label}${field.required ? ' *' : ''}`"
                v-model="movieForm[field.key]"
              />
            </div>
          </div>

          <div class="upload-section">
            <div class="upload-heading">
              <span class="field-icon"><Image :size="20" weight="duotone" /></span>
              <div>
                <strong>پوستر فیلم</strong><small>فایل JPG یا PNG تا حداکثر ۲ مگابایت</small>
              </div>
            </div>
            <div class="poster-area">
              <div v-if="posterPreview" class="poster-preview">
                <img :src="posterPreview" alt="پیش‌نمایش پوستر فیلم" />
                <button type="button" aria-label="حذف پوستر" @click="removePoster">
                  <X :size="15" weight="bold" />
                </button>
              </div>
              <label
                class="dropzone"
                :class="{ 'dropzone--uploaded': posterPreview }"
                for="poster-upload"
              >
                <input id="poster-upload" type="file" accept="image/*" @change="handleFileUpload" />
                <span class="dropzone__icon"><UploadSimple :size="25" weight="duotone" /></span>
                <span
                  ><strong>{{ posterFile ? posterFile.name : 'انتخاب یا آپلود پوستر فیلم' }}</strong
                  ><small>{{
                    posterFile
                      ? `${(posterFile.size / 1024).toFixed(1)} KB`
                      : 'برای انتخاب فایل کلیک کنید'
                  }}</small></span
                >
                <CheckCircle v-if="posterFile" class="uploaded-check" :size="22" weight="fill" />
              </label>
            </div>
          </div>

          <div class="form-actions">
            <button
              type="button"
              class="cancel-btn"
              :disabled="isLoading"
              @click="addMovie = false"
            >
              انصراف
            </button>
            <button type="submit" class="submit-btn" :disabled="isLoading">
              <SpinnerGap v-if="isLoading" class="spin" :size="18" /><FloppyDisk
                v-else
                :size="18"
                weight="duotone"
              />{{ isLoading ? 'در حال ثبت...' : 'ثبت فیلم' }}
            </button>
          </div>
        </form>
      </Transition>
    </section>
  </div>
</template>

<style scoped>
.page-stack {
  height: calc(100vh - 48px);
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.page-stack :deep(.toolbar) {
  flex: 0 0 auto;
}
.search-input {
  width: 300px;
}
.toolbar-btn {
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 700;
  transition: 180ms ease;
}
.toolbar-btn--blue {
  color: white;
  background: #4679c7;
}
.toolbar-btn--blue:hover {
  background: #3568b5;
  transform: translateY(-1px);
}
.toolbar-btn--muted {
  min-width: 40px;
  color: #514957;
  background: #eeeaf1;
}
.toolbar-btn--muted:hover {
  color: #7e22ce;
  background: #f3e8ff;
}
.add-movie-shell {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px;
  background: white;
  border: 1px solid #e8e5ee;
  border-radius: 18px;
  box-shadow: 0 10px 35px rgba(48, 37, 58, 0.055);
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.add-movie-shell--open {
  grid-template-columns: minmax(270px, 0.72fr) minmax(520px, 2fr);
}
.intro-panel {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100%;
  padding: 34px;
  background: linear-gradient(145deg, #faf7ff, #f4ecff);
  border: 1px solid #eadcf8;
  border-radius: 15px;
}
.intro-panel::before {
  content: '';
  position: absolute;
  top: -100px;
  left: -80px;
  width: 240px;
  height: 240px;
  background: rgba(168, 85, 247, 0.09);
  border-radius: 50%;
}
.intro-panel__content,
.intro-actions {
  position: relative;
  z-index: 1;
}
.intro-icon {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  color: white;
  background: linear-gradient(145deg, #a855f7, #7e22ce);
  border-radius: 21px;
  box-shadow: 0 14px 28px rgba(126, 34, 206, 0.23);
}
.eyebrow {
  color: #9333ea;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.05em;
}
.intro-panel h2 {
  margin: 5px 0;
  color: #34273f;
  font-size: 21px;
  font-weight: 800;
}
.intro-panel p {
  max-width: 420px;
  margin: 0;
  color: #817489;
  font-size: 12px;
  line-height: 2;
}
.benefits {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin-top: 28px;
}
.benefits div {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #675e6e;
  font-size: 11px;
}
.benefits span {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #059669;
  background: #dff8ee;
  border-radius: 50%;
}
.add-movie-shell--open .benefits {
  flex-direction: column;
}
.intro-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 28px;
}
.primary-cta,
.secondary-cta {
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 17px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  transition: 180ms ease;
}
.primary-cta {
  color: white;
  background: linear-gradient(110deg, #9333ea, #7e22ce);
  border: 0;
  box-shadow: 0 9px 20px rgba(126, 34, 206, 0.2);
}
.primary-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(126, 34, 206, 0.27);
}
.secondary-cta {
  color: #7e22ce;
  background: white;
  border: 1px solid #cfa8ef;
}
.secondary-cta:hover {
  background: #f8f0ff;
}
.movie-form {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 8px 12px 2px;
}
.form-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 2px 17px;
  border-bottom: 1px solid #eeeaf1;
}
.form-heading span {
  color: #9333ea;
  font-size: 10px;
  font-weight: 700;
}
.form-heading h3 {
  margin: 2px 0 0;
  color: #3c3442;
  font-size: 16px;
  font-weight: 800;
}
.icon-btn {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  color: #776e7e;
  background: #f3f1f5;
  border: 0;
  border-radius: 9px;
  cursor: pointer;
}
.icon-btn:hover {
  color: #dc2626;
  background: #fee2e2;
}
.notice {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
}
.notice--error {
  color: #b91c1c;
  background: #fef2f2;
  border: 1px solid #fecaca;
}
.notice--success {
  color: #047857;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
}
.form-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 20px;
}
.field-row {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  padding: 14px 2px;
  border-bottom: 1px solid #f0edf2;
}
.field-row--full {
  grid-column: 1/-1;
}
.field-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  color: #9333ea;
  background: #f7effe;
  border-radius: 9px;
}
.upload-section {
  padding: 15px 2px;
}
.upload-heading {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 10px;
}
.upload-heading div {
  display: flex;
  flex-direction: column;
}
.upload-heading strong {
  color: #554c5c;
  font-size: 12px;
}
.upload-heading small {
  color: #99909f;
  font-size: 9px;
}
.poster-area {
  display: flex;
  gap: 10px;
}
.poster-preview {
  position: relative;
  width: 82px;
  height: 80px;
  flex: 0 0 auto;
}
.poster-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border: 2px solid #d8b4fe;
  border-radius: 11px;
}
.poster-preview button {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 23px;
  height: 23px;
  display: grid;
  place-items: center;
  color: white;
  background: #ef4444;
  border: 2px solid white;
  border-radius: 50%;
  cursor: pointer;
}
.dropzone {
  min-height: 80px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  padding: 12px;
  color: #756c7c;
  background: #fcfbfd;
  border: 1.5px dashed #d6cfdb;
  border-radius: 12px;
  cursor: pointer;
  transition: 180ms ease;
}
.dropzone:hover {
  color: #7e22ce;
  background: #fbf7ff;
  border-color: #a855f7;
}
.dropzone input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}
.dropzone__icon {
  color: #9a90a1;
}
.dropzone > span {
  display: flex;
  flex-direction: column;
}
.dropzone strong {
  font-size: 11px;
}
.dropzone small {
  color: #a39aa9;
  font-size: 9px;
}
.dropzone--uploaded {
  background: #f0fdf8;
  border-color: #6ee7b7;
}
.uploaded-check {
  margin-right: auto;
  color: #10b981;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #eeeaf1;
}
.cancel-btn,
.submit-btn {
  min-height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 17px;
  border: 0;
  border-radius: 9px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 800;
}
.cancel-btn {
  color: #625a68;
  background: #ece9ef;
}
.cancel-btn:hover {
  background: #dfdbe3;
}
.submit-btn {
  color: white;
  background: linear-gradient(110deg, #9333ea, #7e22ce);
  box-shadow: 0 7px 16px rgba(126, 34, 206, 0.18);
}
.submit-btn:hover {
  transform: translateY(-1px);
}
.submit-btn:disabled,
.cancel-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.form-slide-enter-active {
  transition: all 0.3s ease;
}
.form-slide-enter-from {
  opacity: 0;
  transform: translateX(12px);
}
@media (max-width: 1150px) {
  .add-movie-shell--open {
    grid-template-columns: 1fr;
  }
  .add-movie-shell--open .intro-panel {
    min-height: auto;
  }
  .add-movie-shell--open .benefits {
    flex-direction: row;
  }
  .movie-form {
    min-height: 600px;
  }
}
@media (max-width: 900px) {
  .page-stack {
    height: calc(100vh - 36px);
  }
}
@media (max-width: 720px) {
  .page-stack {
    height: calc(100vh - 106px);
  }
  .add-movie-shell {
    padding: 10px;
  }
  .intro-panel {
    padding: 24px 20px;
  }
  .form-fields {
    grid-template-columns: 1fr;
  }
  .field-row--full {
    grid-column: auto;
  }
  .movie-form {
    padding: 6px;
  }
  .toolbar-btn span {
    display: none;
  }
  .toolbar-btn {
    min-width: 40px;
    padding: 0 10px;
  }
  .search-input {
    width: auto;
  }
  .poster-area {
    flex-direction: column;
  }
  .poster-preview {
    width: 100%;
    height: 150px;
  }
}
</style>

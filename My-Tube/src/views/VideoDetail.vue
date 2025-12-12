<template>
  <div class="container mt-4" v-if="video">
    <div class="mb-3">
      <button class="btn btn-link text-decoration-none text-dark p-0" @click="goBack">
        <i class="bi bi-arrow-left"></i> ← 뒤로가기
      </button>
    </div>

    <div class="ratio ratio-16x9 mb-4">
      <iframe :src="videoUrl" title="YouTube video player" frameborder="0" allowfullscreen></iframe>
    </div>

    <div class="card">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h3 class="card-title">{{ video.snippet.title }}</h3>
          
          <button 
            class="btn" 
            :class="isVideoSaved ? 'btn-secondary' : 'btn-primary'" 
            @click="onToggleSave"
          >
            {{ isVideoSaved ? '저장 취소' : '동영상 저장' }}
          </button>
        </div>
        
        <h6 class="card-subtitle mb-3 text-muted">
          {{ video.snippet.channelTitle }} · {{ formattedDate }}
        </h6>
        <hr>
        <p class="card-text description-text">{{ video.snippet.description }}</p>
      </div>
    </div>
  </div>
  </template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getVideoDetail } from '@/api/youtube'
import { useYoutubeStore } from '@/stores/youtubeStore' // Store 임포트

const route = useRoute()
const router = useRouter()
const store = useYoutubeStore() // Store 사용

const video = ref(null)

// ... 기존 computed 함수들 (videoUrl, formattedDate) ...
const videoUrl = computed(() => `https://www.youtube.com/embed/${route.params.id}`)
const formattedDate = computed(() => video.value ? new Date(video.value.snippet.publishedAt).toLocaleDateString() : '')

// [추가됨] 현재 영상이 저장되었는지 확인
const isVideoSaved = computed(() => {
  if (!video.value) return false
  return store.isSaved(video.value.id) // 상세정보의 id는 string
})

// [추가됨] 저장/취소 버튼 핸들러
const onToggleSave = () => {
  if (video.value) {
    store.toggleSaveVideo(video.value)
  }
}

onMounted(async () => {
  video.value = await getVideoDetail(route.params.id)
})
const goBack = () => router.go(-1)
</script>
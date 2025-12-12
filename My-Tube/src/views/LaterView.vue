<template>
  <div class="container mt-4">
    <h2 class="mb-4">나중에 볼 동영상</h2>

    <div v-if="store.savedVideos.length > 0" class="row">
      <div 
        v-for="video in store.savedVideos" 
        :key="video.id.videoId" 
        class="col-12 col-md-6 col-lg-4 mb-4"
      >
        <div class="card h-100">
          <img 
            :src="video.snippet.thumbnails.medium.url" 
            class="card-img-top" 
            alt="thumbnail"
            @click="goToDetail(video.id.videoId)"
            style="cursor: pointer;"
          >
          <div class="card-body d-flex flex-column">
            <h5 class="card-title text-truncate" @click="goToDetail(video.id.videoId)" style="cursor: pointer;">
              {{ video.snippet.title }}
            </h5>
            <p class="card-text text-muted">{{ video.snippet.channelTitle }}</p>
            
            <button class="btn btn-danger mt-auto" @click="removeVideo(video)">
              삭제
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center mt-5">
      <p class="fs-4 text-muted">등록된 비디오 없음</p>
    </div>
  </div>
</template>

<script setup>
import { useYoutubeStore } from '@/stores/youtubeStore'
import { useRouter } from 'vue-router'

const store = useYoutubeStore()
const router = useRouter()

// 상세 페이지 이동
const goToDetail = (videoId) => {
  router.push({ name: 'videoDetail', params: { id: videoId } })
}

// 영상 삭제 (store 액션 재사용 - toggle이므로 있으면 삭제됨)
const removeVideo = (video) => {
  const confirmDelete = confirm('정말 삭제하시겠습니까?')
  if (confirmDelete) {
    store.toggleSaveVideo(video)
  }
}
</script>
<template>
  <div class="container mt-4">
    <h2 class="mb-4">비디오 검색</h2> <div class="input-group mb-5">
      <span class="input-group-text"><i class="bi bi-search"></i></span>
      <input 
        type="text" 
        class="form-control" 
        placeholder="검색어를 입력하세요" 
        v-model="keyword"
        @keyup.enter="onSearch"
      >
      <button class="btn btn-success" @click="onSearch">찾기</button>
    </div>

    <div v-if="videos.length > 0" class="row">
      <VideoCard 
        v-for="video in videos" 
        :key="video.id.videoId" 
        :video="video" 
      />
    </div>

    <div v-else-if="searched" class="text-center mt-5">
      <p>검색 결과가 없습니다.</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { searchYoutube } from '@/api/youtube'
import VideoCard from '@/components/VideoCard.vue'

const keyword = ref('')
const videos = ref([])
const searched = ref(false) // 검색 시도 여부 확인용

const onSearch = async () => {
  if (!keyword.value.trim()) return
  
  // API 호출 및 결과 저장 
  const items = await searchYoutube(keyword.value)
  videos.value = items
  searched.value = true
}
</script>
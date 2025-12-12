<template>
  <div class="col-12 col-md-6 col-lg-4 mb-4"> <div class="card h-100 video-card" @click="goToDetail">
      <img 
        :src="video.snippet.thumbnails.medium.url" 
        class="card-img-top" 
        alt="thumbnail"
      >
      <div class="card-body">
        <h5 class="card-title text-truncate" v-html="video.snippet.title"></h5>
        <p class="card-text text-muted">{{ video.snippet.channelTitle }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

// 부모 컴포넌트로부터 video 객체를 받음
const props = defineProps({
  video: {
    type: Object,
    required: true
  }
})

const router = useRouter()

// 카드 클릭 시 상세 페이지로 이동 [cite: 48, 51]
const goToDetail = () => {
  const videoId = props.video.id.videoId
  router.push({ 
    name: 'videoDetail', 
    params: { id: videoId } 
  })
}
</script>

<style scoped>
.video-card {
  cursor: pointer;
  transition: transform 0.2s;
}
.video-card:hover {
  transform: scale(1.03); /* 마우스 올렸을 때 살짝 커짐 효과 */
}
</style>
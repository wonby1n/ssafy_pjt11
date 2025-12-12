import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useYoutubeStore = defineStore('youtube', () => {
  // 1. Local Storage에서 초기 데이터 로드 (없으면 빈 배열) [cite: 64]
  const savedVideos = ref(JSON.parse(localStorage.getItem('savedVideos')) || [])

  // 2. 비디오 저장/삭제 토글 액션
  const toggleSaveVideo = (videoObj) => {
    // 저장할 데이터 객체 구조화 (필수 정보: ID, 제목, 썸네일) [cite: 65]
    // 상세 페이지(API)와 검색 결과(API)의 데이터 구조 차이를 통일
    const videoId = typeof videoObj.id === 'string' ? videoObj.id : videoObj.id.videoId
    
    const idx = savedVideos.value.findIndex(v => v.id.videoId === videoId)

    if (idx > -1) {
      // 이미 존재하면 삭제 (저장 취소)
      savedVideos.value.splice(idx, 1)
    } else {
      // 없으면 추가
      // VideoCard에서 에러 없이 쓰기 위해 데이터 구조를 검색 결과와 맞춤
      const newVideo = {
        id: { videoId: videoId },
        snippet: {
          title: videoObj.snippet.title,
          channelTitle: videoObj.snippet.channelTitle,
          thumbnails: videoObj.snippet.thumbnails,
          publishedAt: videoObj.snippet.publishedAt
        }
      }
      savedVideos.value.push(newVideo)
    }
  }

  // 3. 특정 비디오가 저장되었는지 확인 (버튼 상태용)
  const isSaved = (videoId) => {
    return savedVideos.value.some(v => v.id.videoId === videoId)
  }

  // 4. 상태 변경 시 Local Storage 자동 업데이트 [cite: 64]
  watch(savedVideos, (newVal) => {
    localStorage.setItem('savedVideos', JSON.stringify(newVal))
  }, { deep: true })

  return { savedVideos, toggleSaveVideo, isSaved }
})
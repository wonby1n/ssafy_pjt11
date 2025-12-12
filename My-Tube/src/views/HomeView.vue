<template>
  <div class="home-container">
    <div class="p-5 mb-4 bg-light rounded-3 shadow-sm text-center hero-banner">
      <div class="container-fluid py-5">
        <h1 class="display-5 fw-bold text-danger">MyTube</h1>
        <p class="col-md-8 fs-4 mx-auto">
          YouTube API를 활용한 나만의 동영상 보관함.<br>
          원하는 영상을 검색하고, 나중에 볼 목록에 저장하세요.
        </p>
        <div class="d-flex justify-content-center gap-3 mt-4">
          <RouterLink to="/search" class="btn btn-danger btn-lg px-4 gap-3">
            <i class="bi bi-search"></i> 영상 검색하기
          </RouterLink>
          <RouterLink to="/later" class="btn btn-outline-secondary btn-lg px-4">
            <i class="bi bi-bookmark-check"></i> 저장 목록 보기
          </RouterLink>
        </div>
      </div>
    </div>

    <div class="row align-items-md-stretch mt-5">
      <div class="col-md-4 mb-4">
        <div class="h-100 p-4 text-white bg-dark rounded-3 d-flex flex-column align-items-center text-center">
          <i class="bi bi-youtube fs-1 mb-3 text-danger"></i>
          <h2>빠른 검색</h2>
          <p>
            YouTube Data API v3를 통해 최신 동영상을 실시간으로 검색하고 
            썸네일과 정보를 확인하세요.
          </p>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="h-100 p-4 bg-body-tertiary border rounded-3 d-flex flex-column align-items-center text-center">
          <i class="bi bi-play-circle-fill fs-1 mb-3 text-primary"></i>
          <h2>영상 시청</h2>
          <p>
            깔끔한 상세 페이지에서 광고 없이 영상을 시청하고 
            채널 정보와 상세 설명을 확인해보세요.
          </p>
        </div>
      </div>

      <div class="col-md-4 mb-4">
        <div class="h-100 p-4 text-white bg-secondary rounded-3 d-flex flex-column align-items-center text-center">
          <i class="bi bi-hdd-network fs-1 mb-3"></i>
          <h2>로컬 저장</h2>
          <p>
            로그인 없이도 Local Storage를 이용해 
            나중에 보고 싶은 영상을 안전하게 보관할 수 있습니다.
          </p>
        </div>
      </div>
    </div>

    <footer class="pt-3 mt-4 text-muted border-top text-center">
      Created with Vue 3 & Bootstrap 5 · SSAFY Project
    </footer>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.hero-banner {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

/* 카드 호버 효과 */
.col-md-4 > div {
  transition: transform 0.3s ease;
}
.col-md-4 > div:hover {
  transform: translateY(-5px);
}
</style>
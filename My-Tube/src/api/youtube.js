import axios from 'axios'

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY
const API_URL = 'https://www.googleapis.com/youtube/v3'

// 1. 검색 API 함수 (F01)
export const searchYoutube = async (keyword) => {
  try {
    const response = await axios.get(`${API_URL}/search`, {
      params: {
        key: API_KEY,
        part: 'snippet', 
        q: keyword,      
        type: 'video',   
        maxResults: 10   
      }
    })
    return response.data.items
  } catch (error) {
    console.error('API Error:', error)
    return []
  }
}

// 2. 상세 영상 정보 가져오기 (F02)
export const getVideoDetail = async (videoId) => {
  try {
    const response = await axios.get(`${API_URL}/videos`, {
      params: {
        key: API_KEY,
        part: 'snippet', // 제목, 설명, 채널명 등이 포함됨
        id: videoId
      }
    })
    // 결과 배열의 첫 번째 아이템 반환 (ID 검색이므로 1개만 옴)
    return response.data.items[0]
  } catch (error) {
    console.error('API Error:', error)
    return null
  }
}
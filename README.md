# 🎬 MyTube  
### Vue.js 기반 관심 종목 영상 검색 서비스

---

## 📅 프로젝트 개요

- **프로젝트명**: 관심 종목 영상 검색 서비스 (MyTube)
- **진행 기간**: 2025.12.12
- **목표**
  - YouTube Data API v3를 활용한 영상 검색
  - 영상 시청 기능 구현
  - ‘나중에 볼 영상’ 저장 기능을 포함한 SPA(Single Page Application) 구현
- **팀원**: 손효지, 조하원

---

## 🛠 사용 기술 및 도구 (Tech Stack)

### Frontend
- Vue.js 3 (Composition API)
- Vue Router
- Pinia

### Styling
- Bootstrap 5

### API / Network
- YouTube Data API v3
- Axios

### Environment
- Node.js v24
- Vite

### Tools
- VS Code
- Git / GitLab

---

## 💻 구현 기능 설명 (Implementation)

### 1️⃣ 메인 화면 (Home)

- 서비스의 핵심 기능을 소개하는 랜딩 페이지
- **검색하기**, **저장 목록** 페이지로 이동 가능한 버튼 제공

---

### 2️⃣ 동영상 검색 (Search) — **[F01]**

**기능**
- YouTube Search API를 활용한 키워드 기반 영상 검색

**구현 내용**
- 사용자가 검색어 입력 후 Enter 입력 시 API 요청
- `axios`를 사용하여 YouTube Search API 호출
- 응답 JSON 데이터에서 아래 정보 추출
  - 썸네일
  - 제목
  - 채널명
- `VideoCard` 컴포넌트를 활용해 리스트 형태로 렌더링
- `v-model`, `@keyup.enter` 이벤트로 UX 개선

---

### 3️⃣ 동영상 상세 정보 및 시청 (Detail) — **[F02]**

**기능**
- 검색 결과 클릭 시 상세 페이지로 이동하여 영상 재생

**구현 내용**
- `vue-router`의 **Dynamic Route Matching** 사용  
  (`/video/:id`)
- `iframe` 태그로 YouTube 플레이어 임베딩
- Videos API 엔드포인트 호출하여 상세 정보 출력
  - 제목
  - 채널명
  - 상세 설명
- `useRoute`, `useRouter`를 활용한 뒤로 가기 기능 구현

---

### 4️⃣ 나중에 볼 영상 저장 / 삭제 (Later) — **[F03]**

**기능**
- 관심 영상을 로컬 스토리지에 저장 및 관리

**구현 내용**
- **Pinia Store**를 활용한 전역 상태 관리
- `localStorage`를 사용해 브라우저 종료 후에도 데이터 유지
- 저장 상태에 따라 버튼 텍스트 토글
  - 저장 전: `동영상 저장`
  - 저장 후: `저장 취소`
- 저장 목록 페이지에서 개별 영상 삭제 가능

---

## 📸 실행 화면 (Screenshots)


- 메인 화면  
![alt text](image-3.png)
- 검색 결과 화면  
![alt text](image-4.png)
- 상세 페이지  
![alt text](image-2.png)
- 나중에 볼 영상 목록  
![alt text](image-5.png)

```text
assets/
 ├─ home.png
 ├─ search.png
 ├─ detail.png
 └─ later.png
```
## 📝 학습 내용 (Learnings)
### Vue.js & 상태 관리
- 재 사용 가능한 컴포넌트(VideoCard) 설계
- 부모 → 자식 간 props 기반 데이터 전달 이해
- Pinia를 활용한 전역 상태 관리 구조 학습
### 비동기 처리 & API 연동
- Axios를 활용한 외부 API 통신
- async / await를 사용한 비동기 로직 작성
- API 요청 → 응답 → 상태 → 화면 반영 흐름 이해
### Local Storage 활용
- 서버 없이 브라우저 저장소를 활용한 CRUD 구현
- JSON.stringify, JSON.parse를 통한 데이터 직렬화 경험
### 환경 변수 관리
- API Key를 .env 파일로 분리
- .gitignore 등록을 통한 보안 관리

---
## ⚙️ 설치 및 실행 방법
### 1️⃣ 프로젝트 클론 및 의존성 설치
```bash
npm install
```
### 2️⃣ 환경 변수 설정

루트 디렉토리에 .env 파일 생성
```env
VITE_YOUTUBE_API_KEY=발급받은_API_키
```
### 3️⃣ 개발 서버 실행
```bash
npm run dev
```
---
## 💭 느낀 점
### 조하원
- YouTube API 응답 데이터 구조가 깊어 원하는 데이터 접근이 어려웠습니다
- 공식 API 문서를 직접 읽고 요청을 구성하여 실제 데이터가 출력되는 것을 경험할 수 있어서 좋았습니다.
- 향후 API 최적화까지 해보고 싶습니다.

### 손효지
- SPA 구조에서 페이지 이동 시 데이터 유지/초기화 타이밍 관리가 까다로웠습니다.
- 단순 UI 구현이 아닌 API → State → View → Storage 전체 데이터 흐름을 설계하는 것을 통해 많은 것을 배울 수 있었습니다.
- 향후에는 단순한 UI/UX를 개선하여 확장해보고 싶습니다.
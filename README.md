# DevLog SPA — React 18 + React Router + Supabase 학습·프로젝트 노트

**「버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기」** 미션 결과물입니다.  
React 18 기반 SPA 라우팅, 13종 재사용 UI 컴포넌트 분리, 커스텀 훅(`useItems`, `useItemDetail`), 전역 Context(테마·토스트 알림), 메모이제이션 최적화, 그리고 **Supabase 원격 CRUD**를 구현했습니다.

---

## 🌐 배포 URL & 저장소
- **배포 URL (Vercel)**: https://devlog-spa.vercel.app
- **GitHub 저장소**: https://github.com/kai2lot/devlog-spa

---

## 🛠 사용 기술 스택
- **Frontend**: React 18 (`react`, `react-dom`), Vite 6
- **Routing**: React Router DOM v6 (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useParams`, `useNavigate`)
- **Backend / DB**: Supabase (`@supabase/supabase-js`)
- **State & Optimization**: `useState`, `useEffect`, `useContext`, `useMemo`, `useCallback`, `React.memo`, Custom Hooks

---

## 📁 폴더 구조
```text
devlog-spa/
├── public/_redirects          # Netlify SPA 라우팅 리다이렉트
├── supabase/schema.sql        # Supabase 테이블 생성 & 초기 샘플 데이터 SQL
├── src/
│   ├── components/            # 재사용 UI 컴포넌트 13종
│   │   ├── Badge.jsx          # React.memo 적용 상태/카테고리 뱃지
│   │   ├── Button.jsx         # variant, size, loading, disabled 지원 버튼
│   │   ├── Card.jsx           # hoverable 지원 카드 컨테이너
│   │   ├── EmptyState.jsx     # 통일된 빈 상태 UI
│   │   ├── ErrorState.jsx     # 통일된 에러 상태 + 재시도 버튼 UI
│   │   ├── Input.jsx          # label, error 지원 controlled input
│   │   ├── ItemForm.jsx       # 등록/수정 공용 폼 + 실시간 미리보기
│   │   ├── ItemList.jsx       # React.memo 적용 카드 리스트
│   │   ├── Layout.jsx         # 공통 헤더·네비게이션·테마 토글·푸터
│   │   ├── LoadingState.jsx   # 통일된 로딩 스피너 UI
│   │   ├── Select.jsx         # controlled select
│   │   ├── Textarea.jsx       # controlled textarea
│   │   └── Toast.jsx          # 전역 알림 토스트
│   ├── context/
│   │   └── AppContext.jsx     # 전역 상태 (다크 모드 테마 + 토스트 알림)
│   ├── hooks/
│   │   ├── useItems.js        # 목록 조회·로딩·에러·재시도 커스텀 훅
│   │   └── useItemDetail.js   # 단건 상세 조회 커스텀 훅
│   ├── lib/
│   │   ├── supabase.js        # Supabase 클라이언트 초기화 (환경변수 기반)
│   │   └── itemsApi.js        # 원격 CRUD 함수 (fetch / create / update / delete)
│   ├── pages/                 # 라우트 단위 페이지 7개
│   │   ├── HomePage.jsx       # / (통계 요약 + 최근 노트)
│   │   ├── ItemListPage.jsx   # /items (카테고리 필터 + 검색 + 목록)
│   │   ├── ItemCreatePage.jsx # /items/new (등록 폼)
│   │   ├── ItemDetailPage.jsx # /items/:id (상세 조회 + 삭제)
│   │   ├── ItemEditPage.jsx   # /items/:id/edit (수정 폼)
│   │   ├── AboutPage.jsx      # /about (아키텍처·상태 흐름 안내)
│   │   └── NotFoundPage.jsx   # * (404 페이지)
│   ├── styles/global.css      # 라이트/다크 테마 CSS 변수 및 레이아웃 스타일
│   ├── App.jsx                # 라우터 및 전역 Provider 구성
│   └── main.jsx               # React 18 엔트리 포인트
├── .env.example               # 환경변수 템플릿 (실제 키 미포함)
├── .gitignore                 # .env, node_modules, dist 제외
├── vercel.json                # Vercel SPA 라우팅 리라이트 설정
└── package.json
```

---

## 🗺 라우트 구성 (총 6개 + 404)
| 경로 | 페이지 | 설명 |
| :--- | :--- | :--- |
| `/` | `HomePage` | 서비스 소개, 실시간 통계(`useMemo`), 최근 노트 3건 |
| `/items` | `ItemListPage` | 카테고리 필터·검색어 기반 노트 목록 조회 |
| `/items/new` | `ItemCreatePage` | 새 노트 등록 (유효성 검증 + 실시간 미리보기 + 제출 중 상태) |
| `/items/:id` | `ItemDetailPage` | 라우트 파라미터 기반 상세 조회 및 삭제 |
| `/items/:id/edit` | `ItemEditPage` | 기존 데이터 로드 후 `ItemForm` 재사용 수정 |
| `/about` | `AboutPage` | React 컴포넌트·상태·비동기 흐름 설명 |
| `*` | `NotFoundPage` | 잘못된 URL 접근 시 404 안내 화면 |

---

## 🚀 로컬 설치 및 실행 방법

### 1. Supabase 테이블 생성
1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. **SQL Editor**에 `supabase/schema.sql` 내용을 붙여넣고 **Run**을 실행합니다.
3. **Project Settings → API**에서 `Project URL`과 `anon public` 키를 복사합니다.

### 2. 환경변수 설정
`.env.example`을 복사해 프로젝트 루트에 `.env` 파일을 생성하고 값을 입력합니다.
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
> `.env`는 `.gitignore`에 등록되어 있어 GitHub에 절대 푸시되지 않습니다.

### 3. 패키지 설치 및 개발 서버 실행
```bash
npm install
npm run dev
```

### 4. 프로덕션 빌드 확인
```bash
npm run build
npm run preview
```

---

## ☁️ Vercel 배포 방법
1. 이 저장소를 GitHub에 푸시합니다.
2. [Vercel](https://vercel.com)에서 **Add New Project → GitHub 저장소 선택**합니다.
3. **Environment Variables**에 아래 2개를 등록합니다:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. **Deploy**를 클릭하면 `vercel.json` 설정과 함께 SPA 라우팅까지 자동으로 배포됩니다.

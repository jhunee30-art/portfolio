# 포트폴리오 사이트 — 설정 및 배포 가이드

## 기술 스택
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

---

## 빠른 시작

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build
npm start
```

---

## 작가 정보 수정
`src/data/works.ts` 상단의 `artistInfo` 객체를 수정합니다:

```ts
export const artistInfo: ArtistInfo = {
  name: "본인 이름",
  nameKo: "한글 이름",
  tagline: "Character Designer & Illustrator",
  bio: "자기소개",
  email: "your@email.com",
  sns: {
    twitter: "https://twitter.com/yourid",
    instagram: "https://instagram.com/yourid",
    artstation: "https://artstation.com/yourid",
    pixiv: "https://pixiv.net/users/yourid",
  },
};
```

---

## 작품 이미지 교체 방법

### 1. 이미지 파일 준비
| 종류 | 권장 사이즈 | 파일명 |
|------|------------|--------|
| 썸네일 | 800×1000px | `thumb.jpg` |
| 상세 이미지 | 1400×1800px | `full.jpg` |

### 2. 파일 배치
```
public/
  images/
    works/
      cd-001/
        thumb.jpg   ← 갤러리 그리드에 표시
        full.jpg    ← 작품 상세 페이지에 표시
      cd-002/
        thumb.jpg
        full.jpg
      ...
```

### 3. `works.ts` 경로 수정
더미 이미지(`picsum.photos`)를 로컬 이미지로 교체합니다:

```ts
{
  id: "cd-001",
  thumbnail: "/images/works/cd-001/thumb.jpg",   // ← 이렇게 변경
  fullImage: "/images/works/cd-001/full.jpg",    // ← 이렇게 변경
  ...
}
```

---

## 새 작품 추가 방법

`src/data/works.ts`의 `works` 배열에 항목을 추가합니다:

```ts
{
  id: "cd-006",                          // 고유 ID (중복 불가)
  title: "작품 제목",
  category: "character-design",         // "character-design" | "illustration" | "commercial"
  subcategory: "Character Design",      // 타입 정의 참고
  year: 2024,
  tools: ["Clip Studio Paint"],
  description: "작품 설명",
  intent: "작업 의도",
  thumbnail: "/images/works/cd-006/thumb.jpg",
  fullImage: "/images/works/cd-006/full.jpg",
  featured: false,                      // true면 홈 메인에 표시
  tags: ["fantasy", "female"],
},
```

---

## 작품 카테고리

| category | subcategory 옵션 |
|----------|-----------------|
| `character-design` | `Character Design`, `Full Illustration`, `Weapon Design`, `Costume Design` |
| `illustration` | `Mood Illustration`, `Background Illustration`, `Personal Work` |
| `commercial` | `Web Novel Cover`, `Freelance`, `Commercial Work` |

---

## Vercel 배포

### 방법 1: GitHub 연동 (권장)
1. GitHub에 저장소 생성 후 코드 푸시
2. [vercel.com](https://vercel.com) 로그인
3. "New Project" → GitHub 저장소 선택
4. Framework: **Next.js** 자동 감지
5. "Deploy" 클릭 → 완료

### 방법 2: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### 커스텀 도메인 연결
1. Vercel Dashboard → 프로젝트 → "Settings" → "Domains"
2. 도메인 입력 → DNS 설정 안내 따르기

---

## 폴더 구조

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (폰트, 메타데이터)
│   ├── globals.css         # 전역 스타일
│   ├── page.tsx            # 홈 (히어로 + 피처드 작품)
│   ├── not-found.tsx       # 404 페이지
│   ├── works/
│   │   ├── page.tsx        # 전체 작품 목록 + 필터
│   │   └── [id]/
│   │       └── page.tsx    # 작품 상세 페이지
│   ├── about/
│   │   └── page.tsx        # 작가 소개
│   └── contact/
│       └── page.tsx        # 연락처 + 의뢰 안내
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx  # 상단 내비게이션
│   │   ├── Footer.tsx      # 푸터
│   │   └── PageShell.tsx   # 페이지 래퍼
│   └── works/
│       ├── WorkCard.tsx    # 갤러리 카드
│       ├── WorksGrid.tsx   # 필터링 그리드
│       └── WorkDetail.tsx  # 작품 상세 뷰
├── data/
│   └── works.ts            # ★ 모든 작품 데이터 관리
├── lib/
│   └── utils.ts            # 유틸리티 함수
└── types/
    └── index.ts            # TypeScript 타입 정의
```

---

## 커스터마이징

### 색상 변경
`tailwind.config.ts`의 `accent` 색상을 변경합니다:
```ts
accent: {
  DEFAULT: "#B5956B",   // ← 원하는 색상으로 변경
  light: "#D4B896",
  dark: "#8C6F48",
},
```

### 폰트 변경
`src/app/layout.tsx`에서 Google Fonts 임포트를 수정합니다.
현재 사용 폰트:
- **Cormorant Garamond** (display/제목)
- **DM Sans** (본문)
- **DM Mono** (레이블/메타)

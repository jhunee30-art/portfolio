import type { Work, ArtistInfo } from "@/types";

// ============================================================
//  ARTIST INFORMATION
//  → 이 섹션을 수정하여 작가 정보를 변경하세요.
// ============================================================
export const artistInfo: ArtistInfo = {
  name: "Yuna",
  nameKo: "유나",
  tagline: "Character Designer & Illustrator",
  bio: "서브컬처 스타일의 캐릭터 디자이너 및 일러스트레이터입니다. 일본 모바일 게임풍의 여성 캐릭터, 판타지 캐릭터, 무기 디자인을 중심으로 작업하며, 웹소설 표지 및 다양한 상업 일러스트 작업 경험을 보유하고 있습니다.",
  skills: [
    "Character Design",
    "Weapon Design",
    "Costume Design",
    "Game Illustration",
    "Web Novel Cover",
    "Commercial Illustration",
  ],
  email: "your.email@example.com",
  sns: {
    twitter: "https://twitter.com/yourid",
    instagram: "https://instagram.com/yourid",
    artstation: "https://artstation.com/yourid",
    pixiv: "https://pixiv.net/users/yourid",
  },
};

// ============================================================
//  WORKS DATA
//  → 이미지 교체 방법:
//    1. /public/images/works/[id]/ 폴더 생성
//    2. thumb.jpg (썸네일, 권장 800×1000px)
//    3. full.jpg  (상세보기, 권장 1400×1800px)
//    4. 아래 thumbnail / fullImage 경로는 자동으로 연결됩니다.
//
//  → 더미 이미지: 실제 이미지 교체 전까지 picsum.photos 사용
// ============================================================
export const works: Work[] = [
  // ── CHARACTER DESIGN ──────────────────────────────────────
  {
    id: "cd-001",
    title: "Seraphine · Arcane Knight",
    category: "character-design",
    subcategory: "Character Design",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "성검을 수호하는 천사 기사단의 대장 캐릭터 디자인. 신성한 갑옷과 날개 모티프를 결합하여 강인함과 우아함을 동시에 표현했습니다.",
    intent:
      "모바일 RPG의 SSR 캐릭터를 상정하여 디자인했습니다. 원거리에서도 실루엣으로 캐릭터성이 전달되도록 큰 날개와 망토를 배치하고, 가까이서 볼 때는 정교한 엔그레이빙 디테일이 돋보이도록 레이어를 구성했습니다.",
    thumbnail: "https://picsum.photos/seed/cd001/800/1000",
    fullImage: "https://picsum.photos/seed/cd001full/1400/1800",
    featured: true,
    tags: ["fantasy", "armor", "angel", "RPG", "female"],
  },
  {
    id: "cd-002",
    title: "Lira · Shadow Dancer",
    category: "character-design",
    subcategory: "Character Design",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "어둠을 다루는 무희 캐릭터. 경량 전투복과 레이어드 스커트를 통해 유동적인 움직임을 표현했습니다.",
    intent:
      "빠른 속도감과 신비로운 분위기를 강조하기 위해 보라색-검정 계열의 색상 구성을 선택했습니다. 실루엣의 날카로움과 천 소재의 흐름이 대비를 이루도록 설계했습니다.",
    thumbnail: "https://picsum.photos/seed/cd002/800/1000",
    fullImage: "https://picsum.photos/seed/cd002full/1400/1800",
    featured: true,
    tags: ["fantasy", "dancer", "dark", "female", "mobile game"],
  },
  {
    id: "cd-003",
    title: "Solaris Blade · Sacred Sword",
    category: "character-design",
    subcategory: "Weapon Design",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "태양 신전의 성검 시리즈 무기 디자인. 3종 연작으로 단검, 장검, 대검을 각각 설계했습니다.",
    intent:
      "게임 내 제작 가이드라인을 상정하여 실루엣 식별성, 재질 표현, 파티클 이펙트 영역을 구분하여 설계했습니다.",
    thumbnail: "https://picsum.photos/seed/cd003/800/1000",
    fullImage: "https://picsum.photos/seed/cd003full/1400/1800",
    featured: false,
    tags: ["weapon", "sword", "fantasy", "game asset"],
  },
  {
    id: "cd-004",
    title: "Winter Court · Costume Series",
    category: "character-design",
    subcategory: "Costume Design",
    year: 2023,
    tools: ["Clip Studio Paint"],
    description:
      "동계 귀족 테마 의상 시리즈. 정장형, 전투형, 일상형 3종을 하나의 캐릭터로 설계했습니다.",
    intent:
      "같은 캐릭터의 다른 상황을 보여주는 스킨 시리즈를 기획했습니다. 공통된 색상 팔레트와 모티프를 유지하면서 각 상황에 맞는 실루엣 변화를 주었습니다.",
    thumbnail: "https://picsum.photos/seed/cd004/800/1000",
    fullImage: "https://picsum.photos/seed/cd004full/1400/1800",
    featured: false,
    tags: ["costume", "winter", "noble", "series"],
  },
  {
    id: "cd-005",
    title: "Elara · Full Body Illustration",
    category: "character-design",
    subcategory: "Full Illustration",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "마법사 캐릭터 전신 일러스트. 마법 발동 순간을 포착하여 동적인 포즈와 광원 효과를 연출했습니다.",
    intent:
      "게임 카드 일러스트를 상정한 구도로, 하단에 카드 UI가 배치될 영역을 고려하여 캐릭터 배치와 배경 구성을 설계했습니다.",
    thumbnail: "https://picsum.photos/seed/cd005/800/1000",
    fullImage: "https://picsum.photos/seed/cd005full/1400/1800",
    featured: true,
    tags: ["mage", "fantasy", "fullbody", "card illustration"],
  },

  // ── ILLUSTRATION ──────────────────────────────────────────
  {
    id: "il-001",
    title: "Twilight Garden",
    category: "illustration",
    subcategory: "Mood Illustration",
    year: 2024,
    tools: ["Clip Studio Paint"],
    description:
      "석양이 지는 마법 정원 속 소녀의 한 장면. 따뜻한 분위기와 몽환적인 식물 디테일을 담았습니다.",
    intent:
      "이야기가 있는 한 장면처럼 느껴지도록 구도를 설계했습니다. 캐릭터보다 배경과 빛이 주인공이 되는 일러스트를 목표로 했습니다.",
    thumbnail: "https://picsum.photos/seed/il001/800/1000",
    fullImage: "https://picsum.photos/seed/il001full/1400/1800",
    featured: true,
    tags: ["mood", "garden", "sunset", "personal"],
  },
  {
    id: "il-002",
    title: "Frozen Library",
    category: "illustration",
    subcategory: "Background Illustration",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "얼어붙은 고대 도서관을 배경으로 한 일러스트. 광원과 원근감을 활용해 깊이감을 표현했습니다.",
    intent:
      "배경 일러스트레이터로서의 역량을 보여주기 위한 작업입니다. 캐릭터와 배경이 균형 있게 공존하는 구도를 목표로 했습니다.",
    thumbnail: "https://picsum.photos/seed/il002/800/1000",
    fullImage: "https://picsum.photos/seed/il002full/1400/1800",
    featured: false,
    tags: ["background", "library", "winter", "atmospheric"],
  },
  {
    id: "il-003",
    title: "Cherry Blossom Duel",
    category: "illustration",
    subcategory: "Personal Work",
    year: 2023,
    tools: ["Clip Studio Paint"],
    description:
      "벚꽃 흩날리는 고성 앞의 결투 장면. 화면 분할 구도와 속도감 있는 연출을 시도한 개인 작업입니다.",
    intent:
      "스토리텔링이 담긴 동적인 장면을 표현하고 싶었습니다. 일본 사무라이 미학과 판타지 요소를 결합하여 독자적인 세계관을 구성했습니다.",
    thumbnail: "https://picsum.photos/seed/il003/800/1000",
    fullImage: "https://picsum.photos/seed/il003full/1400/1800",
    featured: false,
    tags: ["action", "sakura", "duel", "personal"],
  },

  // ── COMMERCIAL ────────────────────────────────────────────
  {
    id: "cm-001",
    title: "『빙하의 마녀』 웹소설 표지",
    category: "commercial",
    subcategory: "Web Novel Cover",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "판타지 로맨스 웹소설 표지 일러스트. 주인공 마녀의 첫 등장 장면을 담은 표지입니다.",
    intent:
      "웹소설 플랫폼의 썸네일 가독성을 고려하여 캐릭터를 중앙 상단에 배치하고, 타이틀 텍스트 영역을 하단에 확보했습니다. 냉혹하면서도 아름다운 주인공의 이중적 매력을 표현했습니다.",
    thumbnail: "https://picsum.photos/seed/cm001/800/1000",
    fullImage: "https://picsum.photos/seed/cm001full/1400/1800",
    featured: true,
    tags: ["web novel", "cover", "romance fantasy", "commercial"],
  },
  {
    id: "cm-002",
    title: "『검의 서약』 시리즈 표지",
    category: "commercial",
    subcategory: "Web Novel Cover",
    year: 2024,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "무협 판타지 웹소설 시리즈 1~3권 표지 작업. 통일된 레이아웃과 각 권의 독립적인 분위기를 동시에 구현했습니다.",
    intent:
      "시리즈물의 연속성을 위해 동일한 프레임 구조를 유지하면서, 각 권의 주요 사건을 반영한 색조 변화로 차별화했습니다.",
    thumbnail: "https://picsum.photos/seed/cm002/800/1000",
    fullImage: "https://picsum.photos/seed/cm002full/1400/1800",
    featured: false,
    tags: ["web novel", "series cover", "action fantasy", "commercial"],
  },
  {
    id: "cm-003",
    title: "모바일 게임 캐릭터 일러스트",
    category: "commercial",
    subcategory: "Commercial Work",
    year: 2023,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "인디 모바일 게임 외주 캐릭터 일러스트 작업. 메인 스토리 5종, 이벤트 2종 총 7종 납품.",
    intent:
      "클라이언트의 기존 캐릭터 시트를 기반으로 게임 UI에 최적화된 포즈와 표정 변형을 제작했습니다. 납기 일정과 수정 횟수를 엄수하여 신뢰 관계를 구축한 프로젝트입니다.",
    thumbnail: "https://picsum.photos/seed/cm003/800/1000",
    fullImage: "https://picsum.photos/seed/cm003full/1400/1800",
    featured: false,
    tags: ["mobile game", "character", "commercial", "series"],
  },
  {
    id: "cm-004",
    title: "Freelance · Card Game Artwork",
    category: "commercial",
    subcategory: "Freelance",
    year: 2023,
    tools: ["Clip Studio Paint", "Photoshop"],
    description:
      "해외 카드 게임 클라이언트 외주. 몬스터 카드 일러스트 4종 및 히어로 카드 2종 납품.",
    intent:
      "카드 포맷에 맞게 세로형 구도와 강한 원근감을 활용했습니다. 인쇄 해상도(300dpi) 요구사항에 맞춰 작업하며 색상 프로파일을 CMYK로 변환 납품했습니다.",
    thumbnail: "https://picsum.photos/seed/cm004/800/1000",
    fullImage: "https://picsum.photos/seed/cm004full/1400/1800",
    featured: false,
    tags: ["card game", "overseas client", "commercial", "monster"],
  },
];

// ── HELPERS ──────────────────────────────────────────────────
export const featuredWorks = works.filter((w) => w.featured);

export const worksByCategory = {
  "character-design": works.filter((w) => w.category === "character-design"),
  illustration: works.filter((w) => w.category === "illustration"),
  commercial: works.filter((w) => w.category === "commercial"),
};

export const getWorkById = (id: string) => works.find((w) => w.id === id);

export type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';

export type ConsultationTopicKey = 'housing' | 'farming' | 'community' | 'family';

export interface SeasonPlan {
  key: SeasonKey;
  label: string;
  months: string;
  title: string;
  handcraftedWork: string;
  preparationNote: string;
  visitorCapacity: string;
}

export interface VillagePromise {
  title: string;
  description: string;
}

export interface ConsultationGuide {
  key: ConsultationTopicKey;
  label: string;
  headline: string;
  points: string[];
  teaNote: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const FARM_IMAGES = {
  villageMorning: '/src/assets/images/orchard_village_morning_1796188802455.jpg',
  handcraftedCare: '/src/assets/images/handcrafted_fruit_care_1796188804635.jpg',
  fourSeasons: '/src/assets/images/orchard_four_seasons_1796188803407.jpg',
  teaConsultation: '/src/assets/images/countryside_tea_consultation_1796188804633.jpg',
};

export const VILLAGE_PROMISES: VillagePromise[] = [
  {
    title: '조용하고 정돈된 소규모 방문',
    description: '마을 평온을 지키기 위해 하루 최대 2팀(10명 이내)만 예약제로 맞이합니다.',
  },
  {
    title: '마을 안길 차량 통행·주차 질서',
    description: '농기계 통행에 방해되지 않도록 마을 회관 공터에 주차한 뒤 걸어서 이동합니다.',
  },
  {
    title: '마을 어르신과 함께 나누는 수확',
    description: '체험 수익과 후원금은 마을 쉼터 다과와 공동 농로 정비에 투명하게 보탭니다.',
  },
];

export const HANDCRAFTED_ACTIVITIES = [
  {
    name: '열매 봉지 씌우기 및 풀 베기',
    detail: '기계 대신 손으로 직접 한 알씩 감싸며 과일나무를 돌보는 전통 수작업 체험입니다.',
  },
  {
    name: '제철 열매 솎기(적과)와 가지 정리',
    detail: '나무가 건강하게 숨 쉴 수 있도록 작은 손길로 정성껏 가지를 다듬습니다.',
  },
  {
    name: '익은 열매 손수 따기 및 포장',
    detail: '상처 나지 않게 바구니에 담아 이웃과 나눌 수 있는 소박한 꾸러미를 만듭니다.',
  },
];

export const SEASON_PLANS: SeasonPlan[] = [
  {
    key: 'spring',
    label: '봄 (3~5월)',
    months: '3월 — 5월',
    title: '꽃눈 솎기와 새순 돌보기',
    handcraftedWork: '꽃이 핀 뒤 건강한 열매만 남기는 손 솎기 작업과 나무 밑 거름 주기',
    preparationNote: '아침저녁 쌀쌀하므로 얇은 겉옷과 목장갑을 준비해 주세요.',
    visitorCapacity: '토·일 오전 10시 / 하루 2팀',
  },
  {
    key: 'summer',
    label: '여름 (6~8월)',
    months: '6월 — 8월',
    title: '열매 봉지 씌우기와 그늘 쉼터 풀 관리',
    handcraftedWork: '햇볕과 비바람으로부터 열매를 보호하는 종이 봉지 하나씩 씌우기',
    preparationNote: '햇살이 강하니 챙 넓은 모자와 개인 물병을 꼭 지참해 주세요.',
    visitorCapacity: '토·일 오전 9시 30분 / 더위 피해 운영',
  },
  {
    key: 'autumn',
    label: '가을 (9~11월)',
    months: '9월 — 11월',
    title: '봉지 벗기기와 제철 과일 손수 수확',
    handcraftedWork: '고운 빛깔을 얻기 위해 잎사귀를 정리하고 잘 익은 열매를 직접 따기',
    preparationNote: '미끄럽지 않은 운동화와 긴팔 작업복을 입으시면 편안합니다.',
    visitorCapacity: '금·토·일 오전 10시 / 수확 체험',
  },
  {
    key: 'winter',
    label: '겨울 (12~2월)',
    months: '12월 — 2월',
    title: '겨울 전지(가지치기)와 귀촌 차담',
    handcraftedWork: '내년 농사를 준비하는 마른 가지 정리 및 원두막 따뜻한 보리차 간담회',
    preparationNote: '두툼한 방한복과 미끄럼 방지 신발을 권해드립니다.',
    visitorCapacity: '주말 사전 예약 / 차담·상담 중심',
  },
];

export const DAILY_TIMETABLE = [
  { time: '10:00', title: '도착 및 마을 인사', note: '마을 회관 주차 후 짱농장 쉼터에서 따뜻한 물 한 잔' },
  { time: '10:30', title: '손수 수작업 과수 체험', note: '농장주 안내에 따라 천천히, 무리 없이 90분간 작업' },
  { time: '12:00', title: '그늘 쉼터 휴식 및 새참', note: '제철 과일 맛보기와 마을 이야기 나누기' },
  { time: '13:30', title: '마을 산책 및 귀촌 차담', note: '희망하시는 분에 한해 귀향·귀촌 생활 현장 상담' },
];

export const BANK_ACCOUNT = {
  bank: '농협은행',
  accountNumber: '302-1234-5678-91',
  holder: '장길수 (짱농장)',
  usagePoints: [
    '방문자용 목장갑·종이봉지·전지가위 등 수작업 재료 마련',
    '마을 어르신 쉼터 차·다과 대접 및 공동 물품 나눔',
    '장마철 농로·배수로 정비 및 안전 안내 표지 유지',
  ],
};

export const CONSULTATION_GUIDES: ConsultationGuide[] = [
  {
    key: 'housing',
    label: '주거·빈집 알아보기',
    headline: '시골집은 사진보다 직접 걸어보며 물·난방·이웃을 먼저 살피셔야 합니다.',
    points: [
      '계약 전 겨울철 수도 동파 여부와 보일러 연료(기름·가스·화목) 확인하기',
      '지적도상 진입 도로가 마을 공동 도로인지 사유지인지 꼼꼼히 살피기',
      '처음부터 집을 사기보다 1~2년 단기 임대로 마을 사계절을 먼저 겪어보기',
    ],
    teaNote: '원두막에서 실제 마을 빈집 수리 경험과 주의할 점을 가감 없이 들려드립니다.',
  },
  {
    key: 'farming',
    label: '과수 농사 입문',
    headline: '큰 땅보다 손이 닿는 작은 과수원부터 시작해야 지치지 않습니다.',
    points: [
      '사과·배 등 다년생 과수는 수확까지 최소 3년 이상 걸리므로 기존 농지 승계 고려하기',
      '농기계 구입 전 지역 농기계임대사업소 활용 방법부터 익히기',
      '짱농장 1·2회 무료 체험으로 실제 허리·무릎 작업 강도를 미리 경험해 보기',
    ],
    teaNote: '계절별 실제 소요 노동 시간과 농자재 비용 현실을 표로 보여드립니다.',
  },
  {
    key: 'community',
    label: '마을 어르신과 적응',
    headline: '시골 정착의 절반은 농사 기술이고, 나머지 절반은 이웃과의 인사입니다.',
    points: [
      '마을 이장님과 어르신들께 먼저 얼굴을 비추고 이름과 인사 나누기',
      '마을 울력(공동 청소·풀 베기) 날에 작은 간식이라도 들고 함께 참여하기',
      '도시의 속도 대신 마을의 계절과 해 뜨고 지는 리듬 존중하기',
    ],
    teaNote: '우리 마을에서 어르신들과 정을 나누며 자리 잡은 생생한 이야기를 나눕니다.',
  },
  {
    key: 'family',
    label: '가족 동반 귀향·귀촌',
    headline: '혼자만의 결심보다 가족 모두가 쉴 수 있는 속도를 함께 맞추어야 합니다.',
    points: [
      '인근 면 소재지 학교, 보건소, 마트까지 차량 이동 시간 미리 체크하기',
      '주말 농촌 체류형 쉼터에서 6개월간 주말 생활부터 연습해 보기',
      '아이들과 함께 흙을 밟고 과일을 돌보는 시간을 통해 가족 의견 모으기',
    ],
    teaNote: '주변 생활 편의시설 위치와 실제 통학·병원 이용 안내 자료를 함께 봅니다.',
  },
];

export const PRE_VISIT_CHECKLIST: ChecklistItem[] = [
  { id: 'shoes', label: '발이 편하고 미끄럽지 않은 운동화', detail: '흙길과 잔디밭을 편하게 걸을 수 있는 신발' },
  { id: 'clothes', label: '흙이 묻어도 괜찮은 긴팔·긴바지', detail: '나뭇가지나 풀에 스치지 않도록 보호해 줍니다' },
  { id: 'hat', label: '햇볕을 가려줄 모자 또는 수건', detail: '사계절 야외 과수원 작업 시 유용합니다' },
  { id: 'water', label: '개인 물병(보온·보냉병)', detail: '쉼터에서 시원한 물과 따뜻한 보리차를 채워드립니다' },
];

import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  HeartHandshake,
  Home,
  MapPin,
  MessageSquareHeart,
  Phone,
  Sprout,
  Square,
  Sun,
  CalendarDays,
  ChevronRight,
} from 'lucide-react';
import {
  BANK_ACCOUNT,
  CONSULTATION_GUIDES,
  DAILY_TIMETABLE,
  FARM_IMAGES,
  HANDCRAFTED_ACTIVITIES,
  PRE_VISIT_CHECKLIST,
  SEASON_PLANS,
  VILLAGE_PROMISES,
  type ConsultationTopicKey,
  type SeasonKey,
} from './data/farmData';
import { PhotoFrame } from './components/PhotoFrame';
import { BookingModal, type BookingMode, type BookingRecord } from './components/BookingModal';

interface ResidentConsent {
  id: string;
  name: string;
  relation: '마을 주민' | '이웃·방문자';
  message: string;
  agreedAt: string;
}

const DEFAULT_CONSENTS: ResidentConsent[] = [
  {
    id: 'seed-1',
    name: '김춘자 어르신',
    relation: '마을 주민',
    message: '마을 안길 주차만 잘 지켜주면 젊은 사람들 구경 오는 게 참 반갑지요.',
    agreedAt: '마을 동의',
  },
  {
    id: 'seed-2',
    name: '박성호 이장',
    relation: '마을 주민',
    message: '조용히 소규모로 운영한다니 안심이 됩니다. 회관 앞 공터 안내도 돕겠습니다.',
    agreedAt: '마을 동의',
  },
];

export default function App() {
  const [largeText, setLargeText] = useState(false);

  // Card 1: Village consent state
  const [consents, setConsents] = useState<ResidentConsent[]>(() => {
    try {
      const saved = localStorage.getItem('jjangfarm_consents');
      return saved ? (JSON.parse(saved) as ResidentConsent[]) : DEFAULT_CONSENTS;
    } catch {
      return DEFAULT_CONSENTS;
    }
  });
  const [showConsentForm, setShowConsentForm] = useState(false);
  const [consentName, setConsentName] = useState('');
  const [consentRelation, setConsentRelation] = useState<'마을 주민' | '이웃·방문자'>('마을 주민');
  const [consentMessage, setConsentMessage] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);
  const [consentError, setConsentError] = useState('');
  const [consentSuccess, setConsentSuccess] = useState(false);

  // Card 2: Fee calculator state
  const [calcVisitTier, setCalcVisitTier] = useState<'first' | 'second' | 'regular'>('first');
  const [calcGuests, setCalcGuests] = useState(2);

  // Card 3: Season schedule tab
  const [selectedSeason, setSelectedSeason] = useState<SeasonKey>('autumn');

  // Card 4: Bank account copy & support note
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [showSupportForm, setShowSupportForm] = useState(false);
  const [supportNoteInput, setSupportNoteInput] = useState('');
  const [supportNotes, setSupportNotes] = useState<string[]>([
    '가을 수확 때 가족과 함께 다시 찾겠습니다. 마을 쉼터 다과에 보태어 주세요.',
  ]);

  // Card 5: Rural return & relocation topic
  const [selectedTopic, setSelectedTopic] = useState<ConsultationTopicKey>('housing');

  // Card 6: Preparation checklist & bookings
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    shoes: false,
    clothes: false,
    hat: false,
    water: false,
  });
  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('jjangfarm_bookings');
      return saved ? (JSON.parse(saved) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<BookingMode>('experience');
  const [modalTopic, setModalTopic] = useState('주거·빈집 알아보기');

  useEffect(() => {
    try {
      localStorage.setItem('jjangfarm_consents', JSON.stringify(consents));
    } catch {
      // Ignore storage quota errors
    }
  }, [consents]);

  useEffect(() => {
    try {
      localStorage.setItem('jjangfarm_bookings', JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const activeSeason = SEASON_PLANS.find((s) => s.key === selectedSeason) ?? SEASON_PLANS[0];
  const activeGuide = CONSULTATION_GUIDES.find((g) => g.key === selectedTopic) ?? CONSULTATION_GUIDES[0];

  const calculatedFee = calcVisitTier === 'regular' ? calcGuests * 10000 : 0;
  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BANK_ACCOUNT.accountNumber);
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 3000);
    } catch {
      setCopiedAccount(true);
      window.setTimeout(() => setCopiedAccount(false), 3000);
    }
  };

  const handleSubmitConsent = (e: FormEvent) => {
    e.preventDefault();
    if (!consentName.trim()) {
      setConsentError('성함 또는 댁 호칭을 적어주세요.');
      return;
    }
    if (!consentChecked) {
      setConsentError('체험 농장 취지 확인에 체크해 주세요.');
      return;
    }
    setConsentError('');
    const nextItem: ResidentConsent = {
      id: `consent-${Date.now()}`,
      name: consentName.trim(),
      relation: consentRelation,
      message: consentMessage.trim() || '소규모 조용한 시골 체험 운영 취지에 공감하며 응원합니다.',
      agreedAt: '방금 참여',
    };
    setConsents((prev) => [nextItem, ...prev]);
    setConsentName('');
    setConsentMessage('');
    setConsentSuccess(true);
    setShowConsentForm(false);
    window.setTimeout(() => setConsentSuccess(false), 4000);
  };

  const handleAddSupportNote = (e: FormEvent) => {
    e.preventDefault();
    if (!supportNoteInput.trim()) return;
    setSupportNotes((prev) => [supportNoteInput.trim(), ...prev]);
    setSupportNoteInput('');
    setShowSupportForm(false);
  };

  const openBooking = (mode: BookingMode, topicLabel?: string) => {
    setModalMode(mode);
    if (topicLabel) {
      setModalTopic(topicLabel);
    }
    setModalOpen(true);
  };

  const handleSaveBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const bodySize = largeText ? 'text-[18px] sm:text-[19px]' : 'text-[16px] sm:text-[17px]';
  const headingSize = largeText ? 'text-[23px] sm:text-[26px]' : 'text-[21px] sm:text-[23px]';

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] pb-20 sm:pb-12">
      {/* Compact Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 h-[52px] sm:h-14 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5DFD3]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif-kr text-lg sm:text-xl font-bold text-[#2E6F40] tracking-tight whitespace-nowrap shrink-0"
          >
            짱농장
          </a>

          <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium text-[#4B5563]" aria-label="주요 안내">
            <a href="#card-1" className="hover:text-[#2E6F40] transition-colors whitespace-nowrap shrink-0">
              취지·동의
            </a>
            <a href="#card-2" className="hover:text-[#2E6F40] transition-colors whitespace-nowrap shrink-0">
              체험비
            </a>
            <a href="#card-3" className="hover:text-[#2E6F40] transition-colors whitespace-nowrap shrink-0">
              준비일정
            </a>
            <a href="#card-4" className="hover:text-[#2E6F40] transition-colors whitespace-nowrap shrink-0">
              후원계좌
            </a>
            <a href="#card-5" className="hover:text-[#2E6F40] transition-colors whitespace-nowrap shrink-0">
              귀촌상담
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openBooking('experience')}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            체험 신청
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        {/* Hero Intro Section */}
        <section className="mb-8 sm:mb-10 pb-7 border-b border-[#E5DFD3]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 font-['Noto_Sans_KR',sans-serif]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-2">
                마을과 손님이 천천히 어우러지는 과수원
              </p>
              <h1
                className={`font-['Noto_Sans_KR',sans-serif] font-bold text-[#1F2937] leading-[1.35] [text-wrap:balance] ${
                  largeText ? 'text-[30px] sm:text-[40px]' : 'text-[26px] sm:text-[36px]'
                }`}
              >
                짱농장 시골방문체험 안내
              </h1>
              <p className={`mt-3 text-[#4B5563] leading-[1.8] ${bodySize}`}>
                마을 어르신과 이웃의 일상 평온을 먼저 생각하며, 손수 과수 돌봄을 배우고
                귀향·귀촌 이야기를 나누는 소규모 체험 공간입니다. 아래 6장의 안내 카드를 천천히 살펴보세요.
              </p>
            </div>

            {/* Elder-Friendly Text Size Utility Control (outside Top Bar) */}
            <div className="flex flex-col sm:items-end gap-3 shrink-0">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EFE8] border border-[#E5DFD3] self-start sm:self-end"
                role="group"
                aria-label="글자 크기 조절"
              >
                <button
                  type="button"
                  onClick={() => setLargeText(false)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    !largeText
                      ? 'bg-white text-[#1F2937] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#1F2937]'
                  }`}
                >
                  보통 글씨
                </button>
                <button
                  type="button"
                  onClick={() => setLargeText(true)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    largeText
                      ? 'bg-[#2E6F40] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#1F2937]'
                  }`}
                >
                  큰 글씨 보기
                </button>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563]">
                어르신께서는 <strong className="text-[#2E6F40]">큰 글씨 보기</strong>를 누르시면 더 편합니다.
              </p>
            </div>
          </div>

          {/* 6-Card Quick Jump Strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { href: '#card-1', label: '01. 마을 주민 동의' },
              { href: '#card-2', label: '02. 손수 체험·비용' },
              { href: '#card-3', label: '03. 계절·준비 일정' },
              { href: '#card-4', label: '04. 후원 계좌 안내' },
              { href: '#card-5', label: '05. 귀향·귀촌 상담' },
              { href: '#card-6', label: '06. 오시는 길·문의' },
            ].map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#E5DFD3] hover:border-[#2E6F40] text-sm font-semibold ${
                  index === 1 ? 'text-[#371f29]' : 'text-[#1F2937]'
                } hover:text-[#2E6F40] flex items-center justify-between gap-1 transition-colors whitespace-nowrap`}
              >
                <span className={`truncate ${index === 1 ? 'text-[#a40f4d]' : ''}`}>
                  {item.label}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0 text-[#8B5E34]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        {/* 6 Large Cards Grid (1 col on smartphone, 2 cols on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8 items-start">
          {/* CARD 1: 마을 주민 동의 취지 */}
          <article
            id="card-1"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div>
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                카드 01 · 마을 주민께 드리는 말씀
              </p>
              <h2 className={`font-serif-kr font-bold bg-white text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                이웃의 평온을 지키는 소규모 시골체험 약속
              </h2>
            </div>

            <PhotoFrame
              src={FARM_IMAGES.villageMorning}
              alt="이른 아침 햇살이 비추는 평화로운 한국 시골 과수원 마을 돌담길 풍경"
              caption="마을 안길의 고요함과 농기계 통행 질서를 최우선으로 지킵니다."
              variant="village"
            />

            <p className={`text-[#1F2937] leading-[1.8] ${bodySize}`}>
              짱농장은 시끌벅적한 관광지가 아니라, 도시 청년과 가족이 농촌의 삶을 조용히 배우고
              마을 어르신들과 안부를 나누는 자리로 가꾸고자 합니다. 주민 여러분의 양해와 동의 속에
              아래 세 가지 약속을 꼭 지키겠습니다.
            </p>

            <ul className="space-y-4 pt-2 border-t border-[#E5DFD3]">
              {VILLAGE_PROMISES.map((promise, idx) => (
                <li key={promise.title} className="space-y-1">
                  <h3 className="font-bold text-[#2E6F40] text-base sm:text-lg">
                    {idx + 1}. {promise.title}
                  </h3>
                  <p className={`text-[#4B5563] leading-[1.7] ${bodySize}`}>{promise.description}</p>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E5DFD3] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm sm:text-base text-[#4B5563] tabular-nums">
                  현재 <strong className="text-[#2E6F40] font-bold">{consents.length}명</strong>의 주민·이웃이 함께 뜻을 모아주셨습니다.
                </div>
                <button
                  type="button"
                  onClick={() => setShowConsentForm((prev) => !prev)}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {showConsentForm ? '입력창 닫기' : '주민 동의·응원 남기기'}
                </button>
              </div>

              {consentSuccess && (
                <div role="status" className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#2E6F40]/30 text-[#2E6F40] font-semibold text-sm sm:text-base">
                  소중한 동의와 응원 말씀이 감사히 기록되었습니다.
                </div>
              )}

              {showConsentForm && (
                <form onSubmit={handleSubmitConsent} className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {(['마을 주민', '이웃·방문자'] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setConsentRelation(role)}
                        className={`min-h-[44px] rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                          consentRelation === role
                            ? 'bg-[#2E6F40] text-white border-[#2E6F40]'
                            : 'bg-white text-[#1F2937] border-[#E5DFD3]'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="consent-name" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      성함 (또는 호칭)
                    </label>
                    <input
                      id="consent-name"
                      type="text"
                      value={consentName}
                      onChange={(e) => setConsentName(e.target.value)}
                      placeholder="예: 이영수 어르신"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#E5DFD3] bg-white text-[#1F2937] text-base"
                    />
                  </div>
                  <div>
                    <label htmlFor="consent-msg" className="block text-sm font-semibold text-[#1F2937] mb-1">
                      전하실 말씀 (당부나 응원)
                    </label>
                    <input
                      id="consent-msg"
                      type="text"
                      value={consentMessage}
                      onChange={(e) => setConsentMessage(e.target.value)}
                      placeholder="예: 마을 길만 조심하면 언제든 환영합니다."
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#E5DFD3] bg-white text-[#1F2937] text-base"
                    />
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer min-h-[44px] pt-1">
                    <input
                      type="checkbox"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-1 w-5 h-5 accent-[#2E6F40] shrink-0"
                    />
                    <span className="text-sm sm:text-base text-[#1F2937] leading-snug">
                      소규모 예약제·주차 질서 준수 등 짱농장의 체험 운영 취지에 동의합니다.
                    </span>
                  </label>
                  {consentError && (
                    <p className="text-sm font-semibold text-[#8B5E34]">{consentError}</p>
                  )}
                  <button
                    type="submit"
                    className="w-full min-h-[48px] rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white font-semibold text-base transition-colors cursor-pointer"
                  >
                    동의 및 응원 등록하기
                  </button>
                </form>
              )}

              <div className="space-y-2.5">
                {consents.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-[#FAF8F5] text-sm sm:text-base leading-relaxed"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-[#8B5E34] font-semibold mb-1">
                      <span>
                        {item.name} · {item.relation}
                      </span>
                      <span>{item.agreedAt}</span>
                    </div>
                    <p className="text-[#1F2937]">{item.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* CARD 2: 손수 수작업 체험 & 체험비 (최초 2회 무료, 이후 1만원) */}
          <article
            id="card-2"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div>
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                카드 02 · 손수 수작업 과수농가 체험비
              </p>
              <h2 className={`font-serif-kr font-bold text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                처음 두 번은 무료, 세 번째부터 재료비 1만 원
              </h2>
            </div>

            <PhotoFrame
              src={FARM_IMAGES.handcraftedCare}
              alt="농부의 손으로 과일 열매에 하나씩 정성스럽게 보호 종이 봉지를 씌우는 수작업 모습"
              caption="대형 장비 없이 손수 한 알씩 만지고 돌보는 과수원 체험입니다."
              variant="handcraft"
            />

            {/* Clear Pricing Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 tabular-nums">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3]">
                <p className="text-sm font-semibold text-[#2E6F40] mb-1">첫 방문 ~ 두 번째 방문</p>
                <p className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1F2937]">
                  체험비 무료 (0원)
                </p>
                <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  이웃처럼 농장 공기를 익히고 손수 과수 돌봄이 적성에 맞는지 편히 경험해 보세요.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3]">
                <p className="text-sm font-semibold text-[#8B5E34] mb-1">세 번째 방문부터 (1인)</p>
                <p className="font-serif-kr text-2xl sm:text-3xl font-bold text-[#1F2937]">
                  재료비 10,000원
                </p>
                <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  종이봉지, 장갑, 바구니, 새참 다과 등 실제 들어가는 재료비만 정직하게 받습니다.
                </p>
              </div>
            </div>

            <ul className="space-y-3 pt-1">
              {HANDCRAFTED_ACTIVITIES.map((act) => (
                <li key={act.name} className="pb-3 border-b border-[#E5DFD3] last:border-b-0 last:pb-0">
                  <p className="font-bold text-[#1F2937] text-base sm:text-lg">{act.name}</p>
                  <p className={`text-[#4B5563] mt-0.5 leading-[1.7] ${bodySize}`}>{act.detail}</p>
                </li>
              ))}
            </ul>

            {/* Interactive Fee Calculator */}
            <div className="p-5 rounded-2xl bg-[#F3EFE8] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-[#1F2937] text-base">내 체험비 미리 계산하기</h3>
                <span className="text-sm font-semibold text-[#2E6F40] tabular-nums">
                  {calculatedFee === 0 ? '무료 방문 대상' : `총 ${calculatedFee.toLocaleString()}원`}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'first' as const, label: '1회차 방문' },
                  { id: 'second' as const, label: '2회차 방문' },
                  { id: 'regular' as const, label: '3회차 이상' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setCalcVisitTier(tier.id)}
                    className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      calcVisitTier === tier.id
                        ? 'bg-[#2E6F40] text-white'
                        : 'bg-white text-[#1F2937] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 bg-white px-4 py-2.5 rounded-xl border border-[#E5DFD3]">
                <span className="text-sm sm:text-base font-medium text-[#1F2937]">방문 인원</span>
                <div className="flex items-center gap-2 tabular-nums">
                  <button
                    type="button"
                    aria-label="인원 줄이기"
                    onClick={() => setCalcGuests((g) => Math.max(1, g - 1))}
                    className="min-h-[40px] min-w-[40px] rounded-lg bg-[#FAF8F5] border border-[#E5DFD3] font-bold text-lg text-[#1F2937] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-base">{calcGuests}명</span>
                  <button
                    type="button"
                    aria-label="인원 늘리기"
                    onClick={() => setCalcGuests((g) => Math.min(5, g + 1))}
                    className="min-h-[40px] min-w-[40px] rounded-lg bg-[#FAF8F5] border border-[#E5DFD3] font-bold text-lg text-[#1F2937] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openBooking('experience')}
                className="w-full min-h-[50px] rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white font-semibold text-base transition-colors cursor-pointer"
              >
                이 조건으로 체험 방문 신청하기
              </button>
            </div>
          </article>

          {/* CARD 3: 계절별 준비 일정 & 하루 방문 시간표 */}
          <article
            id="card-3"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div>
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                카드 03 · 계절별 준비 일정 및 시간표
              </p>
              <h2 className={`font-serif-kr font-bold text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                사계절 과수원 일손과 하루 방문 흐름
              </h2>
            </div>

            <PhotoFrame
              src={FARM_IMAGES.fourSeasons}
              alt="푸른 과수나무 사이에 마련된 나무 그늘 쉼터에서 어르신들이 쉬고 계신 농장 풍경"
              caption="작업 중간마다 햇살 쉼터에서 충분히 쉬며 천천히 진행합니다."
              variant="seasons"
            />

            {/* Interactive Season Tabs */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#F3EFE8]">
                {SEASON_PLANS.map((season) => (
                  <button
                    key={season.key}
                    type="button"
                    onClick={() => setSelectedSeason(season.key)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedSeason === season.key
                        ? 'bg-white text-[#2E6F40] shadow-xs'
                        : 'text-[#4B5563] hover:text-[#1F2937]'
                    }`}
                  >
                    {season.label}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#8B5E34] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Sun className="w-4 h-4" aria-hidden="true" />
                    {activeSeason.months}
                  </span>
                  <span className="tabular-nums">{activeSeason.visitorCapacity}</span>
                </div>
                <h3 className="font-serif-kr text-xl font-bold text-[#1F2937]">{activeSeason.title}</h3>
                <p className={`text-[#1F2937] leading-[1.75] ${bodySize}`}>{activeSeason.handcraftedWork}</p>
                <p className="text-sm sm:text-base text-[#2E6F40] font-medium pt-2 border-t border-[#E5DFD3]">
                  준비 안내: {activeSeason.preparationNote}
                </p>
              </div>
            </div>

            {/* Daily Timetable */}
            <div className="pt-2 border-t border-[#E5DFD3] space-y-3">
              <h3 className="font-bold text-[#1F2937] text-base sm:text-lg flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-[#2E6F40]" aria-hidden="true" />
                <span>하루 방문 표준 일정표</span>
              </h3>
              <ol className="space-y-3">
                {DAILY_TIMETABLE.map((slot) => (
                  <li key={slot.time} className="flex items-start gap-4 pb-3 border-b border-[#E5DFD3] last:border-b-0 last:pb-0">
                    <span className="font-bold text-[#2E6F40] text-base sm:text-lg tabular-nums shrink-0 pt-0.5">
                      {slot.time}
                    </span>
                    <div>
                      <p className="font-bold text-[#1F2937] text-base">{slot.title}</p>
                      <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">{slot.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </article>

          {/* CARD 4: 후원 계좌 및 마을 상생 안내 */}
          <article
            id="card-4"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                  카드 04 · 짱농장 후원 계좌 안내
                </p>
                <h2 className={`font-serif-kr font-bold text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                  체험 도구와 마을 쉼터를 위한 투명한 후원
                </h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] flex items-center justify-center shrink-0">
                <HeartHandshake className="w-6 h-6 text-[#8B5E34]" aria-hidden="true" />
              </div>
            </div>

            <p className={`text-[#1F2937] leading-[1.8] ${bodySize}`}>
              최초 2회 무료 체험을 꾸준히 이어가고 마을 어르신 쉼터를 따뜻하게 유지하기 위해
              자발적인 후원을 받고 있습니다. 보내주신 정성은 아래 세 곳에 소중히 쓰입니다.
            </p>

            <ul className="space-y-2.5 text-[#4B5563]">
              {BANK_ACCOUNT.usagePoints.map((point) => (
                <li key={point} className={`flex items-start gap-2.5 leading-[1.7] ${bodySize}`}>
                  <Check className="w-5 h-5 text-[#2E6F40] shrink-0 mt-1" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* High-Legibility Bank Account Box */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-4">
              <div className="flex items-center justify-between text-sm font-semibold text-[#8B5E34]">
                <span>공식 후원 · 재료비 입금 계좌</span>
                <span>{BANK_ACCOUNT.bank}</span>
              </div>

              <div className="py-2">
                <p className="text-2xl sm:text-3xl font-bold text-[#1F2937] tracking-wider tabular-nums select-all">
                  {BANK_ACCOUNT.accountNumber}
                </p>
                <p className="mt-1.5 text-base font-medium text-[#4B5563]">
                  예금주: <strong className="text-[#1F2937]">{BANK_ACCOUNT.holder}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyAccount}
                className={`w-full min-h-[52px] px-5 rounded-xl font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  copiedAccount
                    ? 'bg-[#8B5E34] text-white'
                    : 'bg-[#2E6F40] hover:bg-[#245832] text-white'
                }`}
              >
                {copiedAccount ? (
                  <>
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>계좌번호가 복사되었습니다</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" aria-hidden="true" />
                    <span>계좌번호 한 번에 복사하기</span>
                  </>
                )}
              </button>
              <p className="text-xs sm:text-sm text-[#4B5563] text-center">
                계좌 이체 시 보내는 분 성함 뒤에 &lsquo;체험&rsquo; 또는 &lsquo;후원&rsquo;을 적어주시면 확인이 빠릅니다.
              </p>
            </div>

            {/* Support Note Interaction */}
            <div className="pt-2 border-t border-[#E5DFD3] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm sm:text-base font-semibold text-[#1F2937]">따뜻한 후원 응원 메모</span>
                <button
                  type="button"
                  onClick={() => setShowSupportForm((prev) => !prev)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#8B5E34] text-[#8B5E34] hover:bg-[#FAF8F5] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {showSupportForm ? '닫기' : '응원 글 남기기'}
                </button>
              </div>

              {showSupportForm && (
                <form onSubmit={handleAddSupportNote} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={supportNoteInput}
                    onChange={(e) => setSupportNoteInput(e.target.value)}
                    placeholder="마을과 농장에 전하고 싶은 짧은 인사"
                    className="flex-1 min-h-[46px] px-3.5 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-base"
                  />
                  <button
                    type="submit"
                    className="min-h-[46px] px-5 rounded-xl bg-[#8B5E34] hover:bg-[#714B29] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
                  >
                    남기기
                  </button>
                </form>
              )}

              <div className="space-y-2">
                {supportNotes.slice(0, 2).map((note, i) => (
                  <p key={`${note}-${i}`} className="p-3.5 rounded-xl bg-[#FAF8F5] text-sm sm:text-base text-[#4B5563]">
                    &ldquo;{note}&rdquo;
                  </p>
                ))}
              </div>
            </div>
          </article>

          {/* CARD 5: 귀향·귀촌 상담 안내 */}
          <article
            id="card-5"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div>
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                카드 05 · 귀향·귀촌 맞춤 상담 안내
              </p>
              <h2 className={`font-serif-kr font-bold text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                고향으로 돌아오거나 시골 살이를 꿈꾸는 분께
              </h2>
            </div>

            <PhotoFrame
              src={FARM_IMAGES.teaConsultation}
              alt="초록빛 과수원이 내려다보이는 소박한 나무 마루 위 따뜻한 보리차 두 잔과 제철 사과"
              caption="마루에 앉아 따뜻한 차 한 잔 나누며 현실적인 시골 살이 이야기를 듣습니다."
              variant="tea"
            />

            <p className={`text-[#1F2937] leading-[1.8] ${bodySize}`}>
              화려한 성공담보다 시골에서 실제로 겪는 주거 문제, 이웃 관계, 소규모 과수 농사의
              보람과 어려움을 솔직하게 나누어 드립니다. 궁금한 주제를 눌러 먼저 살펴보세요.
            </p>

            {/* Interactive Topic Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {CONSULTATION_GUIDES.map((guide) => (
                <button
                  key={guide.key}
                  type="button"
                  onClick={() => setSelectedTopic(guide.key)}
                  className={`min-h-[46px] px-3 py-2 rounded-xl text-sm font-semibold border text-left transition-colors cursor-pointer ${
                    selectedTopic === guide.key
                      ? 'bg-[#8B5E34] text-white border-[#8B5E34]'
                      : 'bg-[#FAF8F5] text-[#1F2937] border-[#E5DFD3] hover:bg-[#F3EFE8]'
                  }`}
                >
                  {guide.label}
                </button>
              ))}
            </div>

            {/* Selected Guide Details */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-3">
              <h3 className="font-serif-kr text-lg sm:text-xl font-bold text-[#1F2937] leading-snug">
                {activeGuide.headline}
              </h3>
              <ul className="space-y-2.5">
                {activeGuide.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    <Sprout className="w-4 h-4 text-[#2E6F40] shrink-0 mt-1" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2.5 border-t border-[#E5DFD3] text-sm font-medium text-[#8B5E34]">
                차담 안내: {activeGuide.teaNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openBooking('consultation', activeGuide.label)}
              className="w-full min-h-[52px] px-5 rounded-xl bg-[#8B5E34] hover:bg-[#714B29] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquareHeart className="w-5 h-5" aria-hidden="true" />
              <span>&lsquo;{activeGuide.label}&rsquo; 차담 상담 예약하기</span>
            </button>
          </article>

          {/* CARD 6: 오시는 길 · 준비물 체크리스트 · 빠른 문의 */}
          <article
            id="card-6"
            className="bg-white rounded-3xl border border-[#E5DFD3] p-6 sm:p-8 flex flex-col gap-6 scroll-mt-16"
          >
            <div>
              <p className="text-sm font-semibold text-[#8B5E34] tracking-wide mb-1.5">
                카드 06 · 오시는 길 및 준비물 점검
              </p>
              <h2 className={`font-serif-kr font-bold text-[#1F2937] leading-snug [text-wrap:balance] ${headingSize}`}>
                방문 전 준비물 확인과 마을 오시는 길
              </h2>
            </div>

            {/* Interactive Checklist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-[#1F2937] text-base sm:text-lg">
                  방문 전 4가지 준비물 점검
                </h3>
                <span className="text-sm font-semibold text-[#2E6F40] tabular-nums">
                  {checkedCount} / {PRE_VISIT_CHECKLIST.length} 확인
                </span>
              </div>

              <div className="space-y-2.5">
                {PRE_VISIT_CHECKLIST.map((item) => {
                  const isChecked = !!checkedItems[item.id];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className={`w-full min-h-[56px] p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#FAF8F5] border-[#2E6F40]'
                          : 'bg-white border-[#E5DFD3] hover:bg-[#FAF8F5]'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-6 h-6 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="w-6 h-6 text-[#8B5E34] shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <div>
                        <p className={`font-semibold text-base ${isChecked ? 'text-[#2E6F40] line-through' : 'text-[#1F2937]'}`}>
                          {item.label}
                        </p>
                        <p className="text-sm text-[#4B5563] mt-0.5">{item.detail}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location & Parking Etiquette */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2E6F40] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#1F2937] text-base">충북 옥천군 푸른면 짱농장길 24</p>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mt-1">
                    내비게이션에 <strong className="text-[#1F2937]">푸른면 마을회관</strong>을 먼저 찍고 오시면 넓고 안전한 공터에 주차하실 수 있습니다. 회관에서 짱농장까지는 완만한 흙길로 도보 3분 거리입니다.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#E5DFD3] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[#1F2937]">
                  <Phone className="w-5 h-5 text-[#8B5E34]" aria-hidden="true" />
                  <span className="font-bold text-lg tabular-nums">010-4820-7391</span>
                  <span className="text-sm text-[#4B5563]">(장길수 농장주)</span>
                </div>
                <a
                  href="tel:01048207391"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#E5DFD3] hover:border-[#2E6F40] text-sm font-semibold text-[#2E6F40] inline-flex items-center justify-center whitespace-nowrap"
                >
                  전화 연결하기
                </a>
              </div>
            </div>

            {/* Recent Session Bookings if any */}
            {bookings.length > 0 && (
              <div className="p-4 rounded-2xl bg-[#F3EFE8] space-y-2">
                <p className="text-sm font-bold text-[#2E6F40]">내가 남긴 방문 신청 ({bookings.length}건)</p>
                {bookings.slice(0, 2).map((b) => (
                  <div key={b.id} className="bg-white p-3.5 rounded-xl border border-[#E5DFD3] text-sm flex items-center justify-between gap-2 tabular-nums">
                    <div>
                      <span className="font-semibold text-[#1F2937]">{b.name}님</span>
                      <span className="text-[#4B5563]"> · {b.date} · {b.guests}명</span>
                    </div>
                    <span className="font-semibold text-[#8B5E34]">
                      {b.mode === 'experience' ? '체험 신청' : '귀촌 차담'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => openBooking('experience')}
                className="min-h-[52px] px-4 rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white font-semibold text-base transition-colors cursor-pointer"
              >
                체험 방문 신청
              </button>
              <button
                type="button"
                onClick={() => openBooking('consultation', activeGuide.label)}
                className="min-h-[52px] px-4 rounded-xl bg-[#8B5E34] hover:bg-[#714B29] text-white font-semibold text-base transition-colors cursor-pointer"
              >
                귀향·귀촌 상담 예약
              </button>
            </div>
          </article>
        </div>

        {/* Clean Footer */}
        <footer className="mt-12 pt-8 pb-6 border-t border-[#E5DFD3] text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#4B5563]">
          <div>
            <p className="font-serif-kr font-bold text-[#1F2937] text-base">짱농장 시골방문체험</p>
            <p className="mt-0.5">마을 어르신과 방문객이 서로 배려하며 함께 가꾸는 과수원</p>
          </div>
          <p className="tabular-nums">운영시간 09:30 ~ 16:30 · 사전 예약제 운영</p>
        </footer>
      </main>

      {/* Mobile Bottom Thumb-Zone Quick Navigation (<= 54px high) */}
      <nav
        aria-label="하단 빠른 이동"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-30 h-[54px] bg-white/95 backdrop-blur-md border-t border-[#E5DFD3] grid grid-cols-4"
      >
        <a
          href="#card-1"
          className="flex flex-col items-center justify-center text-[11px] font-semibold text-[#1F2937] active:text-[#2E6F40]"
        >
          <Home className="w-4 h-4 mb-0.5 text-[#2E6F40]" aria-hidden="true" />
          <span>취지·동의</span>
        </a>
        <a
          href="#card-2"
          className="flex flex-col items-center justify-center text-[11px] font-semibold text-[#1F2937] active:text-[#2E6F40]"
        >
          <Sprout className="w-4 h-4 mb-0.5 text-[#2E6F40]" aria-hidden="true" />
          <span>체험비</span>
        </a>
        <a
          href="#card-4"
          className="flex flex-col items-center justify-center text-[11px] font-semibold text-[#1F2937] active:text-[#2E6F40]"
        >
          <HeartHandshake className="w-4 h-4 mb-0.5 text-[#8B5E34]" aria-hidden="true" />
          <span>후원계좌</span>
        </a>
        <a
          href="#card-5"
          className="flex flex-col items-center justify-center text-[11px] font-semibold text-[#1F2937] active:text-[#2E6F40]"
        >
          <MessageSquareHeart className="w-4 h-4 mb-0.5 text-[#8B5E34]" aria-hidden="true" />
          <span>귀촌상담</span>
        </a>
      </nav>

      {/* Booking & Consultation Modal */}
      <BookingModal
        key={`${modalMode}-${modalTopic}-${modalOpen}`}
        isOpen={modalOpen}
        initialMode={modalMode}
        initialVisitTier={calcVisitTier}
        initialGuests={calcGuests}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
        onSaveBooking={handleSaveBooking}
      />
    </div>
  );
}

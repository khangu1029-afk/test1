import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, Calendar, Users, Phone } from 'lucide-react';

export type BookingMode = 'experience' | 'consultation';

export interface BookingRecord {
  id: string;
  mode: BookingMode;
  name: string;
  phone: string;
  date: string;
  guests: number;
  visitTier: 'first' | 'second' | 'regular';
  topic: string;
  note: string;
  createdAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialMode: BookingMode;
  initialVisitTier?: 'first' | 'second' | 'regular';
  initialGuests?: number;
  initialTopic?: string;
  onClose: () => void;
  onSaveBooking: (record: BookingRecord) => void;
}

export function BookingModal({
  isOpen,
  initialMode,
  initialVisitTier = 'first',
  initialGuests = 2,
  initialTopic = '주거·빈집 알아보기',
  onClose,
  onSaveBooking,
}: BookingModalProps) {
  const [mode, setMode] = useState<BookingMode>(initialMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(initialGuests);
  const [visitTier, setVisitTier] = useState<'first' | 'second' | 'regular'>(initialVisitTier);
  const [topic, setTopic] = useState(initialTopic);
  const [note, setNote] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const estimatedCost = visitTier === 'regular' ? guests * 10000 : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date.trim()) {
      setErrorMessage('성함, 연락처, 희망 방문일을 모두 입력해 주세요.');
      return;
    }
    setErrorMessage('');
    const newRecord: BookingRecord = {
      id: `booking-${Date.now()}`,
      mode,
      name: name.trim(),
      phone: phone.trim(),
      date,
      guests,
      visitTier,
      topic,
      note: note.trim(),
      createdAt: new Date().toLocaleDateString('ko-KR'),
    };
    onSaveBooking(newRecord);
    setSubmittedRecord(newRecord);
  };

  const handleResetAndClose = () => {
    setSubmittedRecord(null);
    setErrorMessage('');
    setName('');
    setPhone('');
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-[#E5DFD3] shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 px-6 pt-5 pb-4 border-b border-[#E5DFD3] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8B5E34]">짱농장 방문 예약</p>
            <h2 id="booking-modal-title" className="font-serif-kr text-xl font-bold text-[#1F2937]">
              {submittedRecord ? '방문 신청이 접수되었습니다' : '체험 · 귀향·귀촌 상담 신청'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="창 닫기"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-[#FAF8F5] text-[#1F2937] hover:bg-[#F3EFE8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRecord ? (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5DFD3] space-y-3">
                <div className="flex items-center gap-2.5 text-[#2E6F40] font-bold text-lg">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{submittedRecord.name}님의 신청 내용을 기록했습니다</span>
                </div>
                <p className="text-[#4B5563] text-base leading-relaxed">
                  아래 내용으로 마을 일정표를 확인한 뒤, 당일 또는 다음 날 오전 중으로 농장주가 직접 전화로 확정 안내를 드립니다.
                </p>
                <div className="pt-3 border-t border-[#E5DFD3] space-y-2 text-base tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">신청 구분</span>
                    <span className="font-semibold text-[#1F2937]">
                      {submittedRecord.mode === 'experience' ? '손수 과수농가 체험' : '귀향·귀촌 차담 상담'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">희망 날짜</span>
                    <span className="font-semibold text-[#1F2937]">{submittedRecord.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#4B5563]">방문 인원</span>
                    <span className="font-semibold text-[#1F2937]">{submittedRecord.guests}명</span>
                  </div>
                  {submittedRecord.mode === 'experience' && (
                    <div className="flex justify-between">
                      <span className="text-[#4B5563]">예상 체험비</span>
                      <span className="font-bold text-[#2E6F40]">
                        {submittedRecord.visitTier === 'regular'
                          ? `${(submittedRecord.guests * 10000).toLocaleString()}원 (재료비)`
                          : '0원 (최초 2회 무료)'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full min-h-[52px] rounded-xl bg-[#2E6F40] hover:bg-[#245832] text-white font-semibold text-base transition-colors cursor-pointer"
              >
                확인하고 돌아가기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#F3EFE8]">
                <button
                  type="button"
                  onClick={() => setMode('experience')}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'experience'
                      ? 'bg-white text-[#2E6F40] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#1F2937]'
                  }`}
                >
                  과수농가 체험 신청
                </button>
                <button
                  type="button"
                  onClick={() => setMode('consultation')}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'consultation'
                      ? 'bg-white text-[#8B5E34] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#1F2937]'
                  }`}
                >
                  귀향·귀촌 차담 신청
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="visitor-name" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                    성함 <span className="text-[#8B5E34]">(필수)</span>
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="예: 홍길동"
                    className="w-full min-h-[48px] px-4 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base focus:outline-2 focus:outline-[#2E6F40]"
                  />
                </div>

                <div>
                  <label htmlFor="visitor-phone" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                    연락처 <span className="text-[#8B5E34]">(필수)</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#4B5563] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                    <input
                      id="visitor-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full min-h-[48px] pl-11 pr-4 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base tabular-nums focus:outline-2 focus:outline-[#2E6F40]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="visit-date" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                      희망 날짜 <span className="text-[#8B5E34]">(필수)</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                      <input
                        id="visit-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full min-h-[48px] pl-10 pr-3 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base tabular-nums focus:outline-2 focus:outline-[#2E6F40]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visit-guests" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                      방문 인원 (최대 5명)
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                      <select
                        id="visit-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full min-h-[48px] pl-10 pr-4 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base tabular-nums focus:outline-2 focus:outline-[#2E6F40]"
                      >
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option key={num} value={num}>
                            {num}명
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {mode === 'experience' ? (
                  <div>
                    <p className="block text-sm font-semibold text-[#1F2937] mb-2">
                      짱농장 방문 횟수 선택
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'first' as const, label: '1회차 (무료)' },
                        { id: 'second' as const, label: '2회차 (무료)' },
                        { id: 'regular' as const, label: '3회차~ (1만 원)' },
                      ].map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setVisitTier(tier.id)}
                          className={`min-h-[46px] px-2 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            visitTier === tier.id
                              ? 'bg-[#2E6F40] text-white border-[#2E6F40]'
                              : 'bg-[#FAF8F5] text-[#1F2937] border-[#E5DFD3] hover:bg-[#F3EFE8]'
                          }`}
                        >
                          {tier.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-sm font-medium text-[#2E6F40] tabular-nums">
                      예상 체험비: {estimatedCost === 0 ? '무료 (0원)' : `${estimatedCost.toLocaleString()}원 (1인 재료비 10,000원)`}
                    </p>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="consult-topic" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                      주로 여쭤보고 싶은 이야기
                    </label>
                    <select
                      id="consult-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[48px] px-4 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base focus:outline-2 focus:outline-[#2E6F40]"
                    >
                      <option value="주거·빈집 알아보기">주거·빈집 알아보기</option>
                      <option value="과수 농사 입문">과수 농사 입문</option>
                      <option value="마을 어르신과 적응">마을 어르신과 적응</option>
                      <option value="가족 동반 귀향·귀촌">가족 동반 귀향·귀촌</option>
                    </select>
                  </div>
                )}

                <div>
                  <label htmlFor="visitor-note" className="block text-sm font-semibold text-[#1F2937] mb-1.5">
                    남기실 말씀 (선택)
                  </label>
                  <textarea
                    id="visitor-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="어르신 동반 여부나 궁금한 점을 편하게 적어주세요."
                    className="w-full p-3.5 rounded-xl border border-[#E5DFD3] bg-[#FAF8F5] text-[#1F2937] text-base focus:outline-2 focus:outline-[#2E6F40]"
                  />
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-sm font-semibold text-[#8B5E34] bg-[#FAF8F5] p-3 rounded-xl border border-[#8B5E34]/30">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className={`w-full min-h-[52px] rounded-xl text-white font-semibold text-base transition-colors cursor-pointer ${
                  mode === 'experience'
                    ? 'bg-[#2E6F40] hover:bg-[#245832]'
                    : 'bg-[#8B5E34] hover:bg-[#714B29]'
                }`}
              >
                {mode === 'experience' ? '과수농가 체험 신청하기' : '귀향·귀촌 차담 신청하기'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

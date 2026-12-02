import { useState } from 'react';
import { ImageOff, RefreshCw } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  caption: string;
  variant: 'village' | 'handcraft' | 'seasons' | 'tea';
}

function FallbackIllustration({
  variant,
  alt,
  onRetry,
}: {
  variant: PhotoFrameProps['variant'];
  alt: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full bg-[#F3EFE8] flex flex-col items-center justify-center p-5 text-center border border-[#E5DFD3] rounded-2xl"
    >
      <svg
        viewBox="0 0 240 110"
        className="w-44 h-20 mb-3 text-[#2E6F40]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 94C48 80 86 78 124 86C162 94 196 86 228 74"
          stroke="#8B5E34"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {variant === 'village' && (
          <>
            <path d="M52 78V48" stroke="#8B5E34" strokeWidth="4" strokeLinecap="round" />
            <circle cx="52" cy="38" r="18" fill="#2E6F40" fillOpacity="0.18" stroke="#2E6F40" strokeWidth="2.5" />
            <path d="M114 78L138 56L162 78" stroke="#8B5E34" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="122" y="72" width="32" height="16" rx="2" fill="#8B5E34" fillOpacity="0.16" stroke="#8B5E34" strokeWidth="2" />
            <circle cx="192" cy="30" r="10" fill="#8B5E34" fillOpacity="0.22" />
          </>
        )}
        {variant === 'handcraft' && (
          <>
            <path d="M70 28C96 36 116 38 156 30" stroke="#2E6F40" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="102" cy="48" rx="11" ry="13" fill="#8B5E34" fillOpacity="0.2" stroke="#8B5E34" strokeWidth="2.5" />
            <path d="M138 40H162L166 68H134L138 40Z" fill="#2E6F40" fillOpacity="0.15" stroke="#2E6F40" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="150" cy="54" r="5" fill="#8B5E34" />
          </>
        )}
        {variant === 'seasons' && (
          <>
            <path d="M78 82V50H162V82" stroke="#8B5E34" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M68 50L120 34L172 50" stroke="#2E6F40" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="44" cy="46" r="14" fill="#2E6F40" fillOpacity="0.18" stroke="#2E6F40" strokeWidth="2" />
            <circle cx="196" cy="46" r="14" fill="#2E6F40" fillOpacity="0.18" stroke="#2E6F40" strokeWidth="2" />
          </>
        )}
        {variant === 'tea' && (
          <>
            <path d="M78 58H110C110 72 104 78 94 78C84 78 78 72 78 58Z" fill="#8B5E34" fillOpacity="0.2" stroke="#8B5E34" strokeWidth="2.5" />
            <path d="M130 58H162C162 72 156 78 146 78C136 78 130 72 130 58Z" fill="#2E6F40" fillOpacity="0.18" stroke="#2E6F40" strokeWidth="2.5" />
            <path d="M90 44C90 39 94 38 94 34M144 44C144 39 148 38 148 34" stroke="#8B5E34" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>
      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E6F40] mb-1">
        <ImageOff className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>농장 안내 일러스트로 대신 보여드립니다</span>
      </div>
      <p className="text-sm text-[#4B5563] max-w-sm leading-relaxed mb-3">
        {alt}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-white border border-[#E5DFD3] text-sm font-medium text-[#1F2937] hover:bg-[#FAF8F5] transition-colors cursor-pointer whitespace-nowrap"
      >
        <RefreshCw className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
        <span>사진 다시 불러오기</span>
      </button>
    </div>
  );
}

export function PhotoFrame({ src, alt, caption, variant }: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const [showIllustrationPreview, setShowIllustrationPreview] = useState(false);
  const [retrySeed, setRetrySeed] = useState(0);

  const handleRetry = () => {
    setHasError(false);
    setShowIllustrationPreview(false);
    setRetrySeed((prev) => prev + 1);
  };

  return (
    <figure className="w-full">
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#F3EFE8] border border-[#E5DFD3]">
        {hasError || showIllustrationPreview ? (
          <FallbackIllustration variant={variant} alt={alt} onRetry={handleRetry} />
        ) : (
          <img
            key={`${src}-${retrySeed}`}
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
        )}
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between gap-3 text-sm text-[#4B5563]">
        <span className="leading-snug">{caption}</span>
        {!hasError && (
          <button
            type="button"
            onClick={() => setShowIllustrationPreview((prev) => !prev)}
            className="text-xs font-medium text-[#8B5E34] hover:underline shrink-0 py-1 px-2 min-h-[36px] rounded-lg cursor-pointer whitespace-nowrap"
          >
            {showIllustrationPreview ? '실제 사진 보기' : '그림 안내 보기'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * 비즈팅 서비스 소개(인덱스) 페이지  →  /#/client/BiztalkcenterBiztingindex
 *
 * - 헤더·푸터는 비즈팅 사이트 것을 그대로 쓰므로 이 파일에는 본문만 있습니다.
 * - 스타일은 Tailwind(tw- 접두어)만 사용합니다. 디자인 기준·색은 아래 '공통 조각' 주석 참고(메인 블루 #5D87FF · 네이비 #2A3547).
 * - 내용은 웹제안서(bizting-proposal)의 문구·수치를 기준으로 합니다. 고칠 때는 아래 "내용" 블록만 고치면 됩니다.
 * - 도입 문의 버튼 주소(INQUIRY_URL)는 기존 비즈팅 사이트의 '서비스 문의하기' 주소 그대로입니다. 바꾸지 마세요.
 */
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

/* ============================== 내용 ============================== */

/** 도입 문의 (기존 사이트와 동일한 구글 폼 주소) */
const INQUIRY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdcAdaBzAywgQiqdqFieCBmV6T0PNBXVblNU-dAwTsOOGLeoQ/viewform?usp=pp_url&entry.2008861792=%EC%9D%BC%EB%B0%98";

/** 바로 시작하기 (비즈팅 회원가입 화면) */
const START_URL = "https://www.bizting.co.kr/register/agree";

type MediaKey = "skt" | "kb" | "cj" | "lp" | "push";

const MEDIA: {
  key: MediaKey;
  name: string;
  type: string;
  members: string;
  membersLabel: string;
  logo?: string;
  title: string;
  points: string[];
  tags: string[];
}[] = [
  {
    key: "skt", name: "SK텔레콤", type: "통신사", members: "1,700만+", membersLabel: "광고 동의 고객",
    logo: "https://www.bizting.co.kr/static/media/SK_logo.856e7791a6c7534e663a.png",
    title: "휴대폰 이용 데이터로 딱 맞는 고객 찾기",
    points: ["지금 머무는 위치 · 방문 장소로 실시간 발송", "앱 · 웹 이용, 전화 이력으로 관심 고객 선별", "사는 동네 · 직장 주변, 관심사까지 조합"],
    tags: ["#위치", "#앱웹이용", "#전화이력", "#관심사"],
  },
  {
    key: "kb", name: "KB국민카드", type: "카드사", members: "1,400만+", membersLabel: "광고 동의 고객",
    logo: "https://www.bizting.co.kr/static/media/KBcard_logo.278eb3b631c10c29a68e.png",
    title: "카드 결제 고객에게 바로",
    points: ["원하는 업종 · 매장에서 카드를 쓴 고객", "자주 찾는 브랜드 · 상품, 관심 스토어 반영", "개인사업자 · 백화점 이용 고객에게도 도달"],
    tags: ["#결제고객", "#개인사업자", "#백화점이용"],
  },
  {
    key: "cj", name: "CJ ONE", type: "포인트사", members: "1,400만+", membersLabel: "광고 동의 고객",
    logo: "https://www.bizting.co.kr/static/media/CJone_logo.7c0934eff31c6b95f72a.png",
    title: "제휴 브랜드 이용 고객에게 바로",
    points: ["CJ ONE 제휴 브랜드를 이용한 고객", "관심사 · 소비 성향별 고객군 선택", "구매 이력으로 취향까지 반영"],
    tags: ["#제휴브랜드", "#소비성향", "#구매이력"],
  },
  {
    key: "lp", name: "L.POINT", type: "포인트사", members: "1,100만+", membersLabel: "광고 동의 고객",
    logo: "https://www.bizting.co.kr/static/media/Lpoint_logo.ddb243cc05773d3726dc.png",
    title: "취향이 맞는 고객에게 바로",
    points: ["생활 취향 · 관심사별 고객군 선택", "소비 성향 · 구매 이력으로 더 정확하게"],
    tags: ["#반려견족", "#의료친화족", "#파인다이닝"],
  },
  {
    key: "push", name: "앱푸시", type: "생활 앱 알림", members: "2,900만+", membersLabel: "월 이용자",
    title: "앱을 쓰는 바로 그 순간에",
    points: ["페이북 · 하나Pay · 캐시워크 등 생활 앱 알림", "앱 설치 · 이용 행동에 맞춘 순간 발송", "이사 · 결혼 · 여행 등 생활 변화 고객 선택"],
    tags: ["#앱이용순간", "#설치이력", "#생활변화"],
  },
];

const STRENGTHS = [
  { no: "01", t: "고객 명단 없이 바로 시작", d: "우리 고객 명단이 없어도 괜찮아요. 매체사의 광고 수신 동의 고객에게 우리 브랜드를 손쉽게 알릴 수 있습니다." },
  { no: "02", t: "조건을 섞어 딱 맞는 고객만", d: "위치 · 행동 · 결제 · 관심사에 성별 · 연령까지 더해, 우리 상품을 좋아할 고객만 골라 보낼 수 있습니다." },
  { no: "03", t: "5개 매체 공식 채널로 믿고 발송", d: "통신사 · 카드사 · 포인트사 · 앱의 공식 채널로 도착해, 고객이 안심하고 열어봅니다." },
];

const TARGETING: { key: string; group: string; win: string; chips: string[]; media: string[] }[] = [
  { key: "pin", group: "위치", win: "매장 앞을 지나는 그 순간에", chips: ["지금 매장 근처", "다녀간 장소", "사는 곳 · 직장", "머무는 중"], media: ["SKT"] },
  { key: "call", group: "통화 이력", win: "이미 알아보는 고객에게 먼저", chips: ["업종 문의 고객", "경쟁사 통화 고객"], media: ["SKT"] },
  { key: "app", group: "앱 · 웹 이용", win: "경쟁사 고객까지 우리 고객으로", chips: ["사이트 · 앱 이용", "경쟁 앱 이용", "앱 새로 설치"], media: ["SKT", "앱푸시"] },
  { key: "card", group: "결제 · 구매", win: "실제로 지갑을 연 고객만", chips: ["업종 · 매장 결제", "제휴 브랜드 구매", "백화점 이용"], media: ["KB국민카드", "CJ ONE", "L.POINT"] },
  { key: "heart", group: "관심사 · 생활", win: "취향과 생활 변화에 맞춰", chips: ["골프 · 육아 · 반려견", "이사 · 결혼 · 여행"], media: ["SKT", "L.POINT", "앱푸시"] },
];

const SKT_TARGETS = [
  { no: "02", t: "웹 · 앱 이용 이력", d: "특정 사이트 · 앱을 이용한 고객, 경쟁사 앱 이용자에게 보낼 수 있어요.", ex: "부동산 앱 · 전시 예매 사이트 이용자" },
  { no: "03", t: "장소 방문 이력", d: "백화점 · 전시장 · 병원 등 특정 장소에 실제로 다녀간 고객에게 보낼 수 있어요.", ex: "3개월 내 미술관 · 박물관 방문자" },
  { no: "04", t: "전화 이력", d: "관련 업종 대표번호로 전화한 적 있는, 구매 의향이 높은 고객군입니다.", ex: "인테리어 · 이사 업체에 전화한 고객" },
  { no: "05", t: "관심사", d: "골프 · 육아 · 문화 등 평소 관심사가 맞는 고객을 골라 보낼 수 있어요.", ex: "서울 거주 + 문화 · 예술 관심 고객" },
  { no: "06", t: "사는 동네 · 직장 주변", d: "사는 지역과 직장 지역으로 동네 단위 고객에게 보낼 수 있어요.", ex: "○○시 거주 만 19세 이상" },
];

const PUSH_MAU: [string, number][] = [
  ["페이북", 791], ["하나Pay", 473], ["IBK i-ONE Bank", 451], ["캐시워크", 450], ["디지로카", 437], ["OK캐쉬백", 250],
];

const PUSH_MOMENTS = [
  { label: "관련 앱에 들어간 순간", value: 5.3, base: 2.0, desc: "숙박 · 경쟁 숙박 앱 진입 vs 일반 시점" },
  { label: "관련 앱을 설치한 직후", value: 7.7, base: 3.8, desc: "렌탈 · 이사 앱 설치 7일 이내 vs 31일 이상" },
  { label: "실제 이용하는 시간대", value: 10.7, base: 3.6, desc: "대리운전 · 야간 발송 vs 주간" },
  { label: "매체 앱을 닫는 순간", value: 11.1, base: 3.3, desc: "쇼핑 · 결제 앱 종료 시 vs 캠페인 평균" },
];

const REPORT_ITEMS = [
  { t: "실시간 통계", d: "발송 직후부터 지금까지의 결과를 한눈에", items: ["목표 대비 발송 성공 건수", "읽음률 · 반응률"] },
  { t: "연령 · 성별 통계", d: "누가 받고 누가 반응했는지 바로", items: ["연령별 · 성별 받은 고객 비율", "연령별 반응률"] },
  { t: "지역 통계", d: "어느 지역에서 반응이 좋았는지", items: ["시 · 도별 반응률 순위", "지역별 발송 비율"] },
];

const CASES = [
  { tag: "쇼핑 · 백화점", title: "겨울 할인 이벤트 · 방문 유도", channel: "SKT · 지금 머무는 위치", target: "백화점 500m 안에 10분 이상 머문 고객", read: 59.8, react: 10.08 },
  { tag: "전시", title: "무료 전시 관람 안내", channel: "SKT · 지금 머무는 위치", target: "전시장 1km 안에 10분 이상 머문 고객", read: 49.77, react: 7.17 },
  { tag: "뷰티", title: "첫 방문 1만 원 할인 이벤트", channel: "SKT · 사는 지역(추정) + 성·연령", target: "매장 인근 거주 추정 30~50대 여성", read: 65.77, react: 6.99 },
  { tag: "여행 · 앱", title: "항공권 특가 비교 서비스 안내", channel: "SKT · 성·연령 + 앱/웹 이용", target: "20~40세 · 타 여행 앱 방문 고객", read: 59.91, react: 5.41 },
  { tag: "설문조사 · 지자체", title: "시민 인식 설문조사", channel: "SKT · 지금 머무는 위치", target: "G시 반경 3km 안에 머무는 고객", read: 61.2, react: 4.74 },
  { tag: "건강기능식품", title: "명절 선물 프로모션", channel: "SKT · 지금 머무는 위치", target: "터미널 · 역 주변에 머무는 고객", read: 68.4, react: 3.25 },
];

const HOW = [
  { t: "직접 발송", d: "비즈팅 사이트에서 고객 조건과 문구를 정하고, 포인트를 충전해 바로 보낼 수 있습니다.", rec: "소상공인 · 매장 · 마케터" },
  { t: "대행 발송", d: "고객 조건 설정부터 문구, 승인, 발송, 결과 리포트까지 비즈팅이 모두 맡아 드립니다.", rec: "분양 · 대형 캠페인" },
  { t: "API 연동", d: "비즈팅 API를 우리 서비스에 붙여, 이용 고객에게 광고 기능을 직접 제공할 수 있습니다.", rec: "광고 기능을 더하고 싶은 기업", badge: "협의 도입" },
];

const ADDONS = [
  {
    key: "npass", t: "N-PASS", sub: "광고 유입 고객 확인",
    d: "네이버 간편 로그인으로 광고를 보고 들어온 고객이 누구인지 알고, 고객 정보까지 직접 모을 수 있습니다.",
    points: ["별도 추적 장치 없이 광고로 들어온 고객 확인", "간편 로그인이라 고객 참여 부담이 적음", "모은 고객 정보로 다음 마케팅까지 연결"],
  },
  {
    key: "page", t: "웹페이지 제작", sub: "이벤트 안내 페이지",
    d: "메시지를 누르면 열리는 이벤트 안내 페이지를 함께 만들어 드립니다. 고객마다 다른 쿠폰번호도 넣을 수 있어요.",
    points: ["메시지를 누르면 바로 열리는 안내 페이지", "고객마다 다른 쿠폰번호 넣기", "페이지를 따로 준비하지 않아도 함께 제작"],
  },
  {
    key: "repeat", t: "정기 발송", sub: "예산 맞춤 자동 집행",
    d: "원하는 예산을 정해 두면 고객 맞춤 광고를 정기적으로 이어서 보냅니다. 꾸준히 고객을 만날 수 있습니다.",
    points: ["예산만 정하면 정기적으로 이어서 발송", "매번 새로 신청하지 않아도 됨", "꾸준한 노출로 고객과의 접점 유지"],
  },
];

/* ============================ 공통 조각 ============================ */
/*
 * 디자인 기준: 사용자가 준 레퍼런스(핀터레스트 4장) — 단색 면 + 평평한 원 + 에디토리얼 머리말(라벨 | 제목) + 01·02 번호 목록.
 * 그라데이션·빛 번짐·호버 들림 효과는 쓰지 않는다.
 *   메인 블루  #5D87FF   원(블루 위) #7097FF / #85A7FF
 *   연한 면    #EEF2FF / #F6F8FF   원(연한 면 위) #DFE7FF
 *   글자 네이비 #2A3547  보조 #6B7380  선 #E3E8F2
 */

const FONT = `@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css");`;

const WRAP = "tw-relative tw-mx-auto tw-w-full tw-max-w-[1200px] tw-px-5 sm:tw-px-8 md:tw-px-10";
/** 제목: 모바일에선 줄을 고르게, 데스크톱에선 지정한 줄바꿈 */
const TITLE = "tw-m-0 tw-text-[28px] tw-font-bold tw-leading-[1.38] tw-tracking-[-0.035em] [text-wrap:balance] sm:tw-text-[34px] md:tw-text-[40px]";
const BODY = "tw-mb-0 tw-text-[15px] tw-leading-[1.8] [text-wrap:pretty] sm:tw-text-[16px]";
/** 데스크톱에서만 줄바꿈 */
const Br = () => <br className="tw-hidden md:tw-block" />;

/** 화면에 들어오면 아래에서 살짝 떠오르며 나타남 */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // IntersectionObserver 를 못 쓰는 브라우저에서는 처음부터 보이게 한다
  const [on, setOn] = useState(() => !("IntersectionObserver" in window));
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      // 화면에 들어왔거나, 빠르게 지나쳐 이미 위로 올라간 경우 모두 보이게 한다
      ([e]) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { setOn(true); io.disconnect(); } },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`tw-transition-all tw-duration-700 tw-ease-out motion-reduce:tw-transition-none ${on ? "tw-translate-y-0 tw-opacity-100" : "tw-translate-y-5 tw-opacity-0 motion-reduce:tw-translate-y-0 motion-reduce:tw-opacity-100"} ${className}`}
    >
      {children}
    </div>
  );
}

function Arrow({ className = "tw-h-4 tw-w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Check({ className = "tw-h-4 tw-w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

function InquiryButton({ label = "도입 문의", tone = "white", full = false }: { label?: string; tone?: "white" | "blue"; full?: boolean }) {
  const color = tone === "white"
    ? "tw-bg-white tw-text-[#2A3547] hover:tw-bg-[#F6F8FF] hover:tw-text-[#2A3547]"
    : "tw-bg-[#5D87FF] tw-text-white hover:tw-bg-[#4F7BF5] hover:tw-text-white";
  return (
    <a
      href={INQUIRY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`tw-group tw-inline-flex tw-h-[52px] tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-px-7 tw-text-[16px] tw-font-bold tw-no-underline tw-transition-colors ${full ? "tw-w-full sm:tw-w-auto" : ""} ${color}`}
    >
      {label}
      <span className="tw-transition-transform tw-duration-300 group-hover:tw-translate-x-1"><Arrow /></span>
    </a>
  );
}

/** 바로 시작하기 + 도입 문의 세트. 파란 바탕 위(onBlue)에서는 흰 버튼 + 흰 테두리 */
function CtaPair({ onBlue = true, center = false }: { onBlue?: boolean; center?: boolean }) {
  const base = "tw-group tw-inline-flex tw-h-[54px] tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-px-8 tw-text-[16px] tw-font-bold tw-no-underline tw-transition-colors sm:tw-w-auto";
  const primary = onBlue ? "tw-bg-white tw-text-[#3F6BEF] hover:tw-bg-[#F6F8FF] hover:tw-text-[#3F6BEF]" : "tw-bg-[#5D87FF] tw-text-white hover:tw-bg-[#4F7BF5] hover:tw-text-white";
  const secondary = onBlue
    ? "tw-border tw-border-solid tw-border-white/70 tw-text-white hover:tw-bg-white/10 hover:tw-text-white"
    : "tw-border tw-border-solid tw-border-[#CFD9F5] tw-text-[#2A3547] hover:tw-bg-[#F6F8FF] hover:tw-text-[#2A3547]";
  return (
    <div className={`tw-flex tw-flex-col tw-gap-3 sm:tw-flex-row sm:tw-items-center ${center ? "sm:tw-justify-center" : ""}`}>
      <a href={START_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${primary}`}>
        바로 시작하기
        <span className="tw-transition-transform tw-duration-300 group-hover:tw-translate-x-1"><Arrow /></span>
      </a>
      <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${secondary}`}>도입 문의</a>
    </div>
  );
}

/** 레퍼런스식 머리말: 번호 — 라벨 | 영문, 굵은 제목, 짧은 설명 (왼쪽 정렬) */
function SectionHead({ no, label, title, desc, light = false, className = "" }: { no: string; label: string; title: ReactNode; desc?: ReactNode; light?: boolean; className?: string }) {
  return (
    <Reveal className={`tw-mb-10 tw-max-w-[640px] md:tw-mb-14 ${className}`}>
      <div className={`tw-flex tw-items-center tw-gap-3 tw-text-[13px] tw-font-semibold tw-tracking-[0.06em] ${light ? "tw-text-white/85" : "tw-text-[#5D87FF]"}`}>
        <span className="tw-font-bold tw-italic">{no}</span>
        <span className={`tw-h-px tw-w-8 ${light ? "tw-bg-white/60" : "tw-bg-[#5D87FF]"}`} />
        <span>{label}</span>
      </div>
      <h2 className={`tw-mt-4 ${TITLE} ${light ? "tw-text-white" : "tw-text-[#2A3547]"}`}>{title}</h2>
      {desc && <p className={`tw-mt-4 ${BODY} ${light ? "tw-text-white/85" : "tw-text-[#6B7380]"}`}>{desc}</p>}
    </Reveal>
  );
}

/** 매체 로고: 로고마다 여백이 달라 보이는 크기를 높이로 맞춤. 앱푸시는 로고가 없어 같은 크기의 글자 로고로 */
const LOGO_H: Record<string, string> = { skt: "tw-h-[21px] md:tw-h-[23px]", kb: "tw-h-[27px] md:tw-h-[30px]", cj: "tw-h-[22px] md:tw-h-[24px]", lp: "tw-h-[22px] md:tw-h-[24px]" };
function MediaLogo({ m }: { m: (typeof MEDIA)[number] }) {
  if (m.logo) return <img src={m.logo} alt={m.name} className={`tw-w-auto tw-object-contain ${LOGO_H[m.key] ?? "tw-h-6"}`} />;
  return (
    <span className="tw-inline-flex tw-items-center tw-gap-1.5 tw-text-[20px] tw-font-extrabold tw-leading-none tw-tracking-[-0.03em] tw-text-[#2A3547] md:tw-text-[22px]">
      <svg className="tw-h-[22px] tw-w-[22px] tw-text-[#5D87FF] md:tw-h-6 md:tw-w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /><circle cx="15.5" cy="6.5" r="2" fill="currentColor" stroke="none" /></svg>
      앱푸시
    </span>
  );
}

/** 평평한 원 장식 (레퍼런스의 단색 원) */
function Circle({ className, color }: { className: string; color: string }) {
  return <span aria-hidden="true" className={`tw-pointer-events-none tw-absolute tw-rounded-full ${className}`} style={{ background: color }} />;
}

/** 무광 3D 구슬 (점토 렌더 느낌) */
function Sphere({ className, tone = "blue", style }: { className: string; tone?: "blue" | "white" | "holo"; style?: CSSProperties }) {
  const look: Record<string, CSSProperties> = {
    blue: { background: "radial-gradient(circle at 34% 30%, #B9CCFF 0%, #8AA9FF 28%, #5D87FF 58%, #3E66DB 100%)", boxShadow: "inset -10px -14px 26px rgba(20,40,140,.35), 0 26px 40px -18px rgba(18,34,110,.45)" },
    white: { background: "radial-gradient(circle at 34% 30%, #ffffff 0%, #F3F6FF 34%, #D8E2FF 70%, #B4C6F7 100%)", boxShadow: "inset -10px -14px 24px rgba(70,100,190,.22), 0 26px 40px -18px rgba(18,34,110,.4)" },
    // 홀로그램: 블루 · 바이올렛 · 민트가 도는 무지갯빛 구슬
    holo: {
      background: "radial-gradient(circle at 30% 26%, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 18%, rgba(255,255,255,0) 42%), conic-gradient(from 210deg at 55% 55%, #8FB0FF, #B9A8FF, #F1C9FF, #A8F0F2, #7FA6FF, #8FB0FF)",
      boxShadow: "inset -12px -16px 28px rgba(60,70,190,.35), inset 8px 10px 18px rgba(255,255,255,.45), 0 28px 44px -20px rgba(30,40,140,.5)",
    },
  };
  return <span aria-hidden="true" className={`tw-pointer-events-none tw-absolute tw-rounded-full ${className}`} style={{ ...look[tone], ...style }} />;
}

/* ============================== 섹션 ============================== */

/** 3D 휴대폰: 금속 테두리 + 검은 베젤 + 측면 두께 + 바닥 그림자 */
function Phone3D({ children, className = "", tilt }: { children: ReactNode; className?: string; tilt: string }) {
  return (
    <div className={`tw-absolute ${className}`} style={{ transform: tilt, transformStyle: "preserve-3d" }}>
      <span aria-hidden="true" className="tw-absolute -tw-bottom-8 tw-left-[10%] tw-h-8 tw-w-[80%] tw-rounded-[50%] tw-bg-[#14246e]/40 tw-blur-xl" />
      <div
        className="tw-relative tw-rounded-[44px] tw-p-[3px]"
        style={{
          background: "linear-gradient(150deg, #FAFBFF 0%, #E3E8F4 35%, #B9C3DB 70%, #9AA7C6 100%)",
          boxShadow: "10px 10px 0 -2px #7D90C8, 14px 15px 0 -3px #6075B5, 0 44px 70px -30px rgba(12,26,90,.7)",
        }}
      >
        <span aria-hidden="true" className="tw-absolute -tw-left-[3px] tw-top-24 tw-h-10 tw-w-[3px] tw-rounded-l tw-bg-[#AEB9D6]" />
        <span aria-hidden="true" className="tw-absolute -tw-left-[3px] tw-top-36 tw-h-14 tw-w-[3px] tw-rounded-l tw-bg-[#AEB9D6]" />
        <span aria-hidden="true" className="tw-absolute -tw-right-[3px] tw-top-28 tw-h-16 tw-w-[3px] tw-rounded-r tw-bg-[#94A2C4]" />
        <div className="tw-rounded-[41px] tw-bg-[#121726] tw-p-[7px]">
          <div className="tw-relative tw-overflow-hidden tw-rounded-[34px] tw-bg-[#F5F7FC]">
            <div className="tw-flex tw-items-center tw-justify-between tw-px-6 tw-pb-1 tw-pt-3 tw-text-[11px] tw-font-semibold tw-text-[#2A3547]">
              <span>10:24</span>
              <span className="tw-h-[20px] tw-w-[76px] tw-rounded-full tw-bg-[#121726]" />
              <span className="tw-tracking-widest">•••</span>
            </div>
            {children}
            {/* 유리면 반사 (아주 옅게) */}
            <span aria-hidden="true" className="tw-pointer-events-none tw-absolute tw-inset-0" style={{ background: "linear-gradient(120deg, rgba(255,255,255,.35) 0%, rgba(255,255,255,0) 30%)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** 마우스 위치에 따라 살짝 기울어지는 3D 무대 (터치 기기·동작 줄이기 설정에선 꺼짐) */
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { el.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`; });
    };
    window.addEventListener("pointermove", onMove);
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return ref;
}

function Hero() {
  const stage = useTilt();
  return (
    <section id="bz-top" className="tw-relative tw-overflow-hidden tw-bg-[#5D87FF] tw-text-white">
      {/* 평평한 원 (레퍼런스) */}
      <Circle color="#6A91FF" className="-tw-right-40 -tw-top-48 tw-h-[640px] tw-w-[640px] md:-tw-right-24" />
      <Circle color="#7499FF" className="-tw-right-10 tw-top-[38%] tw-h-[360px] tw-w-[360px] md:tw-right-[18%]" />
      <Circle color="#6A91FF" className="-tw-bottom-40 -tw-left-32 tw-h-[420px] tw-w-[420px]" />

      <div className={`${WRAP} tw-grid tw-items-center tw-gap-6 tw-pb-16 tw-pt-14 sm:tw-pt-20 lg:tw-grid-cols-[1fr_1fr] lg:tw-gap-10 lg:tw-pb-24 lg:tw-pt-24`}>
        <div className="tw-relative tw-z-10">
          <div className="tw-flex tw-items-center tw-gap-3 tw-text-[13px] tw-font-semibold tw-tracking-[0.06em] tw-text-white/85">
            <span className="tw-font-bold">비즈팅</span>
            <span className="tw-h-px tw-w-8 tw-bg-white/60" />
            <span>빅데이터 타겟 메시지 광고</span>
          </div>
          <h1 className="tw-mb-0 tw-mt-5 tw-text-[34px] tw-font-bold tw-leading-[1.3] tw-tracking-[-0.04em] tw-text-white sm:tw-text-[46px] lg:tw-text-[54px]">
            <span className="tw-block tw-overflow-hidden"><span className="tw-block tw-animate-rise">고객 명단이 없어도</span></span>
            <span className="tw-block tw-overflow-hidden"><span className="tw-block tw-animate-rise [animation-delay:110ms]">관심 있는 고객에게</span></span>
            <span className="tw-block tw-overflow-hidden"><span className="tw-block tw-animate-rise [animation-delay:220ms]">정확히 닿습니다</span></span>
          </h1>
          <p className="tw-mt-6 tw-max-w-[30em] tw-animate-pop tw-text-white/90 [animation-delay:350ms] tw-mb-0 tw-text-[15px] tw-leading-[1.8] [text-wrap:pretty] sm:tw-text-[17px]">
            통신사 · 카드사 · 포인트사가 가진 데이터로 우리 브랜드에 관심 있을 고객을 직접 찾아, 공식 채널로 정확하게 전달합니다.
          </p>
          <div className="tw-mt-8 tw-animate-pop [animation-delay:450ms] lg:tw-mt-10">
            <CtaPair />
          </div>
        </div>

        {/* 3D 무대: 휴대폰 두 대 + 무광 구슬 */}
        <div className="tw-relative tw-mx-auto tw-mt-4 tw-h-[400px] tw-w-[320px] tw-animate-pop [animation-delay:250ms] sm:tw-h-[540px] sm:tw-w-[440px] lg:tw-mt-0" style={{ perspective: "1600px" }}>
          {/* 궤도 선 + 도는 빛 점 */}
          <span aria-hidden="true" className="tw-pointer-events-none tw-absolute tw-left-1/2 tw-top-1/2 tw-h-[118%] tw-w-[118%] -tw-translate-x-1/2 -tw-translate-y-1/2 tw-rounded-full tw-border tw-border-solid tw-border-white/25" />
          <span aria-hidden="true" className="tw-pointer-events-none tw-absolute tw-left-1/2 tw-top-1/2 tw-h-[118%] tw-w-[118%] -tw-translate-x-1/2 -tw-translate-y-1/2 tw-animate-spin motion-reduce:tw-animate-none" style={{ animationDuration: "26s" }}>
            <span className="tw-absolute tw-left-1/2 -tw-top-1.5 tw-h-3 tw-w-3 -tw-translate-x-1/2 tw-rounded-full tw-bg-white tw-shadow-[0_0_14px_4px_rgba(255,255,255,.7)]" />
          </span>
          <span aria-hidden="true" className="tw-pointer-events-none tw-absolute tw-left-1/2 tw-top-1/2 tw-h-[86%] tw-w-[86%] -tw-translate-x-1/2 -tw-translate-y-1/2 tw-rounded-full tw-border tw-border-dashed tw-border-white/20" />
          <Sphere tone="holo" className="-tw-right-6 tw-top-[34%] tw-h-20 tw-w-20 tw-animate-float-slow sm:-tw-right-12 sm:tw-h-28 sm:tw-w-28" />
          <Sphere tone="white" className="tw-left-[40%] -tw-top-2 tw-h-9 tw-w-9 tw-animate-float sm:tw-h-11 sm:tw-w-11" />

          <div ref={stage} className="tw-absolute tw-inset-0 tw-transition-transform tw-duration-300 tw-ease-out" style={{ transformStyle: "preserve-3d" }}>
            <div className="tw-absolute tw-left-0 tw-top-0 tw-h-[540px] tw-w-[440px] tw-origin-top-left tw-scale-[0.727] sm:tw-scale-100" style={{ transformStyle: "preserve-3d" }}>
              {/* 뒤: 실시간 리포트 */}
              <Phone3D className="tw-right-0 tw-top-4 tw-w-[226px]" tilt="rotateY(-22deg) rotateX(8deg) rotateZ(6deg) translateZ(-50px)">
                <div className="tw-px-4 tw-pb-6 tw-pt-3">
                  <div className="tw-text-[11px] tw-font-bold tw-text-[#5D87FF]">실시간 리포트</div>
                  <div className="tw-mt-1 tw-text-[14px] tw-font-bold tw-text-[#2A3547]">오늘 발송 결과</div>
                  <div className="tw-mt-3 tw-rounded-2xl tw-bg-white tw-p-3.5">
                    <div className="tw-text-[10px] tw-text-[#6B7380]">반응률</div>
                    <div className="tw-text-[24px] tw-font-bold tw-tracking-tight tw-text-[#5D87FF]">10.08%</div>
                    <div className="tw-mt-2 tw-flex tw-h-14 tw-items-end tw-gap-1.5">
                      {[30, 46, 38, 64, 52, 80, 92].map((h, i) => (
                        <span key={i} className={`tw-flex-1 tw-rounded-t ${i === 6 ? "tw-bg-[#5D87FF]" : "tw-bg-[#DFE7FF]"}`} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="tw-mt-2.5 tw-grid tw-grid-cols-2 tw-gap-2">
                    <div className="tw-rounded-xl tw-bg-white tw-p-2.5"><div className="tw-text-[9px] tw-text-[#6B7380]">읽음률</div><div className="tw-text-[14px] tw-font-bold tw-text-[#2A3547]">59.8%</div></div>
                    <div className="tw-rounded-xl tw-bg-white tw-p-2.5"><div className="tw-text-[9px] tw-text-[#6B7380]">타겟</div><div className="tw-text-[11px] tw-font-bold tw-text-[#2A3547]">백화점 500m</div></div>
                  </div>
                </div>
              </Phone3D>

              {/* 앞: SKT 발송 메시지 */}
              <Phone3D className="tw-bottom-8 tw-left-0 tw-z-10 tw-w-[266px]" tilt="rotateY(16deg) rotateX(7deg) rotateZ(-4deg) translateZ(40px)">
                {/* 실제 SKT 문자 화면 구조: 발신자 줄 → [Web발신](광고) 확인된 발신번호 → 회색 말풍선(배너 + 본문) */}
                <div className="tw-flex tw-items-center tw-gap-2 tw-bg-white tw-px-3 tw-pb-2 tw-pt-1">
                  <svg className="tw-h-4 tw-w-4 tw-shrink-0 tw-text-[#2A3547]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  <span className="tw-flex tw-h-8 tw-w-8 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#3617ce] tw-text-[14px] tw-font-black tw-text-white">T</span>
                  <div className="tw-min-w-0 tw-flex-1">
                    <div className="tw-truncate tw-text-[13px] tw-font-bold tw-text-[#111]">SK텔레콤 제휴 혜택</div>
                    <div className="tw-text-[9px] tw-text-[#8A93A3]">발신번호</div>
                  </div>
                  <span className="tw-text-[13px] tw-font-bold tw-leading-none tw-text-[#2A3547]">⋮</span>
                </div>
                <div className="tw-relative tw-h-[392px] tw-overflow-hidden tw-bg-white tw-px-3 tw-pt-2">
                  <div className="tw-flex tw-items-center tw-gap-1 tw-text-[9.5px] tw-text-[#6B7380]">
                    [Web발신] (광고)
                    <span className="tw-flex tw-h-3 tw-w-3 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#2F6BFF] tw-text-white"><Check className="tw-h-2 tw-w-2" /></span>
                    <span className="tw-font-semibold tw-text-[#2F6BFF]">확인된 발신번호</span>
                  </div>
                  <div className="tw-mt-1.5 tw-w-[92%] tw-overflow-hidden tw-rounded-[16px] tw-bg-[#F1F2F4]">
                    {/* 배너 이미지 */}
                    <div className="tw-relative tw-h-[132px] tw-overflow-hidden tw-bg-[#5D87FF] tw-px-3 tw-pt-3 tw-text-white">
                      <Circle color="#7499FF" className="-tw-right-8 -tw-top-10 tw-h-32 tw-w-32" />
                      <Sphere tone="white" className="tw-bottom-3 tw-right-4 tw-h-14 tw-w-14" style={{ boxShadow: "inset -6px -8px 14px rgba(70,100,190,.25), 0 10px 16px -8px rgba(18,34,110,.5)" }} />
                      <div className="tw-relative tw-text-center tw-text-[11px] tw-font-extrabold">주말 한정 방문 혜택</div>
                      <div className="tw-relative tw-text-center tw-text-[24px] tw-font-black tw-leading-tight tw-tracking-[-0.04em]">OO베이커리</div>
                      <div className="tw-relative tw-mt-2 tw-w-[58%] tw-space-y-1">
                        <div className="tw-rounded-md tw-bg-white tw-px-2 tw-py-1 tw-text-center"><div className="tw-text-[7px] tw-font-bold tw-text-[#2A3547]">혜택 1</div><div className="tw-text-[9px] tw-font-black tw-text-[#3F6BEF]">전 품목 20% 할인</div></div>
                        <div className="tw-rounded-md tw-bg-white tw-px-2 tw-py-1 tw-text-center"><div className="tw-text-[7px] tw-font-bold tw-text-[#2A3547]">혜택 2</div><div className="tw-text-[9px] tw-font-black tw-text-[#3F6BEF]">음료 1잔 무료</div></div>
                      </div>
                    </div>
                    {/* 본문 */}
                    <div className="tw-px-3 tw-pb-4 tw-pt-2.5 tw-text-[9.5px] tw-leading-[1.55] tw-text-[#222]">
                      <div className="tw-text-[11px] tw-font-bold">[SKT] OO베이커리 방문 혜택 안내</div>
                      <div className="tw-mt-1">■ 문의: OO베이커리 고객센터</div>
                      <div className="tw-mt-2">고객님, 안녕하세요.<br />지금 계신 곳 가까이에 OO베이커리가 있어요.</div>
                      <div className="tw-mt-2">■ 방문 고객 특별 혜택<br />① 전 품목 20% 할인<br />② 음료 1잔 무료 증정</div>
                      <div className="tw-mt-2">▶ 혜택 받기:<br />(<span className="tw-text-[#2F6BFF] tw-underline">https://bzcht.kr/t/예시</span>)</div>
                      <div className="tw-mt-2 tw-text-[#555]">※ 이 메시지는 SK텔레콤에서 혜택/광고 수신에 동의하신 고객님께 보내 드렸습니다.</div>
                    </div>
                  </div>
                  <span aria-hidden="true" className="tw-pointer-events-none tw-absolute tw-inset-x-0 tw-bottom-0 tw-h-10 tw-bg-gradient-to-t tw-from-white tw-to-white/0" />
                </div>
              </Phone3D>

              {/* 타겟 조건 카드 */}
              <div className="tw-absolute tw-right-2 tw-bottom-16 tw-z-20 sm:-tw-right-14 tw-flex tw-animate-float tw-items-center tw-gap-3 tw-rounded-2xl tw-bg-white tw-px-4 tw-py-3 tw-shadow-[0_20px_36px_-18px_rgba(12,26,90,.55)]" style={{ transform: "translateZ(160px)" }}>
                <span className="tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#EEF2FF] tw-text-[#5D87FF]">
                  <svg className="tw-h-5 tw-w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.6" /></svg>
                </span>
                <div>
                  <div className="tw-text-[13px] tw-font-bold tw-text-[#2A3547]">강남역 반경 500m</div>
                  <div className="tw-text-[11px] tw-text-[#6B7380]">지금 10분 이상 머문 고객</div>
                </div>
              </div>
            </div>
          </div>

          <Sphere tone="holo" className="tw-bottom-0 tw-right-10 tw-z-30 tw-h-14 tw-w-14 tw-animate-float sm:tw-right-16 sm:tw-h-[72px] sm:tw-w-[72px]" />
        </div>
      </div>
    </section>
  );
}

/** 숫자 + 제휴 매체 */
function StatBoard() {
  return (
    <section className="tw-border-b tw-border-solid tw-border-[#E3E8F2] tw-bg-white">
      <div className={WRAP}>
        <div className="tw-grid tw-grid-cols-2 lg:tw-grid-cols-4">
          {[
            ["1,700만+", "SKT 광고 수신 동의 고객"],
            ["2,900만+", "앱푸시 매체 월 이용자"],
            ["5개", "통신 · 카드 · 포인트 · 앱 매체"],
            ["10.08%", "최고 반응률 (일반 약 1%)"],
          ].map(([v, l], i) => (
            <div key={l} className={`tw-border-solid tw-border-[#E3E8F2] tw-py-8 md:tw-py-10 ${i % 2 === 1 ? "tw-border-l tw-pl-5 sm:tw-pl-8" : "tw-pr-4"} ${i === 2 ? "lg:tw-border-l lg:tw-pl-8" : ""} ${i < 2 ? "tw-border-b lg:tw-border-b-0" : ""} ${i > 0 ? "lg:tw-pl-8" : ""}`}>
              <div className="tw-text-[28px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547] md:tw-text-[34px]">{v}</div>
              <div className="tw-mt-1 tw-text-[13px] tw-text-[#6B7380] md:tw-text-[14px]">{l}</div>
            </div>
          ))}
        </div>
        <div className="tw-flex tw-flex-col tw-gap-4 tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-py-7 md:tw-flex-row md:tw-items-center md:tw-gap-10">
          <span className="tw-shrink-0 tw-text-[13px] tw-font-semibold tw-text-[#8A93A3]">공식 제휴 매체</span>
          <div className="tw-flex tw-flex-wrap tw-items-center tw-gap-x-8 tw-gap-y-4 md:tw-gap-x-12">
            {MEDIA.map((m) => (
              <span key={m.key} className="tw-flex tw-h-8 tw-items-center"><MediaLogo m={m} /></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** 01 강점 — 왼쪽 제목, 오른쪽 번호 목록 (오메기떡 레퍼런스) */
function Why() {
  return (
    <section id="bz-why" className="tw-relative tw-scroll-mt-24 tw-overflow-hidden tw-bg-white tw-py-20 md:tw-py-28">
      <Circle color="#F1F5FF" className="-tw-left-40 tw-top-24 tw-h-[420px] tw-w-[420px]" />
      <div className={`${WRAP} tw-grid tw-gap-4 lg:tw-grid-cols-[0.9fr_1.1fr] lg:tw-gap-20`}>
        <SectionHead
          no="01"
          label="왜 비즈팅인가"
          title={<>고객 명단이 없어도,<Br /> 원하는 고객을<Br /> 바로 찾아 보냅니다</>}
          desc="통신사 · 카드사 등이 가진 데이터로, 우리 상품에 관심 있을 고객을 대신 찾아 드립니다."
          className="lg:tw-sticky lg:tw-top-24 lg:tw-self-start"
        />
        <div>
          {STRENGTHS.map((s, i) => (
            <Reveal key={s.no} delay={i * 100}>
              <div className="tw-grid tw-grid-cols-[56px_1fr] tw-gap-x-4 tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-py-8 sm:tw-grid-cols-[88px_1fr] md:tw-py-10">
                <span className="tw-text-[30px] tw-font-bold tw-italic tw-leading-none tw-text-[#5D87FF] sm:tw-text-[40px]">{s.no}</span>
                <div>
                  <h3 className="tw-m-0 tw-text-[20px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547] sm:tw-text-[22px]">{s.t}</h3>
                  <p className={`tw-mt-3 ${BODY} tw-text-[#6B7380]`}>{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="tw-border-t tw-border-solid tw-border-[#E3E8F2]" />
        </div>
      </div>
    </section>
  );
}

/** 타겟팅 아이콘 */
function TIcon({ k, className = "tw-h-7 tw-w-7" }: { k: string; className?: string }) {
  const d: Record<string, ReactNode> = {
    pin: <><path d="M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.6" /></>,
    call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
    app: <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><path d="M16.5 13.5v6M13.5 16.5h6" /></>,
    card: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h4" /></>,
    heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.4 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d[k]}</svg>;
}

/** 02 타겟팅 — 한눈에: 큰 아이콘 + 한 줄 장점 + 키워드 칩 */
function Targeting() {
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-[#EEF2FF] tw-py-20 md:tw-py-28">
      <Circle color="#E2E9FF" className="-tw-right-32 -tw-top-24 tw-h-[440px] tw-w-[440px]" />
      <div className={WRAP}>
        <SectionHead no="02" label="타겟팅" title="이런 고객에게 골라서 보냅니다" desc="다섯 가지 데이터를 섞고, 성별 · 연령까지 더해 좁혀요." />
        <div className="tw-grid tw-gap-4 md:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-5">
          {TARGETING.map((g, i) => {
            const big = i === 0;
            return (
              <Reveal key={g.group} delay={(i % 3) * 70} className={`tw-h-full ${big ? "md:tw-col-span-2" : ""}`}>
                <article className={`tw-relative tw-flex tw-h-full tw-flex-col tw-overflow-hidden tw-rounded-[26px] tw-p-7 sm:tw-p-8 ${big ? "tw-bg-[#5D87FF] tw-text-white" : "tw-bg-white"}`}>
                  {big && <><Circle color="#6A91FF" className="-tw-right-16 -tw-top-20 tw-h-72 tw-w-72" /><Circle color="#7499FF" className="tw-right-16 tw-top-16 tw-h-28 tw-w-28" /></>}
                  <div className="tw-relative tw-flex tw-items-start tw-justify-between tw-gap-4">
                    <span className={`tw-flex tw-h-16 tw-w-16 tw-items-center tw-justify-center tw-rounded-[20px] ${big ? "tw-bg-white tw-text-[#5D87FF]" : "tw-bg-[#EEF2FF] tw-text-[#5D87FF]"}`}><TIcon k={g.key} className="tw-h-8 tw-w-8" /></span>
                    <span className={`tw-text-[12px] tw-font-semibold ${big ? "tw-text-white/80" : "tw-text-[#97A0B3]"}`}>{g.media.join(" · ")}</span>
                  </div>
                  <div className={`tw-relative tw-mt-7 tw-text-[14px] tw-font-bold ${big ? "tw-text-white/85" : "tw-text-[#5D87FF]"}`}>{g.group}</div>
                  <h3 className={`tw-relative tw-mb-0 tw-mt-1 tw-text-[22px] tw-font-bold tw-leading-[1.35] tw-tracking-[-0.03em] [text-wrap:balance] ${big ? "tw-text-white sm:tw-text-[30px]" : "tw-text-[#2A3547] sm:tw-text-[24px]"}`}>{g.win}</h3>
                  <div className="tw-relative tw-mt-auto tw-flex tw-flex-wrap tw-gap-2 tw-pt-6">
                    {g.chips.map((c) => (
                      <span key={c} className={`tw-rounded-full tw-px-3.5 tw-py-1.5 tw-text-[13px] tw-font-semibold ${big ? "tw-bg-white tw-text-[#3F6BEF]" : "tw-bg-[#F1F4FC] tw-text-[#4B5363]"}`}>{c}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** 03 매체 */
function Media() {
  return (
    <section className="tw-bg-white tw-py-20 md:tw-py-28">
      <div className={WRAP}>
        <SectionHead
          no="03"
          label="제휴 매체"
          title={<>5개 매체의 데이터로<Br /> 가장 잘 맞는 고객을 찾아요</>}
          desc="매체마다 가진 데이터가 다릅니다. 목표에 맞는 매체를 고르거나 여러 매체를 함께 쓸 수 있어요."
        />
        <div className="tw-grid tw-gap-4 md:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-5">
          {MEDIA.map((m, i) => {
            const hero = i === 0;
            return (
              <Reveal key={m.key} delay={(i % 3) * 80} className={`tw-h-full ${hero ? "md:tw-col-span-2" : ""}`}>
                <article className={`tw-relative tw-flex tw-h-full tw-flex-col tw-overflow-hidden tw-rounded-[24px] tw-p-7 md:tw-p-8 ${hero ? "tw-bg-[#5D87FF] tw-text-white" : "tw-border tw-border-solid tw-border-[#E3E8F2] tw-bg-white"}`}>
                  {hero && <><Circle color="#6A91FF" className="-tw-right-24 -tw-top-24 tw-h-72 tw-w-72" /><Circle color="#7499FF" className="tw-right-10 tw-top-24 tw-h-28 tw-w-28" /></>}
                  <div className="tw-relative tw-flex tw-items-center tw-justify-between tw-gap-4">
                    <div className={`tw-flex tw-h-12 tw-min-w-[148px] tw-items-center tw-justify-center tw-rounded-xl tw-bg-white tw-px-4 ${hero ? "" : "tw-border tw-border-solid tw-border-[#EEF1F7]"}`}>
                      <MediaLogo m={m} />
                    </div>
                    <div className="tw-shrink-0 tw-text-right">
                      <div className={`tw-whitespace-nowrap tw-text-[24px] tw-font-bold tw-tracking-tight ${hero ? "tw-text-white" : "tw-text-[#2A3547]"}`}>{m.members}</div>
                      <div className={`tw-text-[12px] ${hero ? "tw-text-white/80" : "tw-text-[#8A93A3]"}`}>{m.membersLabel}</div>
                    </div>
                  </div>
                  <div className={`tw-relative tw-mt-8 tw-text-[13px] tw-font-semibold ${hero ? "tw-text-white/80" : "tw-text-[#5D87FF]"}`}>{m.name} · {m.type}</div>
                  <h3 className={`tw-relative tw-mb-0 tw-mt-1.5 tw-text-[20px] tw-font-bold tw-tracking-[-0.03em] md:tw-text-[22px] ${hero ? "tw-text-white" : "tw-text-[#2A3547]"}`}>{m.title}</h3>
                  <ul className={`tw-relative tw-m-0 tw-mt-5 tw-grid tw-list-none tw-gap-2 tw-p-0 ${hero ? "md:tw-grid-cols-3 md:tw-gap-6" : ""}`}>
                    {m.points.map((p) => (
                      <li key={p} className={`tw-flex tw-items-start tw-gap-2 tw-text-[14px] tw-leading-[1.65] [text-wrap:pretty] ${hero ? "tw-text-white/90" : "tw-text-[#4B5363]"}`}>
                        <span className={`tw-mt-[4px] tw-shrink-0 ${hero ? "tw-text-white" : "tw-text-[#5D87FF]"}`}><Check className="tw-h-3.5 tw-w-3.5" /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className={`tw-relative tw-mt-auto tw-pt-6 tw-text-[13px] ${hero ? "tw-text-white/75" : "tw-text-[#8A93A3]"}`}>{m.tags.join("  ")}</div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="tw-mb-0 tw-mt-6 tw-text-[14px] tw-text-[#8A93A3] [text-wrap:pretty]">매체별 단가와 최소 발송 건수는 도입 문의 시 안내해 드립니다. 분양 광고는 대행 발송으로만 진행합니다.</p>
      </div>
    </section>
  );
}

/** 지오펜스 지도용 점: [x, y] (0~100). 반경 안 점은 '감지된 고객'으로 밝게 */
const GEO_DOTS: [number, number][] = [
  [44, 38], [57, 41], [39, 52], [61, 55], [50, 63], [47, 47], [55, 33], [36, 44], [64, 46], [42, 60], [58, 62], [52, 52],
  [14, 18], [82, 22], [88, 60], [20, 78], [74, 84], [10, 50], [30, 12], [68, 10], [90, 38], [26, 90], [86, 86], [8, 70],
];
const GEO_R = 22;

/** 3D로 기울인 지도 위 지오펜스: 도로망 + 반경 + 감지 고객 + 세워진 핀 */
function GeoFence() {
  const roads = [12, 26, 40, 60, 74, 88];
  return (
    <div className="tw-relative tw-mx-auto tw-aspect-square tw-w-full tw-max-w-[440px]" style={{ perspective: "1100px" }} aria-hidden="true">
      {/* 기울인 지도판 */}
      <div className="tw-absolute tw-inset-[14%]" style={{ transform: "rotateX(56deg) rotateZ(-24deg)", transformStyle: "preserve-3d" }}>
        <svg viewBox="0 0 100 100" className="tw-h-full tw-w-full tw-overflow-visible">
          <defs>
            <radialGradient id="bzFenceFill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9FBCFF" stopOpacity=".55" />
              <stop offset="70%" stopColor="#6F96FF" stopOpacity=".28" />
              <stop offset="100%" stopColor="#6F96FF" stopOpacity=".12" />
            </radialGradient>
            <radialGradient id="bzBoard" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#2F4FB8" />
              <stop offset="100%" stopColor="#1B2D78" />
            </radialGradient>
          </defs>
          {/* 지도판 + 두께 */}
          <rect x="1.2" y="2.4" width="100" height="100" rx="7" fill="#101C52" />
          <rect x="0" y="0" width="100" height="100" rx="7" fill="url(#bzBoard)" />
          {/* 블록 */}
          {roads.slice(0, -1).map((x, i) => roads.slice(0, -1).map((y, j) => ((i + j) % 3 === 0 ? (
            <rect key={`${i}-${j}`} x={x + 1.6} y={y + 1.6} width={roads[i + 1] - x - 3.2} height={roads[j + 1] - y - 3.2} rx="1.2" fill="#ffffff" fillOpacity=".05" />
          ) : null)))}
          {/* 강 */}
          <path d="M-2 80 C 20 70, 34 92, 58 84 S 92 70, 102 76" stroke="#7FA6FF" strokeOpacity=".35" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* 도로 */}
          {roads.map((v) => (
            <g key={v}>
              <line x1={v} y1="0" x2={v} y2="100" stroke="#fff" strokeOpacity={v === 40 || v === 74 ? 0.3 : 0.12} strokeWidth={v === 40 || v === 74 ? 0.9 : 0.4} />
              <line x1="0" y1={v} x2="100" y2={v} stroke="#fff" strokeOpacity={v === 60 || v === 26 ? 0.3 : 0.12} strokeWidth={v === 60 || v === 26 ? 0.9 : 0.4} />
            </g>
          ))}
          <line x1="0" y1="100" x2="100" y2="0" stroke="#fff" strokeOpacity=".18" strokeWidth=".7" />
          {/* 지오펜스 */}
          <circle cx="50" cy="50" r={GEO_R} fill="url(#bzFenceFill)" />
          <circle cx="50" cy="50" r={GEO_R} fill="none" stroke="#fff" strokeWidth=".7" strokeDasharray="2 1.4" />
          <circle cx="50" cy="50" r={GEO_R} fill="none" stroke="#BFD2FF" strokeWidth=".5">
            <animate attributeName="r" values={`${GEO_R};${GEO_R + 14}`} dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values=".9;0" dur="2.8s" repeatCount="indefinite" />
          </circle>
          {/* 반경선 */}
          <line x1="50" y1="50" x2={50 + GEO_R} y2="50" stroke="#fff" strokeWidth=".5" strokeOpacity=".8" />
          <circle cx={50 + GEO_R} cy="50" r=".9" fill="#fff" />
          {/* 고객 점 */}
          {GEO_DOTS.map(([x, y]) => {
            const inside = Math.hypot(x - 50, y - 50) < GEO_R;
            return inside ? (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="2.2" fill="#fff" fillOpacity=".22" />
                <circle cx={x} cy={y} r="1.1" fill="#fff" />
              </g>
            ) : (
              <circle key={`${x}-${y}`} cx={x} cy={y} r=".9" fill="#fff" fillOpacity=".35" />
            );
          })}
          {/* 중심 바닥 */}
          <circle cx="50" cy="50" r="3" fill="#fff" fillOpacity=".35" />
          <circle cx="50" cy="50" r="1.4" fill="#fff" />
        </svg>
      </div>

      {/* 세워진 핀 */}
      <div className="tw-absolute tw-left-1/2 tw-top-1/2 -tw-translate-x-1/2 -tw-translate-y-full">
        <div className="tw-flex tw-animate-float tw-flex-col tw-items-center">
          <span className="tw-relative tw-flex tw-h-14 tw-w-14 tw-items-center tw-justify-center tw-rounded-full" style={{ background: "radial-gradient(circle at 34% 28%, #ffffff 0%, #E4ECFF 40%, #A9C0FF 100%)", boxShadow: "inset -6px -8px 14px rgba(60,90,200,.3), 0 14px 24px -10px rgba(5,15,60,.7)" }}>
            <svg className="tw-h-6 tw-w-6 tw-text-[#3F6BEF]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a6.5 6.5 0 00-6.5 6.5c0 4.6 6.5 12.5 6.5 12.5S18.5 13.6 18.5 9A6.5 6.5 0 0012 2.5zm0 9a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" /></svg>
          </span>
          <span className="tw-h-7 tw-w-[2px] tw-bg-gradient-to-b tw-from-white tw-to-white/0" />
        </div>
      </div>

      {/* 떠 있는 정보 칩 */}
      <div className="tw-absolute tw-left-0 tw-top-[8%] tw-rounded-xl tw-bg-white tw-px-3.5 tw-py-2.5 sm:tw-left-[2%]">
        <div className="tw-text-[11px] tw-text-[#6B7380]">장소 · 반경</div>
        <div className="tw-text-[14px] tw-font-bold tw-text-[#2A3547]">영등포역 500m</div>
      </div>
      <div className="tw-absolute tw-right-0 tw-top-[30%] tw-rounded-xl tw-bg-white tw-px-3.5 tw-py-2.5 sm:tw-right-[2%]">
        <div className="tw-text-[11px] tw-text-[#6B7380]">머문 시간</div>
        <div className="tw-text-[14px] tw-font-bold tw-text-[#2A3547]">10분 이상</div>
      </div>
      <div className="tw-absolute tw-bottom-[6%] tw-left-[6%] tw-flex tw-items-center tw-gap-2.5 tw-rounded-full tw-bg-white tw-py-2 tw-pl-2 tw-pr-4 tw-shadow-[0_16px_30px_-14px_rgba(5,15,60,.7)]">
        <span className="tw-flex tw-h-7 tw-w-7 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#5D87FF] tw-text-white"><Check className="tw-h-3.5 tw-w-3.5" /></span>
        <span className="tw-text-[13px] tw-font-bold tw-text-[#2A3547]">반경 안 고객에게 실시간 발송</span>
      </div>
    </div>
  );
}

/** 04 SKT — 왼쪽 조건 목록 + 오른쪽 지오펜스 카드 */
function Skt() {
  const rows = [...SKT_TARGETS, { no: "+", t: "성별 · 연령", d: "어떤 조건에도 성별 · 연령을 더해 더 좁혀서 보낼 수 있습니다.", ex: "여성 · 25~44세" }];
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-white">
      <div className={`${WRAP} tw-grid tw-gap-12 tw-py-20 md:tw-py-28 lg:tw-grid-cols-[1fr_minmax(0,500px)] lg:tw-gap-14`}>
        <div className="tw-min-w-0">
          <SectionHead
            no="04"
            label="SKT 타겟팅"
            title={<>휴대폰 이용 데이터로<Br /> 콕 집어서 보냅니다</>}
            desc="고객이 지금 어디에 있고 무엇을 했는지까지 알고, 6가지 조건을 자유롭게 섞어 정확히 보낼 수 있습니다."
          />
          <div className="tw-grid sm:tw-grid-cols-2 sm:tw-gap-x-10">
            {rows.map((t, i) => (
              <Reveal key={t.no} delay={(i % 2) * 80}>
                <div className="tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-py-5">
                  <div className="tw-flex tw-items-baseline tw-gap-3">
                    <span className="tw-text-[15px] tw-font-bold tw-italic tw-text-[#5D87FF]">{t.no}</span>
                    <h3 className="tw-m-0 tw-text-[18px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547]">{t.t}</h3>
                  </div>
                  <div className="tw-mt-3 tw-inline-flex tw-rounded-full tw-bg-[#F1F4FC] tw-px-3.5 tw-py-1.5 tw-text-[13px] tw-font-semibold tw-text-[#4B5363]">{t.ex}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="tw-min-w-0 lg:tw-sticky lg:tw-top-24 lg:tw-self-start">
          <div className="tw-relative tw-overflow-hidden tw-rounded-[32px] tw-p-6 tw-text-white sm:tw-p-9" style={{ background: "linear-gradient(160deg, #6F96FF 0%, #4C74EC 45%, #2A46B8 100%)" }}>
            <span aria-hidden="true" className="tw-pointer-events-none tw-absolute -tw-right-24 -tw-top-24 tw-h-72 tw-w-72 tw-rounded-full tw-bg-white/10" />
            <div className="tw-relative tw-flex tw-items-center tw-justify-between">
              <span className="tw-text-[13px] tw-font-semibold tw-italic tw-tracking-[0.06em] tw-text-white/85">01 · 가장 많이 쓰는 조건</span>
            </div>
            <div className="tw-relative tw-mt-2"><GeoFence /></div>
            <div className="tw-relative tw-mt-4">
              <h3 className="tw-m-0 tw-text-[24px] tw-font-bold tw-tracking-[-0.03em] tw-text-white sm:tw-text-[26px]">지금 머무는 위치</h3>
              <p className={`tw-mt-2 ${BODY} tw-text-white/90`}>정한 반경 안에 머문 고객에게, 바로 그때 보냅니다.</p>
              <div className="tw-mt-5 tw-grid tw-grid-cols-3 tw-border-t tw-border-solid tw-border-white/25 tw-pt-4 tw-text-center">
                {[["장소", "영등포역"], ["반경 · 시간", "500m · 10분+"], ["대상", "20~40대"]].map(([k, v], i) => (
                  <div key={k} className={i > 0 ? "tw-border-l tw-border-solid tw-border-white/25" : ""}>
                    <div className="tw-text-[11px] tw-text-white/70">{k}</div>
                    <div className="tw-mt-0.5 tw-text-[13px] tw-font-bold tw-text-white sm:tw-text-[14px]">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** 05 앱푸시 — 연보라 띠 */
function AppPush() {
  const maxMau = Math.max(...PUSH_MAU.map(([, v]) => v));
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-[#EEF2FF] tw-py-20 md:tw-py-28">
      <Circle color="#E2E9FF" className="-tw-left-32 tw-bottom-0 tw-h-[380px] tw-w-[380px]" />
      <div className={WRAP}>
        <SectionHead
          no="05"
          label="앱푸시"
          title={<>카드 · 페이 앱 이용자 2,900만 명 중,<Br /> 반응할 고객에게 반응할 순간에</>}
          desc="카드 · 결제 · 리워드 앱의 알림으로 광고를 보냅니다. 고객이 휴대폰을 보는 순간, 화면 맨 위에 바로 뜹니다."
        />
        <div className="tw-grid tw-gap-4 lg:tw-grid-cols-[0.85fr_1.15fr] lg:tw-gap-5">
          <Reveal className="tw-h-full">
            <div className="tw-h-full tw-rounded-[24px] tw-bg-white tw-p-7 md:tw-p-9">
              <div className="tw-text-[13px] tw-font-semibold tw-text-[#6B7380]">매체 앱 월 이용자</div>
              <div className="tw-mt-1 tw-text-[36px] tw-font-bold tw-tracking-tight tw-text-[#2A3547]">2,900<span className="tw-text-[20px]">만+</span></div>
              <div className="tw-mt-6 tw-space-y-3.5">
                {PUSH_MAU.map(([n, v]) => (
                  <div key={n} className="tw-grid tw-grid-cols-[96px_1fr_36px] tw-items-center tw-gap-3 tw-text-[14px] sm:tw-grid-cols-[110px_1fr_40px]">
                    <span className="tw-truncate tw-text-[#4B5363]">{n}</span>
                    <div className="tw-h-2 tw-overflow-hidden tw-rounded-full tw-bg-[#EEF2FF]">
                      <div className="tw-h-full tw-rounded-full tw-bg-[#5D87FF]" style={{ width: `${(v / maxMau) * 100}%` }} />
                    </div>
                    <span className="tw-text-right tw-font-semibold tw-tabular-nums tw-text-[#2A3547]">{v}</span>
                  </div>
                ))}
              </div>
              <p className="tw-mb-0 tw-mt-6 tw-text-[12px] tw-leading-relaxed tw-text-[#8A93A3] [text-wrap:pretty]">단위: 만 명 · 각 사 공표치 / 매체 제공 수치. 여러 앱에 한 번에 보내도 계약은 한 번, 리포트도 한 장이면 끝납니다.</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="tw-h-full">
            <div className="tw-h-full tw-rounded-[24px] tw-bg-white tw-p-7 md:tw-p-9">
              <h3 className="tw-m-0 tw-text-[20px] tw-font-bold tw-leading-[1.45] tw-tracking-[-0.03em] tw-text-[#2A3547] [text-wrap:balance]">같은 고객도 보내는 순간에 따라 반응이 2~3배 달라집니다</h3>
              <div className="tw-mt-3 tw-flex tw-gap-5 tw-text-[12px] tw-text-[#6B7380]">
                <span className="tw-flex tw-items-center tw-gap-2"><span className="tw-h-2 tw-w-4 tw-rounded-full tw-bg-[#5D87FF]" />그 순간 발송</span>
                <span className="tw-flex tw-items-center tw-gap-2"><span className="tw-h-2 tw-w-4 tw-rounded-full tw-bg-[#D3DDF7]" />비교 시점</span>
              </div>
              <div className="tw-mt-6">
                {PUSH_MOMENTS.map((m) => (
                  <div key={m.label} className="tw-grid tw-grid-cols-1 tw-gap-2 tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-py-4 sm:tw-grid-cols-[170px_1fr] sm:tw-items-center sm:tw-gap-5">
                    <div>
                      <div className="tw-text-[15px] tw-font-bold tw-text-[#2A3547]">{m.label}</div>
                      <div className="tw-text-[12px] tw-text-[#8A93A3]">{m.desc}</div>
                    </div>
                    <div className="tw-space-y-1.5">
                      <div className="tw-flex tw-items-center tw-gap-2">
                        <div className="tw-h-2.5 tw-rounded-full tw-bg-[#5D87FF]" style={{ width: `${(m.value / 12) * 85}%` }} />
                        <span className="tw-text-[14px] tw-font-bold tw-tabular-nums tw-text-[#5D87FF]">{m.value}%</span>
                      </div>
                      <div className="tw-flex tw-items-center tw-gap-2">
                        <div className="tw-h-2.5 tw-rounded-full tw-bg-[#D3DDF7]" style={{ width: `${(m.base / 12) * 85}%` }} />
                        <span className="tw-text-[12px] tw-tabular-nums tw-text-[#8A93A3]">{m.base}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="tw-mb-0 tw-mt-2 tw-text-[12px] tw-text-[#8A93A3] [text-wrap:pretty]">반응률(클릭률) 기준 실제 발송 사례이며, 목표 · 고객 조건 · 메시지 내용에 따라 달라질 수 있습니다.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 06 실시간 리포트 — 사선 분할 배경 (나뚜루 레퍼런스) */
function Report() {
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-white tw-py-20 md:tw-py-28">
      <div aria-hidden="true" className="tw-absolute tw-inset-0 tw-bg-[#F6F8FF]" style={{ clipPath: "polygon(62% 0, 100% 0, 100% 100%, 28% 100%)" }} />
      <div className={`${WRAP} tw-grid tw-items-center tw-gap-10 lg:tw-grid-cols-2 lg:tw-gap-16`}>
        <div>
          <SectionHead
            no="06"
            label="실시간 리포트"
            title={<>보내고 기다리지 마세요.<Br /> 실시간으로 확인하세요</>}
            desc="오늘 보낸 광고의 결과부터 연령 · 성별, 지역별 통계까지 한눈에 확인할 수 있습니다."
            className="!tw-mb-8"
          />
          {[
            ["알림톡으로 리포트가 바로 도착", "발송일마다 보기 링크와 6자리 인증번호를 보내 드려요"],
            ["10일 동안 언제든 확인", "PC · 모바일 어디서나 볼 수 있어요"],
            ["보내는 즉시 결과 확인", "발송 직후부터 결과가 실시간으로 쌓여요"],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="tw-grid tw-grid-cols-[40px_1fr] tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-py-4">
                <span className="tw-text-[15px] tw-font-bold tw-italic tw-text-[#5D87FF]">0{i + 1}</span>
                <div>
                  <div className="tw-text-[16px] tw-font-bold tw-text-[#2A3547]">{t}</div>
                  <div className="tw-mt-0.5 tw-text-[14px] tw-text-[#6B7380]">{d}</div>
                </div>
              </div>
            </Reveal>
          ))}
          <p className="tw-mb-0 tw-mt-4 tw-text-[13px] tw-text-[#8A93A3] [text-wrap:pretty]">SKT 발송 전용 · 지역 · 연령 · 성별 통계는 발송 후 96시간 동안 모입니다.</p>
        </div>

        {/* 리포트 예시 화면 */}
        <Reveal delay={120}>
          <div className="tw-relative tw-rounded-[24px] tw-border tw-border-solid tw-border-[#E3E8F2] tw-bg-white tw-p-5 tw-shadow-[0_30px_60px_-40px_rgba(30,50,120,.35)] sm:tw-p-6">
            <div className="tw-flex tw-items-center tw-justify-between tw-border-b tw-border-solid tw-border-[#EEF1F7] tw-pb-4">
              <span className="tw-text-[14px] tw-font-bold tw-text-[#2A3547]">비즈팅 실시간 리포트 <span className="tw-font-normal tw-text-[#8A93A3]">(예시)</span></span>
              <span className="tw-flex tw-items-center tw-gap-1.5 tw-text-[12px] tw-font-semibold tw-text-[#5D87FF]"><span className="tw-h-1.5 tw-w-1.5 tw-animate-blink tw-rounded-full tw-bg-[#5D87FF]" />실시간</span>
            </div>
            <div className="tw-grid tw-grid-cols-3 tw-gap-3 tw-py-5">
              {[["읽음률", "61.2%"], ["반응률", "4.74%"], ["일반 대비", "4배+"]].map(([l, v], i) => (
                <div key={l}>
                  <div className="tw-text-[12px] tw-text-[#8A93A3]">{l}</div>
                  <div className={`tw-mt-1 tw-text-[22px] tw-font-bold tw-tracking-tight sm:tw-text-[26px] ${i === 1 ? "tw-text-[#5D87FF]" : "tw-text-[#2A3547]"}`}>{v}</div>
                </div>
              ))}
            </div>
            <div className="tw-grid tw-gap-3 sm:tw-grid-cols-2">
              <div className="tw-rounded-2xl tw-bg-[#F6F8FF] tw-p-5">
                <div className="tw-text-[13px] tw-font-semibold tw-text-[#6B7380]">{REPORT_ITEMS[1].t}</div>
                <div className="tw-mt-4 tw-flex tw-items-end tw-gap-2">
                  {[35, 62, 88, 70, 44, 26].map((h, i) => (
                    <div key={i} className="tw-flex tw-flex-1 tw-flex-col tw-items-center tw-gap-1.5">
                      <div className={`tw-w-full tw-rounded-t ${i === 2 ? "tw-bg-[#5D87FF]" : "tw-bg-[#D3DDF7]"}`} style={{ height: `${Math.round(h * 0.7)}px` }} />
                      <span className="tw-text-[10px] tw-text-[#8A93A3]">{20 + i * 10}대</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="tw-rounded-2xl tw-bg-[#F6F8FF] tw-p-5">
                <div className="tw-text-[13px] tw-font-semibold tw-text-[#6B7380]">{REPORT_ITEMS[2].t}</div>
                <div className="tw-mt-4 tw-space-y-2.5">
                  {([["서울", 92], ["경기", 74], ["인천", 58], ["부산", 41]] as [string, number][]).map(([n, v], i) => (
                    <div key={n} className="tw-flex tw-items-center tw-gap-2 tw-text-[12px]">
                      <span className="tw-w-4 tw-font-bold tw-italic tw-text-[#5D87FF]">{i + 1}</span>
                      <span className="tw-w-8 tw-text-[#4B5363]">{n}</span>
                      <div className="tw-h-2 tw-flex-1 tw-overflow-hidden tw-rounded-full tw-bg-white">
                        <div className={`tw-h-full tw-rounded-full ${i === 0 ? "tw-bg-[#5D87FF]" : "tw-bg-[#B4C6F7]"}`} style={{ width: `${v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** 07 실제 사례 */
function Cases() {
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-[#EEF2FF] tw-py-20 md:tw-py-28">
      <Circle color="#E2E9FF" className="-tw-right-40 tw-top-10 tw-h-[460px] tw-w-[460px]" />
      <div className={WRAP}>
        <SectionHead
          no="07"
          label="실제 사례"
          title={<>업종을 가리지 않고<Br /> 결과로 증명했습니다</>}
          desc="일반 메시지 반응률은 약 1%. 비즈팅으로 고객을 찾아 보낸 실제 발송 결과입니다."
        />
        <div className="tw-grid tw-gap-4 md:tw-grid-cols-2 lg:tw-grid-cols-3 lg:tw-gap-5">
          {CASES.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80} className="tw-h-full">
              <article className="tw-flex tw-h-full tw-flex-col tw-rounded-[24px] tw-bg-white tw-p-7">
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-text-[13px]">
                  <span className="tw-font-bold tw-text-[#5D87FF]">{c.tag}</span>
                  <span className="tw-text-[#97A0B3]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="tw-mb-0 tw-mt-3 tw-text-[19px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547]">{c.title}</h3>
                <div className="tw-mt-2 tw-text-[14px] tw-leading-[1.6] tw-text-[#6B7380] [text-wrap:pretty]">{c.target}</div>
                <div className="tw-mt-1 tw-text-[12px] tw-text-[#97A0B3]">{c.channel}</div>
                <div className="tw-mt-auto tw-grid tw-grid-cols-2 tw-border-t tw-border-solid tw-border-[#E3E8F2] tw-pt-5">
                  <div>
                    <div className="tw-text-[12px] tw-text-[#8A93A3]">반응률</div>
                    <div className="tw-text-[30px] tw-font-bold tw-leading-tight tw-tracking-tight tw-text-[#5D87FF]">{c.react}<span className="tw-text-[16px]">%</span></div>
                  </div>
                  <div className="tw-border-l tw-border-solid tw-border-[#E3E8F2] tw-pl-5">
                    <div className="tw-text-[12px] tw-text-[#8A93A3]">읽음률</div>
                    <div className="tw-text-[30px] tw-font-bold tw-leading-tight tw-tracking-tight tw-text-[#2A3547]">{c.read}<span className="tw-text-[16px]">%</span></div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="tw-mt-8 tw-flex tw-flex-col tw-items-start tw-justify-between tw-gap-5 tw-border-t tw-border-solid tw-border-[#CFD9F5] tw-pt-8 md:tw-flex-row md:tw-items-center">
            <div>
              <div className="tw-text-[18px] tw-font-bold tw-text-[#2A3547] [text-wrap:balance]">분양 · 의료 · 프랜차이즈 · 시승 모집 등 더 많은 사례가 있어요</div>
              <div className={`tw-mt-1 ${BODY} !tw-text-[14px] tw-text-[#6B7380]`}>우리 업종과 비슷한 사례와 성과를 자세히 소개해 드립니다. 결과는 타겟 조건 · 메시지 내용에 따라 달라질 수 있습니다.</div>
            </div>
            <div className="tw-w-full tw-shrink-0 md:tw-w-auto"><InquiryButton label="업종별 사례 요청" tone="blue" full /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** 추가 서비스 예시 화면 (작은 그림) */
function AddonMock({ kind }: { kind: string }) {
  const box = "tw-relative tw-h-[132px] tw-overflow-hidden tw-rounded-2xl tw-bg-[#EEF2FF] tw-p-4";
  if (kind === "npass") {
    return (
      <div className={box} aria-hidden="true">
        <div className="tw-mx-auto tw-w-[78%] tw-rounded-xl tw-bg-white tw-p-3 tw-shadow-[0_12px_24px_-16px_rgba(30,50,120,.5)]">
          <div className="tw-text-[11px] tw-font-bold tw-text-[#2A3547]">이벤트 참여하기</div>
          <div className="tw-mt-2 tw-flex tw-h-8 tw-items-center tw-justify-center tw-gap-1.5 tw-rounded-lg tw-bg-[#03C75A] tw-text-[11px] tw-font-bold tw-text-white"><span className="tw-text-[12px] tw-font-black">N</span>간편 로그인</div>
          <div className="tw-mt-2 tw-flex tw-items-center tw-justify-between tw-text-[10px] tw-text-[#8A93A3]"><span>유입 경로</span><span className="tw-font-bold tw-text-[#5D87FF]">비즈팅 광고</span></div>
        </div>
      </div>
    );
  }
  if (kind === "page") {
    return (
      <div className={box} aria-hidden="true">
        <div className="tw-absolute tw-left-4 tw-top-5 tw-w-[42%] tw-rounded-xl tw-bg-white tw-p-2.5 tw-text-[9px] tw-leading-snug tw-text-[#6B7380] tw-shadow-[0_12px_24px_-16px_rgba(30,50,120,.5)]">
          (광고) 주말 특가 안내
          <div className="tw-mt-1.5 tw-rounded tw-bg-[#EEF2FF] tw-py-1 tw-text-center tw-font-bold tw-text-[#5D87FF]">자세히 보기</div>
        </div>
        <span className="tw-absolute tw-left-[50%] tw-top-[46%] -tw-translate-x-1/2 tw-text-[#5D87FF]"><Arrow /></span>
        <div className="tw-absolute tw-right-4 tw-top-3 tw-w-[40%] tw-overflow-hidden tw-rounded-xl tw-bg-white tw-shadow-[0_12px_24px_-16px_rgba(30,50,120,.5)]">
          <div className="tw-bg-[#5D87FF] tw-px-2.5 tw-py-3 tw-text-[10px] tw-font-bold tw-text-white">주말 이벤트</div>
          <div className="tw-p-2.5">
            <div className="tw-text-[9px] tw-text-[#8A93A3]">내 쿠폰번호</div>
            <div className="tw-mt-0.5 tw-rounded tw-border tw-border-dashed tw-border-[#5D87FF] tw-py-1 tw-text-center tw-text-[10px] tw-font-bold tw-tracking-wider tw-text-[#2A3547]">A7K2-91QX</div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={box} aria-hidden="true">
      <div className="tw-flex tw-items-center tw-justify-between tw-text-[11px]">
        <span className="tw-font-bold tw-text-[#2A3547]">월 예산</span>
        <span className="tw-font-bold tw-text-[#5D87FF]">정기 발송 ON</span>
      </div>
      <div className="tw-mt-3 tw-grid tw-grid-cols-7 tw-gap-1.5">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`tw-flex tw-h-6 tw-items-center tw-justify-center tw-rounded-md tw-text-[9px] tw-font-semibold ${i % 7 === 1 || i % 7 === 4 ? "tw-bg-[#5D87FF] tw-text-white" : "tw-bg-white tw-text-[#97A0B3]"}`}>{i + 1}</span>
        ))}
      </div>
      <div className="tw-mt-2.5 tw-h-1.5 tw-overflow-hidden tw-rounded-full tw-bg-white"><div className="tw-h-full tw-w-[46%] tw-rounded-full tw-bg-[#5D87FF]" /></div>
    </div>
  );
}

/** 08 이용 방법 + 추가 서비스 */
function HowToUse() {
  return (
    <section className="tw-bg-white tw-py-20 md:tw-py-28">
      <div className={WRAP}>
        <SectionHead no="08" label="이용 방법" title="우리에게 맞는 이용 방법을 선택하세요" />
        <div className="tw-grid md:tw-grid-cols-3 md:tw-gap-8">
          {HOW.map((h, i) => (
            <Reveal key={h.t} delay={i * 100} className="tw-h-full">
              <div className="tw-flex tw-h-full tw-flex-col tw-border-t-2 tw-border-solid tw-border-[#2A3547] tw-py-7 md:tw-pb-0">
                <div className="tw-flex tw-items-center tw-justify-between">
                  <span className="tw-text-[40px] tw-font-bold tw-italic tw-leading-none tw-text-[#5D87FF]">0{i + 1}</span>
                  {h.badge && <span className="tw-rounded-full tw-border tw-border-solid tw-border-[#2A3547] tw-px-3 tw-py-0.5 tw-text-[12px] tw-font-semibold tw-text-[#2A3547]">{h.badge}</span>}
                </div>
                <h3 className="tw-mb-0 tw-mt-6 tw-text-[22px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547]">{h.t}</h3>
                <p className={`tw-mt-3 ${BODY} tw-text-[#6B7380]`}>{h.d}</p>
                <div className="tw-mt-auto tw-pt-5 tw-text-[13px] tw-text-[#4B5363]"><span className="tw-mr-2 tw-font-bold tw-text-[#5D87FF]">추천</span>{h.rec}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="tw-mt-16 tw-rounded-[28px] tw-bg-[#F6F8FF] tw-p-7 sm:tw-p-10 md:tw-mt-24">
          <div className="tw-flex tw-items-center tw-gap-3 tw-text-[13px] tw-font-semibold tw-tracking-[0.06em] tw-text-[#5D87FF]">
            <span className="tw-font-bold tw-italic">+</span><span className="tw-h-px tw-w-8 tw-bg-[#5D87FF]" /><span>추가 서비스</span>
          </div>
          <h3 className="tw-mb-0 tw-mt-3 tw-text-[22px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547] md:tw-text-[26px]">반응을 더 키우는 추가 서비스</h3>
          <p className={`tw-mt-3 tw-max-w-[34em] ${BODY} tw-text-[#6B7380]`}>발송만으로 끝나지 않게, 고객이 들어오고 남고 다시 만나는 과정까지 함께 챙깁니다.</p>
          <div className="tw-mt-8 tw-grid tw-gap-4 md:tw-grid-cols-3 md:tw-gap-5">
            {ADDONS.map((a, i) => (
              <Reveal key={a.t} delay={i * 80} className="tw-h-full">
                <article className="tw-flex tw-h-full tw-flex-col tw-rounded-[22px] tw-bg-white tw-p-6 sm:tw-p-7">
                  <AddonMock kind={a.key} />
                  <div className="tw-mt-6 tw-flex tw-items-baseline tw-justify-between tw-gap-3">
                    <h4 className="tw-m-0 tw-text-[19px] tw-font-bold tw-tracking-[-0.03em] tw-text-[#2A3547]">{a.t}</h4>
                    <span className="tw-text-[12px] tw-font-semibold tw-text-[#5D87FF]">{a.sub}</span>
                  </div>
                  <p className={`tw-mt-2 ${BODY} !tw-text-[14px] tw-text-[#6B7380]`}>{a.d}</p>
                  <ul className="tw-m-0 tw-mt-4 tw-list-none tw-space-y-2 tw-border-t tw-border-solid tw-border-[#EEF1F7] tw-p-0 tw-pt-4">
                    {a.points.map((pt) => (
                      <li key={pt} className="tw-flex tw-items-start tw-gap-2 tw-text-[14px] tw-leading-[1.6] tw-text-[#2A3547] [text-wrap:pretty]">
                        <span className="tw-mt-[4px] tw-shrink-0 tw-text-[#5D87FF]"><Check className="tw-h-3.5 tw-w-3.5" /></span>{pt}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="tw-relative tw-overflow-hidden tw-bg-[#5D87FF] tw-py-20 tw-text-white md:tw-py-28">
      <Circle color="#6A91FF" className="-tw-left-24 -tw-top-32 tw-h-[420px] tw-w-[420px]" />
      <Circle color="#7499FF" className="-tw-bottom-40 tw-right-[8%] tw-h-[380px] tw-w-[380px]" />
      <Sphere tone="white" className="tw-right-[14%] tw-top-14 tw-hidden tw-h-20 tw-w-20 tw-animate-float-slow md:tw-block" />
      <Sphere tone="holo" className="tw-bottom-16 tw-left-[12%] tw-hidden tw-h-9 tw-w-9 tw-animate-float md:tw-block" />
      <div className={`${WRAP} tw-text-center`}>
        <Reveal>
          <div className="tw-flex tw-items-center tw-justify-center tw-gap-3 tw-text-[13px] tw-font-semibold tw-tracking-[0.06em] tw-text-white/85">
            <span className="tw-font-bold tw-italic">09</span><span className="tw-h-px tw-w-8 tw-bg-white/60" /><span>도입 문의</span>
          </div>
          <h2 className={`tw-mx-auto tw-mt-4 tw-max-w-[16em] ${TITLE} tw-text-white`}>우리 브랜드의 다음 고객, 비즈팅이 찾아 드립니다</h2>
          <p className={`tw-mx-auto tw-mt-4 tw-max-w-[30em] ${BODY} tw-text-white/90`}>가입하고 바로 보내거나, 문의를 남기면 매체와 고객 조건을 함께 정해 드려요.</p>
          <div className="tw-mx-auto tw-mt-9 tw-max-w-[320px] sm:tw-max-w-none">
            <CtaPair center />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== 페이지 ============================== */

export default function Bizting2027IndexPage() {
  return (
    <div className="tw-overflow-x-hidden tw-bg-white tw-font-sans tw-text-[#2A3547] tw-antialiased [word-break:keep-all] selection:tw-bg-[#DFE7FF] selection:tw-text-[#2A3547]">
      <style>{FONT}</style>
      <Hero />
      <StatBoard />
      <Why />
      <Targeting />
      <Media />
      <Skt />
      <AppPush />
      <Report />
      <Cases />
      <HowToUse />
      <FinalCta />
    </div>
  );
}

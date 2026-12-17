/**
 * AI 버전 '다음 집행 제안' 예시 데이터.
 * 실제 서비스에서는 서버가 발송 다음 날 04:30에 AI(에이전트)를 호출해 이 형태로 받아 저장한다.
 * 이 파일의 값은 데모용이다. 고객사는 가상이고, 누적 비교값은 비즈팅 맵틱스 실시간 캠페인 전체 비율,
 * 날씨는 2026-12-03 Open-Meteo 예보(경기 수원 부근 좌표), 공휴일은 holidays(KR) 기준이다.
 */
import type { Benchmark } from './reportData';

export const AI_DEMO_PATH = '/ai-next';

export const AI_DEMO_CAMPAIGN = {
  name: '데모 베이커리 수원점 연말 케이크',
  type: '맵틱스 실시간',
  sentLabel: '12월 2일(수) 발송',
  area: '경기 수원시 반경 500m',
};

/** 비즈팅 맵틱스 실시간 캠페인 68건 누적 비율 (2025-08 ~ 2026-12). */
export const REALTIME_BENCHMARK: Benchmark = {
  label: '맵틱스 실시간 평균',
  readRate: 65.2,
  reactionRate: 4.1,
  bestWindow: { label: '주말(토·일)', startHour: 0, endHour: 24, reactionRate: 4.4 },
};

export type WeekdayRow = { day: string; campaigns: number; rate: number };
/** 실시간 캠페인 요일별 반응률. 10건 이상인 요일만. */
export const REALTIME_WEEKDAYS: WeekdayRow[] = [
  { day: '목', campaigns: 13, rate: 3.7 },
  { day: '금', campaigns: 13, rate: 4.0 },
  { day: '토', campaigns: 20, rate: 4.6 },
  { day: '일', campaigns: 18, rate: 4.2 },
];

export type ForecastDay = {
  date: string; day: string; weather: string; max: number; min: number; rain: number;
  pick?: 'best' | 'good'; note?: string;
};
/** 세팅에 영업일 5일이 걸리므로 12월 10일(목)부터만 추천한다. */
export const SETUP_BUSINESS_DAYS = 5;
export const EARLIEST_LABEL = '12월 10일(목)';
export const FORECAST: ForecastDay[] = [
  { date: '12.10', day: '목', weather: '비', max: 7, min: 3, rain: 80 },
  { date: '12.11', day: '금', weather: '흐림', max: 8, min: 5, rain: 13 },
  { date: '12.12', day: '토', weather: '흐림', max: 9, min: 2, rain: 24, pick: 'best', note: '주말 + 비 그침' },
  { date: '12.13', day: '일', weather: '흐림', max: 5, min: -7, rain: 14, pick: 'best', note: '주말 + 비 그침' },
  { date: '12.14', day: '월', weather: '맑음', max: -2, min: -8, rain: 10, note: '한파' },
  { date: '12.15', day: '화', weather: '흐림', max: 2, min: -7, rain: 21 },
  { date: '12.16', day: '수', weather: '흐림', max: 7, min: -4, rain: 22 },
  { date: '12.17', day: '목', weather: '흐림', max: 8, min: 0, rain: 18 },
  { date: '12.18', day: '금', weather: '흐림', max: 5, min: 1, rain: 6, pick: 'good', note: '연말 주말 직전' },
];

export type CalendarMark = { date: string; label: string; kind: 'holiday' | 'season' | 'event' };
export const CALENDAR: CalendarMark[] = [
  { date: '12.01 ~ 12.31', label: '연말 모임·선물 시즌', kind: 'season' },
  { date: '12.24 (목)', label: '크리스마스 이브', kind: 'season' },
  { date: '12.25 (금)', label: '성탄절 (공휴일)', kind: 'holiday' },
];
export const EVENT_NOTE = '수원 시내에서 12월 중 확인된 대형 행사는 없었어요. 화성행궁 야간개장은 11월 1일에 끝났어요.';

export type TargetIdea = { condition: string; pick: string; why: string };
/** 비즈팅 타겟팅 조건(모수선택) 중 이 업종에 맞는 조합. 사용 앱/웹은 화면에서 이름으로 직접 검색해야 한다. */
export const TARGET_IDEAS: TargetIdea[] = [
  { condition: '사용 앱/웹', pick: '경쟁 베이커리 앱 (예: 파리바게뜨, 뚜레쥬르)', why: '앱/웹 검색창에 브랜드명을 직접 입력해 찾아요. 이미 베이커리 앱을 쓰는 사람에게 우리 매장 혜택을 알려요.' },
  { condition: '고객 성향', pick: '베이커리러버 · 디저트러버', why: '제과점·디저트 카페를 자주 찾는 관심사 그룹이에요.' },
  { condition: '통화 이력', pick: '음식 > 카페 · 간식', why: '카페나 간식 업종에 전화해 본 사람이에요. 케이크 예약 문의가 많은 시즌에 맞아요.' },
  { condition: '예측 모델', pick: '부모 추정', why: '크리스마스 케이크는 가족 단위 수요가 커서 함께 시험해 볼 만해요.' },
  { condition: '등록된 전화번호 분석', pick: '주변 경쟁 매장 전화번호', why: '마이페이지에 경쟁점 번호를 등록하면 그 매장에 전화한 고객에게 보낼 수 있어요.' },
];
export const TARGET_NOTE = '타겟팅 조건은 대분류당 하나씩 고를 수 있고, 너무 많이 겹치면 대상자가 줄어요. 캠페인마다 1~2개만 더하는 걸 권해요.';

export type AiCampaign = {
  name: string; tone: 'main' | 'test'; ages: string; targeting: string; period: string; message: string;
};
export const AI_CAMPAIGNS: AiCampaign[] = [
  {
    name: '캠페인 A', tone: 'main', ages: '40대', targeting: '고객 성향 · 베이커리러버', period: '12월 12일(토) ~ 13일(일)',
    message: '크리스마스 케이크 사전 예약 할인을 첫 화면에',
  },
  {
    name: '캠페인 B', tone: 'test', ages: '20대·30대', targeting: '사용 앱/웹 · 경쟁 베이커리 앱', period: '12월 12일(토) ~ 13일(일)',
    message: '1인 조각 케이크·음료 세트처럼 다른 혜택으로 시험',
  },
];

export const AI_SOURCES = [
  '비즈팅 맵틱스 실시간 캠페인 68건 누적 비율(다른 고객사 이름·건수는 쓰지 않음)',
  '날씨: Open-Meteo 16일 예보, 2026-12-03 조회',
  '공휴일: 대한민국 공휴일 달력',
  '주변 행사: 수원시 문화행사 페이지(suwon.go.kr) 검색',
  '타겟팅 조건: 비즈팅 메시지 등록 > 타겟팅 조건 선택 화면',
];

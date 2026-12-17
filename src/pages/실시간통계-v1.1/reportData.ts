import {
  createPreviewReport as basePreviewReport, DAYS, dailyReleaseAt, dateAt, formatCount, formatDay,
  getResidence, koreaDay, ratio, shortDay,
} from '../실시간통계/reportData';
import type { Report as BaseReport } from '../실시간통계/reportData';

export {
  BIZTING_URL, COLLECTING_LABEL, CONTACT, DAYS, DEMO_CODE, dailyReleaseAt, dateAt,
  formatCount, formatRate, getDays, getDemographics, getResidence, getTopDemographicReaction, ratio, validatePreviewCode,
} from '../실시간통계/reportData';

export const REPORT_PATH = '/real-time-statistics-v1.1';
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;
/** 링크와 인증번호는 발송일 + 10일까지 열 수 있다. */
export const LINK_VALID_DAYS = 10;
export const MAX_CODE_ATTEMPTS = 5;
export const LOCK_MINUTES = 10;
/** 지역, 연령·성별 데이터는 발송 후 96시간 동안만 수집한다. */
export const AUDIENCE_HOURS = 96;
const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
const koreaClock = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export type { ReportDays } from '../실시간통계/reportData';

export type Report = BaseReport & {
  id: string;
  sendTime: string;
  targeted: number | null;
  uniqueRecipients: number | null;
};

/** 발송일부터의 예시 일간값. 마지막 날짜의 값은 현재 읽음수, 반응수와 같다. */
function withDaily(report: Report, shares: number[]): Report {
  const part = (total: number | null, share: number) => total === null ? null : Math.round(total * share);
  return {
    ...report,
    daily: shares.map((share, index) => ({
      date: dateAt(report.sentOn, index),
      readCount: part(report.readCount, share),
      reactionCount: part(report.reactionCount, share),
    })),
  };
}

const LIVE_SHARES = [0.45, 0.79, 1];
const FINAL_SHARES = [0.45, 0.79, 0.9, 0.94, 0.97, 0.99, 1];

export function createPreviewReport(now = new Date()): Report {
  return {
    ...basePreviewReport(now),
    id: '1',
    sendTime: '10:00',
    targeted: 3200,
    rcsDelivered: 2500,
    uniqueRecipients: 3023,
  };
}

/** 같은 발송일의 캠페인 묶음. 지역, 연령·성별 예시 데이터는 캠페인끼리 같다. */
export function createPreviewCampaigns(now = new Date()): Report[] {
  const first = createPreviewReport(now);
  const campaigns = [
    first,
    {
      ...first, id: '2', name: '주말 한정 쿠폰 안내', sendTime: '13:00',
      targeted: 5000, delivered: 4768, rcsDelivered: 3900, uniqueRecipients: 4768, readCount: 2184, reactionCount: 196,
    },
    {
      ...first, id: '3', name: '신규 매장 오픈 이벤트', sendTime: '17:30',
      targeted: 2000, delivered: 1911, rcsDelivered: 1540, uniqueRecipients: 1911, readCount: 702, reactionCount: 58,
    },
  ];
  return campaigns.map((report) => withDaily(report, LIVE_SHARES));
}

export type PreviewState = 'multi' | 'single' | 'final';

/** 목업에서 확인할 화면 상태별 예시 묶음 */
export function previewCampaigns(state: PreviewState, now = new Date()): Report[] {
  if (state === 'single') return [createPreviewReport(now)];
  const campaigns = createPreviewCampaigns(now);
  if (state === 'multi') return campaigns;
  const sentOn = dateAt(koreaDay(now), -(DAYS + 1));
  return campaigns.map((report) => withDaily({ ...report, sentOn }, FINAL_SHARES));
}

export function linkExpiresOn(sentOn: string) {
  return dateAt(sentOn, LINK_VALID_DAYS);
}

/** 수집 7일의 마지막 집계(8일차 04:30)가 끝났는지 여부 */
export function isFinal({ sentOn, updatedAt }: Pick<Report, 'sentOn' | 'updatedAt'>) {
  return Date.parse(updatedAt) >= dailyReleaseAt(dateAt(sentOn, DAYS));
}

export function formatDateWithWeekday(day: string, short = false) {
  const weekday = weekdays[new Date(day).getUTCDay()];
  return (short ? shortDay(day) : formatDay(day)) + ' (' + weekday + ')';
}

export function formatUpdatedAt(timestamp: string) {
  const date = new Date(timestamp);
  return formatDateWithWeekday(koreaDay(date), true) + ' ' + koreaClock.format(date);
}

export function readRate(report: Report, reads = report.readCount) {
  return ratio(reads, report.rcsDelivered);
}

export function refreshRemaining(last: number | null, now: number) {
  return last === null || !Number.isFinite(last) || last > now
    ? 0 : Math.max(0, REFRESH_INTERVAL_MS - (now - last));
}

/** 비교 기준. 실제 서비스에서는 서버가 같은 발송유형 캠페인 평균을 내려 준다. 아래는 목업 예시값이다. */
export type Benchmark = {
  label: string;
  readRate: number;
  reactionRate: number;
  bestWindow: { label: string; startHour: number; endHour: number; reactionRate: number };
};

export const PREVIEW_BENCHMARK: Benchmark = {
  label: '같은 발송유형 평균',
  readRate: 65.9,
  reactionRate: 3.6,
  bestWindow: { label: '점심(11~14시)', startHour: 11, endHour: 14, reactionRate: 5.0 },
};

/** 그룹 반응률을 판단할 최소 발송 건수. 이보다 작은 그룹은 제안 근거로 쓰지 않는다. */
export const MIN_GROUP_DELIVERED = 100;

export type PlanBar = { label: string; rate: number; share: number; tone: 'high' | 'low' | 'base' };
export type PlanStep = { tag: string; title: string; evidence: string; action: string; bars?: PlanBar[] };
export type NextPlan = {
  overallRate: number;
  benchmark: Benchmark;
  verdict: string;
  steps: PlanStep[];
  setup: { ages: string[]; sexes: string[]; areas: string[]; sendTime: string; message: string };
  focus: { label: string; rate: number; share: number };
};

type Group = { label: string; delivered: number; reactions: number };

function groupBy(rows: Report['segments'], key: (row: Report['segments'][number]) => string | null) {
  const groups = new Map<string, Group>();
  for (const row of rows) {
    const label = key(row);
    if (label === null || row.delivered === null || row.reactions === null || row.delivered === 0) continue;
    const group = groups.get(label) ?? { label, delivered: 0, reactions: 0 };
    group.delivered += row.delivered;
    group.reactions += row.reactions;
    groups.set(label, group);
  }
  return Array.from(groups.values());
}

/** ~10대는 20대에 합산한다. */
const ageGroup = (age: string) => age.startsWith('~') ? '20대' : age;
const ageOrder = (label: string) => Number(label.match(/\d+/)?.[0] ?? 99);
const times = (rate: number, base: number) => (rate / base).toFixed(1).replace(/\.0$/, '') + '배';
const pct = (value: number) => (Math.round(value * 10) / 10).toString() + '%';

/** 이번 캠페인 데이터로 다음 집행 방향을 만든다. 판단할 연령·성별 데이터가 없으면 null. */
export function getNextPlan(report: Report, benchmark: Benchmark = PREVIEW_BENCHMARK): NextPlan | null {
  const ages = groupBy(report.segments, (row) => ageGroup(row.age)).filter((g) => g.delivered >= MIN_GROUP_DELIVERED);
  const total = ages.reduce((sum, g) => sum + g.delivered, 0);
  const totalReactions = ages.reduce((sum, g) => sum + g.reactions, 0);
  if (!ages.length || total === 0) return null;

  const overallRate = totalReactions / total * 100;
  const rateOf = (g: Group) => g.reactions / g.delivered * 100;
  const shareOf = (g: Group) => g.delivered / total * 100;
  const steps: PlanStep[] = [];
  const vsBenchmark = overallRate / benchmark.reactionRate;
  const base = `${benchmark.label}(${pct(benchmark.reactionRate)})`;
  const verdict = vsBenchmark >= 1.1
    ? `이번 캠페인 반응률은 ${pct(overallRate)}로 ${base}의 ${times(overallRate, benchmark.reactionRate)}예요. 반응이 좋았던 조건에 집중해 한 번 더 보내 보세요.`
    : vsBenchmark <= 0.9
      ? `이번 캠페인 반응률은 ${pct(overallRate)}로 ${base}보다 낮았어요. 아래 조건을 바꿔 다시 보내면 개선 여지가 있어요.`
      : `이번 캠페인 반응률은 ${pct(overallRate)}로 ${base}과 비슷해요. 반응이 좋았던 조건에 집중하면 더 높일 수 있어요.`;

  // 1. 타겟: 전체보다 20% 이상 높은 연령은 늘리고, 비중 10% 이상인데 30% 이상 낮은 연령은 줄인다.
  const byRate = [...ages].sort((a, b) => rateOf(b) - rateOf(a));
  const high = byRate.filter((g) => rateOf(g) >= overallRate * 1.2).slice(0, 2);
  const focusAges = high.length ? high : byRate.slice(0, 1);
  const low = [...byRate].reverse()
    .find((g) => shareOf(g) >= 10 && rateOf(g) <= overallRate * 0.7 && !focusAges.includes(g));
  const focusDelivered = focusAges.reduce((sum, g) => sum + g.delivered, 0);
  const focusRate = focusAges.reduce((sum, g) => sum + g.reactions, 0) / focusDelivered * 100;
  const focusLabel = focusAges.map((g) => g.label).sort((a, b) => ageOrder(a) - ageOrder(b)).join('·');
  steps.push({
    tag: '타겟',
    title: `${focusLabel} 캠페인을 따로 만들어 더 많이 보내 보세요`,
    evidence: `${focusLabel} 반응률은 ${pct(focusRate)}로 전체(${pct(overallRate)})의 ${times(focusRate, overallRate)}였어요.`
      + (low ? ` ${low.label}는 발송의 ${pct(shareOf(low))}를 차지했지만 반응률은 ${pct(rateOf(low))}였어요.` : ''),
    action: low
      ? `연령 조건을 ${focusLabel}로 설정한 캠페인을 따로 만들어 발송량을 크게 잡아 보세요. ${low.label}는 별도 캠페인으로 나눠 혜택을 바꿔 시험해 보세요.`
      : `연령 조건을 ${focusLabel}로 설정한 캠페인을 따로 만들어 발송량을 크게 잡아 보세요.`,
    bars: [...ages].sort((a, b) => ageOrder(a.label) - ageOrder(b.label)).map((g) => ({
      label: g.label, rate: rateOf(g), share: shareOf(g),
      tone: focusAges.includes(g) ? 'high' : g === low ? 'low' : 'base',
    })),
  });

  // 성별은 한쪽이 1.4배 이상 높을 때만 좁힌다.
  const sexes = groupBy(report.segments, (row) => row.sex === '미분류' ? null : row.sex)
    .filter((g) => g.delivered >= MIN_GROUP_DELIVERED).sort((a, b) => rateOf(b) - rateOf(a));
  const sexFocus = sexes.length > 1 && rateOf(sexes[0]) >= rateOf(sexes[1]) * 1.4 ? [sexes[0].label] : ['전체'];

  // 2. 발송 시각: 비교 기준에서 반응이 가장 좋은 시간대 밖이면 나눠 보내기를 권한다.
  const hour = Number(report.sendTime.slice(0, 2));
  const { bestWindow } = benchmark;
  const inBest = hour >= bestWindow.startHour && hour < bestWindow.endHour;
  const suggestedTime = inBest ? report.sendTime : String(bestWindow.startHour + 1).padStart(2, '0') + ':00';
  steps.push(inBest ? {
    tag: '발송 시각',
    title: `${report.sendTime} 발송을 그대로 유지하세요`,
    evidence: `${benchmark.label}에서도 ${bestWindow.label} 발송의 반응률이 ${pct(bestWindow.reactionRate)}로 가장 높았어요.`,
    action: `다음 캠페인도 ${bestWindow.label} 안에서 보내 보세요.`,
  } : {
    tag: '발송 시각',
    title: `${bestWindow.label} 발송도 시험해 보세요`,
    evidence: `이번에는 ${report.sendTime}에 보냈어요. ${benchmark.label}에서는 ${bestWindow.label} 발송의 반응률이 ${pct(bestWindow.reactionRate)}로 가장 높았어요.`,
    action: `다음 캠페인은 ${suggestedTime}에 보내 보고, 이번 결과와 비교해 보세요.`,
  });

  // 3. 메시지: 읽음률이 비교 기준보다 3%p 이상 낮으면 첫 화면을, 아니면 혜택 교체를 권한다.
  const reads = readRate(report);
  const lowRead = reads !== null && reads <= benchmark.readRate - 3;
  steps.push(lowRead ? {
    tag: '메시지',
    title: '첫 화면에 혜택을 먼저 보여 주세요',
    evidence: `읽음률은 ${pct(reads)}로 ${benchmark.label}(${pct(benchmark.readRate)})보다 ${pct(benchmark.readRate - reads)}p 낮았어요.`,
    action: '제목과 첫 이미지에 무료·할인 같은 혜택을 먼저 넣어 보세요.',
  } : {
    tag: '메시지',
    title: '구성은 유지하고 혜택만 바꿔 보세요',
    evidence: `읽음률은 ${reads === null ? '집계 중' : pct(reads)}로 ${benchmark.label}(${pct(benchmark.readRate)}) 수준이에요. 메시지 구성은 잘 읽히고 있어요.`,
    action: '같은 사람이 다시 받아도 새롭게 느끼도록 혜택이나 이미지만 바꿔 보세요.',
  });

  // 지역: 비중 10% 이상인 지역 중 전체보다 반응률이 높은 곳.
  const areas = getResidence(report.areas)
    .filter((row) => (row.share ?? 0) >= 10 && row.reactionRate !== null)
    .sort((a, b) => (b.reactionRate ?? 0) - (a.reactionRate ?? 0));
  const goodAreas = areas.filter((row) => (row.reactionRate ?? 0) >= overallRate).map((row) => row.area);

  return {
    overallRate,
    benchmark,
    verdict,
    steps,
    setup: {
      ages: focusAges.map((g) => g.label).sort((a, b) => ageOrder(a) - ageOrder(b)),
      sexes: sexFocus,
      areas: goodAreas.length ? goodAreas : areas.slice(0, 2).map((row) => row.area),
      sendTime: suggestedTime,
      message: lowRead ? '첫 화면에 혜택 먼저' : '혜택·이미지 교체',
    },
    focus: { label: focusLabel, rate: focusRate, share: focusDelivered / total * 100 },
  };
}

export function uniqueRecipientMessage({ uniqueRecipients, delivered }: Pick<Report, 'uniqueRecipients' | 'delivered'>) {
  if (uniqueRecipients === null) return null;
  if (uniqueRecipients === 0) return '아직 발송에 성공한 수신자가 없어요.';
  const recipients = formatCount(uniqueRecipients) + '명';
  return uniqueRecipients === delivered
    ? recipients + '에게 중복 없이 발송했어요.'
    : '중복을 제외한 ' + recipients + '에게 발송했어요.';
}

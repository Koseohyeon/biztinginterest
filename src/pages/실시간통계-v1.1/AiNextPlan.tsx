import {
  ArrowUpRight, Bot, Crosshair, CalendarHeart, CloudRain, CloudSun, Lightbulb, MapPin, MessageSquareText, Snowflake, Sparkles,
} from 'lucide-react';
import logo from '../실시간통계/bizting-logo.png';
import { BIZTING_URL, createPreviewReport, getNextPlan } from './reportData';
import type { PlanBar } from './reportData';
import {
  AI_CAMPAIGNS, AI_DEMO_CAMPAIGN, AI_SOURCES, CALENDAR, EARLIEST_LABEL, EVENT_NOTE, FORECAST, REALTIME_BENCHMARK,
  REALTIME_WEEKDAYS, SETUP_BUSINESS_DAYS, TARGET_IDEAS, TARGET_NOTE,
} from './aiPlanDemo';
import type { ForecastDay } from './aiPlanDemo';

const pct = (value: number) => value.toFixed(1) + '%';

function Bars({ bars, label }: { bars: PlanBar[]; label: string }) {
  const max = Math.max(...bars.map((bar) => bar.rate), 0.1);
  return (
    <ul className="tw-plan-bars" aria-label={label}>
      {bars.map((bar) => (
        <li key={bar.label} data-tone={bar.tone}>
          <span className="tw-plan-bar-label">{bar.label}</span>
          <span className="tw-plan-bar-track"><i style={{ width: bar.rate / max * 100 + '%' }} /></span>
          <strong>{pct(bar.rate)}</strong>
          <small>{bar.share > 0 ? '발송 ' + pct(bar.share) : ''}</small>
        </li>
      ))}
    </ul>
  );
}

function WeatherIcon({ day }: { day: ForecastDay }) {
  if (day.weather === '비') return <CloudRain size={18} aria-hidden="true" />;
  if (day.min <= -7) return <Snowflake size={18} aria-hidden="true" />;
  return <CloudSun size={18} aria-hidden="true" />;
}

function Step({ index, tag, title, evidence, action, children }: {
  index: number; tag: string; title: string; evidence: string; action: string; children?: React.ReactNode;
}) {
  return (
    <li className="tw-plan-step">
      <div className="tw-plan-step-head">
        <span className="tw-plan-num">{index}</span>
        <span className="tw-plan-tag">{tag}</span>
      </div>
      <h3>{title}</h3>
      <p className="tw-plan-evidence">{evidence}</p>
      {children}
      <p className="tw-plan-action"><Lightbulb size={15} aria-hidden="true" /><span><strong>이렇게 해보세요</strong> {action}</span></p>
    </li>
  );
}

export default function AiNextPlan() {
  const plan = getNextPlan(createPreviewReport(), REALTIME_BENCHMARK);
  if (!plan) return null;
  const target = plan.steps[0];
  const weekdayMax = Math.max(...REALTIME_WEEKDAYS.map((row) => row.rate));
  const weekdayBars: PlanBar[] = REALTIME_WEEKDAYS.map((row) => ({
    label: row.day + '요일', rate: row.rate, share: 0, tone: row.rate === weekdayMax ? 'high' : 'base',
  }));

  return (
    <div className="tw-report tw-report-v11 tw-font-sans">
      <header className="tw-report-header">
        <div className="tw-report-shell tw-report-header-row">
          <img src={logo} alt="비즈팅" width={105} height={32} />
          <span className="tw-ai-badge"><Bot size={15} aria-hidden="true" /> AI 버전 예시</span>
        </div>
      </header>
      <main className="tw-report-shell tw-ai-page">
        <div className="tw-ai-hero">
          <p className="tw-ai-meta"><MapPin size={14} aria-hidden="true" /> {AI_DEMO_CAMPAIGN.type} · {AI_DEMO_CAMPAIGN.area} · {AI_DEMO_CAMPAIGN.sentLabel}</p>
          <h1>{AI_DEMO_CAMPAIGN.name}</h1>
          <p>이번 결과와 비즈팅 누적 데이터, 날씨 예보, 연말 일정을 함께 보고 다음 캠페인을 제안해요.</p>
        </div>

        <section className="tw-report-card tw-plan" aria-labelledby="tw-ai-title">
          <div className="tw-report-section-top">
            <div>
              <h2 id="tw-ai-title">다음 집행 제안</h2>
              <p>캠페인을 두 개로 나눠, 반응이 좋았던 40대에 더 많이 보내는 구성이에요.</p>
            </div>
          </div>

          <div className="tw-report-demographic-insight tw-plan-verdict">
            <Sparkles size={17} aria-hidden="true" />
            <p>
              이번 캠페인 반응률은 {pct(plan.overallRate)}로 맵틱스 실시간 평균({pct(REALTIME_BENCHMARK.reactionRate)})보다 높았어요.
              특히 40대가 {pct(plan.focus.rate)}로 가장 잘 반응했어요. 다음 주는 비 소식이 길어서,
              세팅 기간을 고려하면 다음 주 12월 12~13일 주말이 좋아요. 40대는 베이커리 관심 고객으로, 20·30대는 경쟁 베이커리 앱 이용자로 캠페인을 나눠 보내 보세요.
            </p>
          </div>

          <ol className="tw-plan-steps">
            <Step index={1} tag="타겟" title="40대 캠페인을 따로 만들어 더 많이 보내 보세요" evidence={target.evidence}
              action="연령 조건을 40대로 설정한 캠페인을 따로 만들고, 20·30대는 별도 캠페인으로 나눠 혜택을 바꿔 시험해 보세요.">
              {target.bars && <Bars bars={target.bars} label="연령대별 반응률" />}
            </Step>

            <Step index={2} tag="타겟팅 조건" title="연령에 관심사·경쟁사 조건을 더해 보세요"
              evidence="비즈팅은 연령·성별 외에도 사용 앱/웹, 고객 성향, 통화 이력, 방문 이력, 추정 거주지·직장주소로 대상을 고를 수 있어요. 이번 캠페인은 연령만 설정했어요."
              action={TARGET_NOTE}>
              <ul className="tw-ai-targets">
                {TARGET_IDEAS.map((idea) => (
                  <li key={idea.condition}>
                    <span><Crosshair size={14} aria-hidden="true" /> {idea.condition}</span>
                    <strong>{idea.pick}</strong>
                    <small>{idea.why}</small>
                  </li>
                ))}
              </ul>
            </Step>

            <Step index={3} tag="요일" title="수집 기간에 주말을 넣어 보세요"
              evidence={`비즈팅 맵틱스 실시간 캠페인 전체로 보면 토요일 반응률이 ${pct(weekdayMax)}로 가장 높았어요. 이번 캠페인은 수요일 하루만 수집했어요.`}
              action="다음 캠페인은 토·일요일을 포함해 수집 기간을 잡아 보세요. 시간대별 차이는 캠페인 수가 적어 아직 판단하지 않았어요.">
              <Bars bars={weekdayBars} label="요일별 반응률" />
            </Step>

            <Step index={4} tag="날짜·날씨" title="다음 주 12월 12~13일 주말을 추천해요"
              evidence={`캠페인 세팅에 영업일 ${SETUP_BUSINESS_DAYS}일 정도 걸려서 ${EARLIEST_LABEL} 이후 날짜만 골랐어요. 수원 예보로는 12월 10일까지 비가 이어지고, 12~13일 주말은 강수확률이 14~24%로 낮아요. 실시간 발송은 매장 주변을 지나는 사람에게 보내기 때문에 비 오는 날은 대상자 자체가 줄 수 있어요.`}
              action="12월 12일(토)~13일(일)을 수집 기간으로 잡아 보세요. 일정이 안 맞으면 크리스마스 직전 주말 전날인 18일(금)도 괜찮아요.">
              <ul className="tw-ai-forecast" aria-label="향후 날씨 예보">
                {FORECAST.map((day) => (
                  <li key={day.date} data-pick={day.pick ?? ''} data-rain={day.weather === '비'}>
                    <span>{day.date} ({day.day})</span>
                    <WeatherIcon day={day} />
                    <strong>{day.weather}</strong>
                    <small>{day.min}° / {day.max}° · 비 {day.rain}%</small>
                    {day.note && <em>{day.note}</em>}
                  </li>
                ))}
              </ul>
            </Step>

            <Step index={5} tag="시즌·메시지" title="연말 케이크 예약을 첫 화면에 넣어 보세요"
              evidence={`읽음률은 65.5%로 맵틱스 실시간 평균(${pct(REALTIME_BENCHMARK.readRate)})과 비슷해서 메시지 구성은 잘 읽히고 있어요. 12월은 연말 모임·선물 시즌이에요.`}
              action="크리스마스(12월 25일) 2주 전이니 케이크 사전 예약 혜택을 첫 이미지에 넣어 보세요. 12월 14일부터 한파가 오니 따뜻한 음료 세트도 함께 넣을 만해요.">
              <ul className="tw-ai-calendar">
                {CALENDAR.map((mark) => (
                  <li key={mark.label} data-kind={mark.kind}><CalendarHeart size={15} aria-hidden="true" /><strong>{mark.date}</strong> {mark.label}</li>
                ))}
                <li data-kind="event"><MapPin size={15} aria-hidden="true" /><strong>주변 행사</strong> {EVENT_NOTE}</li>
              </ul>
            </Step>
          </ol>

          <div className="tw-plan-setup">
            <div className="tw-plan-setup-head">
              <h3>추천 발송 설정</h3>
              <span>다음 캠페인은 이렇게 설정해 보시면 좋을 것 같아요</span>
            </div>
            <div className="tw-ai-campaigns">
              {AI_CAMPAIGNS.map((campaign) => (
                <article key={campaign.name} data-tone={campaign.tone}>
                  <header>
                    <strong>{campaign.name}</strong>
                    <span>{campaign.tone === 'main' ? '집중' : '시험'}</span>
                  </header>
                  <dl>
                    <div><dt>연령</dt><dd>{campaign.ages}</dd></div>
                    <div><dt>타겟팅 조건</dt><dd>{campaign.targeting}</dd></div>
                    <div><dt>수집 기간</dt><dd>{campaign.period}</dd></div>
                    <div><dt><MessageSquareText size={14} aria-hidden="true" /> 메시지</dt><dd>{campaign.message}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
            <a className="tw-report-primary tw-plan-cta" href={BIZTING_URL} target="_blank" rel="noopener noreferrer">
              이 설정으로 다시 보내기 <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="tw-report-chart-note tw-ai-sources">
            <strong>참고한 자료</strong>
            <ul>{AI_SOURCES.map((source) => <li key={source}>{source}</li>)}</ul>
            <p>예시 화면이에요. 고객사와 캠페인은 가상이고, 제안은 결과를 보장하지 않아요.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

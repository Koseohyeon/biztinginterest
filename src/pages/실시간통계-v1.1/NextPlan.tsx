import { ArrowUpRight, CalendarClock, Lightbulb, MapPin, MessageSquareText, Sparkles, UserRound, Users } from 'lucide-react';
import { AUDIENCE_HOURS, BIZTING_URL, getNextPlan } from './reportData';
import type { PlanBar, Report } from './reportData';

const pct = (value: number) => (Math.round(value * 10) / 10) + '%';

function Bars({ bars }: { bars: PlanBar[] }) {
  const max = Math.max(...bars.map((bar) => bar.rate), 0.1);
  return (
    <ul className="tw-plan-bars" aria-label="연령대별 반응률">
      {bars.map((bar) => (
        <li key={bar.label} data-tone={bar.tone}>
          <span className="tw-plan-bar-label">{bar.label}</span>
          <span className="tw-plan-bar-track"><i style={{ width: bar.rate / max * 100 + '%' }} /></span>
          <strong>{pct(bar.rate)}</strong>
          <small>발송 {pct(bar.share)}</small>
        </li>
      ))}
    </ul>
  );
}

export default function NextPlan({ report, pending }: { report: Report; pending: boolean }) {
  const plan = pending ? null : getNextPlan(report);

  if (!plan) {
    return (
      <section className="tw-report-card" aria-labelledby="tw-plan-title">
        <div className="tw-report-section-top"><div><h2 id="tw-plan-title">다음 집행 제안</h2></div></div>
        <div className="tw-report-empty">
          <p>{pending ? '연령·성별 데이터가 모이는 발송 다음 날 오전 4시 30분부터 확인할 수 있어요.' : '제안을 만들 만큼 데이터가 모이지 않았어요.'}</p>
        </div>
      </section>
    );
  }

  const { setup } = plan;
  const rows = [
    { icon: Users, label: '연령', values: setup.ages },
    { icon: UserRound, label: '성별', values: setup.sexes },
    { icon: MapPin, label: '지역', values: setup.areas },
    { icon: CalendarClock, label: '발송 시각', values: [setup.sendTime] },
    { icon: MessageSquareText, label: '메시지', values: [setup.message] },
  ];

  return (
    <section className="tw-report-card tw-plan" aria-labelledby="tw-plan-title">
      <div className="tw-report-section-top">
        <div>
          <h2 id="tw-plan-title">다음 집행 제안</h2>
          <p>이번 캠페인 결과로 다음에 바꿔 볼 조건을 정리했어요.</p>
        </div>
      </div>

      <div className="tw-report-demographic-insight tw-plan-verdict">
        <Sparkles size={17} aria-hidden="true" />
        <p>{plan.verdict}</p>
      </div>

      <ol className="tw-plan-steps">
        {plan.steps.map((step, index) => (
          <li key={step.tag} className="tw-plan-step">
            <div className="tw-plan-step-head">
              <span className="tw-plan-num">{index + 1}</span>
              <span className="tw-plan-tag">{step.tag}</span>
            </div>
            <h3>{step.title}</h3>
            <p className="tw-plan-evidence">{step.evidence}</p>
            {step.bars && <Bars bars={step.bars} />}
            <p className="tw-plan-action"><Lightbulb size={15} aria-hidden="true" /><span><strong>이렇게 해보세요</strong> {step.action}</span></p>
          </li>
        ))}
      </ol>

      <div className="tw-plan-setup" aria-labelledby="tw-plan-setup-title">
        <div className="tw-plan-setup-head">
          <h3 id="tw-plan-setup-title">추천 발송 설정</h3>
          <span>다음 캠페인은 이렇게 설정해 보시면 좋을 것 같아요</span>
        </div>
        <dl>
          {rows.map(({ icon: Icon, label, values }) => (
            <div key={label}>
              <dt><Icon size={15} aria-hidden="true" /> {label}</dt>
              <dd>{values.map((value) => <span className="tw-plan-chip" key={value}>{value}</span>)}</dd>
            </div>
          ))}
        </dl>
        <p className="tw-plan-proof">
          이번 캠페인에서 <strong>{plan.focus.label}</strong> 수신자의 반응률은 <strong>{pct(plan.focus.rate)}</strong>였어요
          (전체 {pct(plan.overallRate)}).
        </p>
        <a className="tw-report-primary tw-plan-cta" href={BIZTING_URL} target="_blank" rel="noopener noreferrer">
          이 설정으로 다시 보내기 <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <p className="tw-report-chart-note">
        발송 후 {AUDIENCE_HOURS}시간 동안 수집한 데이터와 {plan.benchmark.label}을 기준으로 만든 제안이에요. 발송 100건 미만인 그룹은 판단에서 뺐고, 결과를 보장하지는 않아요.
      </p>
    </section>
  );
}

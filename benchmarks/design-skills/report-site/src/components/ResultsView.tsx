import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Eye,
  Lock,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { CATALOG_DATA, REVIEWERS_ROSTER } from '../data/catalogData';
import { REVEAL_DATA } from '../data/revealData';
import {
  armToLetter,
  computeCombinedLeaderboard,
  countCompletedTests,
  getArmAverageItems,
  letterToArm,
} from '../scoring';
import {
  ArmId,
  CATEGORY_IDS,
  CategoryId,
  Letter,
  LETTERS,
  QuizSubmission,
  TEST_IDS,
  TestId,
  WeightPreset,
} from '../types';

interface ResultsViewProps {
  humanSub: QuizSubmission;
  aiSubs: Record<string, QuizSubmission>;
  revealed: boolean;
  onReveal: () => void;
  onJumpToTest: (tid: TestId) => void;
  onRefreshReviewers: () => void;
  refreshing: boolean;
  onResetQuiz: () => void;
  onInspectDesign: (tid: TestId, letter: Letter) => void;
}

const PRESET_LABELS: Record<WeightPreset, { label: string; desc: string }> = {
  balanced_50_50: {
    label: '50 / 50 Jake + AI Panel',
    desc: 'Your votes = 50%, all completed AI reviewers combined = 50%',
  },
  equal_panel: {
    label: 'Equal Panel (1 Vote Each)',
    desc: 'Every completed judge (Jake + each AI reviewer) has equal weight',
  },
  human_only: {
    label: 'My Quiz Only',
    desc: '100% your own blind ratings across all 5 tests',
  },
  ai_only: {
    label: 'AI Reviewers Only',
    desc: 'Equal average of Fable, Opus, Astra 6.0, and Neon',
  },
};

export function ResultsView({
  humanSub,
  aiSubs,
  revealed,
  onReveal,
  onJumpToTest,
  onRefreshReviewers,
  refreshing,
  onResetQuiz,
  onInspectDesign,
}: ResultsViewProps) {
  const [preset, setPreset] = useState<WeightPreset>('balanced_50_50');
  const [activeBreakdownTest, setActiveBreakdownTest] = useState<TestId>('t1');
  const [copied, setCopied] = useState(false);

  const completedCount = countCompletedTests(humanSub);
  const aiList = REVIEWERS_ROSTER.map((r) => aiSubs[r.id]).filter(Boolean);
  const leaderboard = computeCombinedLeaderboard(humanSub, aiList, preset);
  const topArm = leaderboard[0];

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      weightPreset: preset,
      leaderboard,
      human: humanSub,
      aiReviewers: aiSubs,
      blindMaps: REVEAL_DATA.blindMaps,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `design-bakeoff-combined-ratings.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = async () => {
    const lines = [
      `# Design Skill Bake-Off — Combined Panel Results (${PRESET_LABELS[preset].label})`,
      '',
      '| Rank | Skill | Combined | Jake | AI Avg | Test Wins | R2 Auto-Trigger |',
      '|---:|---|---:|---:|---:|---:|---|',
      ...leaderboard.map((row, idx) => {
        const arm = REVEAL_DATA.arms[row.armId];
        return `| ${idx + 1} | ${arm.name} | ${row.combinedRating.toFixed(1)} | ${
          row.humanRating !== null ? row.humanRating.toFixed(1) : '—'
        } | ${row.aiAvgRating !== null ? row.aiAvgRating.toFixed(1) : '—'} | ${
          row.totalTestWins
        } | ${arm.r2Triggers} |`;
      }),
    ];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (!revealed) {
    const nextIncomplete = TEST_IDS.find((t) => {
      const v = humanSub.tests[t];
      return !(
        v?.overallWinner &&
        CATEGORY_IDS.every((c) => Boolean(v.categories[c]?.first && v.categories[c]?.second))
      );
    });

    return (
      <div className="results-gate">
        <div className="gate-card">
          <div className="gate-icon">
            <Lock size={28} />
          </div>
          <h1>Skills Are Still Blinded</h1>
          <p className="gate-sub">
            You have completed <strong>{completedCount} of 5</strong> blind test ballots.
            {completedCount < 5
              ? ' Finish the remaining tests first so your ratings stay completely unbiased — or reveal early whenever you want.'
              : ' All 5 ballots are complete! Reveal the skill identities and combine your scores with the 4 AI reviewers.'}
          </p>

          <div className="gate-reviewers">
            <div className="gate-rev-hdr">
              <span>AI Reviewer Panel ({aiList.length} / 4 Ready)</span>
              <button type="button" className="btn-ghost-sm" onClick={onRefreshReviewers}>
                <RefreshCw size={13} className={refreshing ? 'spin' : ''} /> Refresh
              </button>
            </div>
            <div className="gate-rev-grid">
              {REVIEWERS_ROSTER.map((r) => {
                const done = Boolean(aiSubs[r.id]);
                return (
                  <div key={r.id} className={`rev-pill-card ${done ? 'done' : 'pending'}`}>
                    {done ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                    <div>
                      <strong>{r.short}</strong>
                      <span>{done ? 'Quiz submitted' : 'Evaluating blind…'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="gate-actions">
            {nextIncomplete && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => onJumpToTest(nextIncomplete)}
              >
                Continue to {CATALOG_DATA.tests.find((t) => t.id === nextIncomplete)?.code}
              </button>
            )}
            <button
              type="button"
              className={completedCount === 5 ? 'btn-primary' : 'btn-secondary'}
              onClick={onReveal}
            >
              <Eye size={16} />
              <span>{completedCount === 5 ? 'Reveal Skills & Combined Ratings' : 'Reveal Early Anyway'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Category winners lookup
  const categoryWinners = Object.fromEntries(
    CATEGORY_IDS.map((cid) => {
      const best = [...leaderboard].sort((a, b) => b.categoryRatings[cid] - a.categoryRatings[cid])[0];
      return [cid, best];
    })
  ) as Record<CategoryId, (typeof leaderboard)[number]>;

  const allJudges = [
    ...(completedCount > 0 || Object.values(humanSub.tests).some((v) => v.overallWinner)
      ? [{ id: 'human', short: 'Jake (You)', color: '#0f172a', sub: humanSub }]
      : []),
    ...REVIEWERS_ROSTER.filter((r) => aiSubs[r.id]).map((r) => ({
      id: r.id,
      short: r.short,
      color: r.color,
      sub: aiSubs[r.id],
    })),
  ];

  const activeTestMeta = CATALOG_DATA.tests.find((t) => t.id === activeBreakdownTest)!;

  return (
    <div className="results-wrap">
      {/* Top banner + live reviewer strip */}
      <div className="results-top-bar">
        <div>
          <span className="quiz-kicker">Unblinded Panel Verdict</span>
          <h1>Combined Design Skill Ratings</h1>
          <p className="results-sub">
            {PRESET_LABELS[preset].desc} · Scores normalized 0–100 across all 5 tests × 4 categories + overall wins.
          </p>
        </div>
        <div className="results-tools">
          <button type="button" className="btn-secondary-sm" onClick={onRefreshReviewers}>
            <RefreshCw size={14} className={refreshing ? 'spin' : ''} />
            <span>Sync AI Panel ({aiList.length}/4)</span>
          </button>
          <button type="button" className="btn-secondary-sm" onClick={handleCopyMarkdown}>
            <Copy size={14} />
            <span>{copied ? 'Copied!' : 'Copy Markdown'}</span>
          </button>
          <button type="button" className="btn-secondary-sm" onClick={handleExportJson}>
            <Download size={14} />
            <span>Export JSON</span>
          </button>
          <button type="button" className="btn-danger-sm" onClick={onResetQuiz}>
            <RotateCcw size={14} />
            <span>Reset My Quiz</span>
          </button>
        </div>
      </div>

      {/* Reviewer status strip */}
      <div className="panel-status-strip">
        <div className={`judge-chip ${completedCount === 5 ? 'ready' : 'partial'}`}>
          <span className="jdot" style={{ background: '#0f172a' }} />
          <strong>Jake (You)</strong>
          <span>{completedCount}/5 tests</span>
        </div>
        {REVIEWERS_ROSTER.map((r) => {
          const done = Boolean(aiSubs[r.id]);
          return (
            <div key={r.id} className={`judge-chip ${done ? 'ready' : 'waiting'}`}>
              <span className="jdot" style={{ background: r.color }} />
              <strong>{r.short}</strong>
              <span>{done ? 'Ready' : 'Reviewing…'}</span>
            </div>
          );
        })}
      </div>

      {/* Weight preset switcher */}
      <div className="preset-bar" role="tablist" aria-label="Scoring weighting">
        {(Object.keys(PRESET_LABELS) as WeightPreset[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={preset === key}
            className={`preset-btn ${preset === key ? 'active' : ''}`}
            onClick={() => setPreset(key)}
          >
            {PRESET_LABELS[key].label}
          </button>
        ))}
      </div>

      {/* Hero Winner Card */}
      {topArm && topArm.combinedRating > 0 && (
        <section className="winner-hero">
          <div className="winner-hero-left">
            <div className="winner-crown">
              <Trophy size={18} />
              <span>#1 Combined Winner</span>
            </div>
            <h2>{REVEAL_DATA.arms[topArm.armId].name}</h2>
            <div className="winner-repo">{REVEAL_DATA.arms[topArm.armId].repo}</div>
            {REVEAL_DATA.arms[topArm.armId].notes && (
              <p className="winner-note">{REVEAL_DATA.arms[topArm.armId].notes}</p>
            )}
          </div>
          <div className="winner-metrics">
            <div className="w-stat">
              <span className="w-val">{topArm.combinedRating.toFixed(1)}</span>
              <span className="w-lbl">Combined / 100</span>
            </div>
            <div className="w-stat">
              <span className="w-val">
                {topArm.humanRating !== null ? topArm.humanRating.toFixed(1) : '—'}
              </span>
              <span className="w-lbl">Your Rating</span>
            </div>
            <div className="w-stat">
              <span className="w-val">
                {topArm.aiAvgRating !== null ? topArm.aiAvgRating.toFixed(1) : '—'}
              </span>
              <span className="w-lbl">AI Panel Avg</span>
            </div>
            <div className="w-stat">
              <span className="w-val">{REVEAL_DATA.arms[topArm.armId].r2Triggers}</span>
              <span className="w-lbl">R2 Auto-Trigger</span>
            </div>
          </div>
        </section>
      )}

      {/* Main Ranked Leaderboard */}
      <section className="res-card">
        <div className="res-card-hdr">
          <h3>Overall Leaderboard &amp; Reliability</h3>
          <span className="res-card-sub">Sorted by Combined Rating · Includes Round 2 auto-trigger audit</span>
        </div>
        <div className="lb-table-wrap">
          <table className="res-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Design Skill</th>
                <th>Combined</th>
                <th>Jake</th>
                <th>AI Avg</th>
                <th>Test Wins</th>
                <th>1st / 2nd / 3rd</th>
                <th>Auto-Trigger (R2 / All)</th>
                <th>Avg Items</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((row, idx) => {
                const arm = REVEAL_DATA.arms[row.armId];
                const unreliable = row.armId === 'a5' || row.armId === 'a6';
                return (
                  <tr key={row.armId} className={idx === 0 ? 'top-row' : ''}>
                    <td className="num-cell rank-cell">{idx + 1}</td>
                    <td>
                      <div className="skill-cell">
                        <span className="skill-swatch" style={{ background: arm.color }} />
                        <div>
                          <strong>{arm.name}</strong>
                          <div className="skill-sub">{arm.repo}</div>
                        </div>
                      </div>
                    </td>
                    <td className="bar-cell">
                      <div className="score-bar-row">
                        <strong className="num-strong">{row.combinedRating.toFixed(1)}</strong>
                        <div className="score-track">
                          <div
                            className="score-fill"
                            style={{
                              width: `${Math.min(100, row.combinedRating)}%`,
                              background: arm.color,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="num-cell">
                      {row.humanRating !== null ? row.humanRating.toFixed(1) : '—'}
                    </td>
                    <td className="num-cell">
                      {row.aiAvgRating !== null ? row.aiAvgRating.toFixed(1) : '—'}
                    </td>
                    <td className="num-cell">
                      <strong>{row.totalTestWins}</strong>
                      <span className="muted-sm">
                        {' '}
                        ({row.humanTestWins}J / {row.aiTestWins}AI)
                      </span>
                    </td>
                    <td className="num-cell muted-sm">
                      {row.firstPlaceVotes} / {row.secondPlaceVotes} / {row.thirdPlaceVotes}
                    </td>
                    <td>
                      <span
                        className={`trigger-pill ${
                          arm.r2Triggers === '5/5'
                            ? 'good'
                            : unreliable
                            ? 'warn'
                            : 'neutral'
                        }`}
                      >
                        {unreliable && <AlertTriangle size={12} />}
                        {arm.r2Triggers} · {arm.r1r2Total}
                      </span>
                    </td>
                    <td className="num-cell">{getArmAverageItems(row.armId)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4 Category Champions */}
      <section className="res-card">
        <div className="res-card-hdr">
          <h3>Category Champions &amp; Score Matrix</h3>
          <span className="res-card-sub">Which skill won each design dimension (0–100)</span>
        </div>
        <div className="cat-champ-grid">
          {CATALOG_DATA.categories.map((cat) => {
            const cid = cat.id as CategoryId;
            const champ = categoryWinners[cid];
            const arm = REVEAL_DATA.arms[champ.armId];
            return (
              <div key={cid} className="cat-champ-card">
                <div className="cat-champ-top">
                  <Award size={15} style={{ color: arm.color }} />
                  <span>{cat.label}</span>
                </div>
                <strong>{arm.name}</strong>
                <div className="cat-champ-score">{champ.categoryRatings[cid].toFixed(1)} / 100</div>
              </div>
            );
          })}
        </div>

        <div className="lb-table-wrap">
          <table className="res-table compact">
            <thead>
              <tr>
                <th>Skill</th>
                {CATALOG_DATA.categories.map((c) => (
                  <th key={c.id}>{c.short}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((row) => {
                const arm = REVEAL_DATA.arms[row.armId];
                return (
                  <tr key={row.armId}>
                    <td>
                      <div className="skill-cell-inline">
                        <span className="skill-swatch" style={{ background: arm.color }} />
                        <strong>{arm.shortName}</strong>
                      </div>
                    </td>
                    {CATEGORY_IDS.map((cid) => {
                      const val = row.categoryRatings[cid];
                      const isBest = categoryWinners[cid].armId === row.armId && val > 0;
                      return (
                        <td key={cid} className={`num-cell ${isBest ? 'best-cat-cell' : ''}`}>
                          {val.toFixed(1)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Judge-by-Judge Comparison */}
      <section className="res-card">
        <div className="res-card-hdr">
          <h3>Judge-by-Judge Comparison (Jake vs. 4 AI Reviewers)</h3>
          <span className="res-card-sub">Every judge rated the exact same blinded A–F screenshots independently</span>
        </div>
        <div className="lb-table-wrap">
          <table className="res-table compact">
            <thead>
              <tr>
                <th>Skill</th>
                {allJudges.map((j) => (
                  <th key={j.id}>
                    <span className="judge-th">
                      <span className="jdot" style={{ background: j.color }} />
                      {j.short}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((row) => {
                const arm = REVEAL_DATA.arms[row.armId];
                return (
                  <tr key={row.armId}>
                    <td>
                      <div className="skill-cell-inline">
                        <span className="skill-swatch" style={{ background: arm.color }} />
                        <strong>{arm.shortName}</strong>
                      </div>
                    </td>
                    {allJudges.map((j) => {
                      const val = row.judgeRatings[j.id] ?? 0;
                      const bestForJudge = Math.max(
                        ...leaderboard.map((x) => x.judgeRatings[j.id] ?? 0)
                      );
                      const isTop = val > 0 && val === bestForJudge;
                      return (
                        <td key={j.id} className={`num-cell ${isTop ? 'best-cat-cell' : ''}`}>
                          {val.toFixed(1)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* AI Reviewer Executive Summaries */}
        {aiList.length > 0 && (
          <div className="ai-summaries">
            <h4>AI Reviewer Takeaways</h4>
            <div className="ai-sum-grid">
              {REVIEWERS_ROSTER.map((r) => {
                const s = aiSubs[r.id];
                if (!s) return null;
                return (
                  <div key={r.id} className="ai-sum-card">
                    <div className="ai-sum-hdr">
                      <span className="jdot" style={{ background: r.color }} />
                      <strong>{r.name}</strong>
                      <span className="muted-sm">{r.provider}</span>
                    </div>
                    <p>{s.overallSummary || 'Submitted blind rankings across all 5 tests.'}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Per-Test Unblinded Key & Judge Picks */}
      <section className="res-card">
        <div className="res-card-hdr">
          <h3>Per-Test Unblinded Answer Key &amp; Notes</h3>
          <div className="test-tabs-sm">
            {CATALOG_DATA.tests.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-sm ${activeBreakdownTest === t.id ? 'active' : ''}`}
                onClick={() => setActiveBreakdownTest(t.id as TestId)}
              >
                {t.code}
              </button>
            ))}
          </div>
        </div>

        <div className="test-unblind-sub">
          <strong>{activeTestMeta.title}</strong> — {activeTestMeta.subtitle}
        </div>

        <div className="unblind-grid">
          {LETTERS.map((L) => {
            const armId = letterToArm(activeBreakdownTest, L);
            const arm = REVEAL_DATA.arms[armId];
            const run = REVEAL_DATA.runs[activeBreakdownTest][armId];
            const winnersHere = allJudges.filter(
              (j) => j.sub.tests[activeBreakdownTest]?.overallWinner === L
            );
            const runnersHere = allJudges.filter(
              (j) => j.sub.tests[activeBreakdownTest]?.overallRunnerUp === L
            );
            const designObj = activeTestMeta.designs.find((d) => d.letter === L);
            const viewsMap = (designObj?.views ?? {}) as Record<string, string>;
            const thumb = viewsMap[activeTestMeta.primaryView] ?? Object.values(viewsMap)[0];
            return (
              <div
                key={L}
                className="unblind-card"
                onClick={() => onInspectDesign(activeBreakdownTest, L)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectDesign(activeBreakdownTest, L);
                  }
                }}
              >
                <div className="unblind-top">
                  <span className="letter-tag">Design {L}</span>
                  <span className="skill-badge" style={{ background: arm.color }}>
                    {arm.shortName}
                  </span>
                </div>
                <div className="unblind-thumb">
                  <img src={thumb} alt={`Design ${L} — ${arm.name}`} />
                </div>
                <div className="unblind-meta">
                  <span className={run.candidateAutoTriggered ? 'ok-txt' : 'dim-txt'}>
                    {armId === 'a1'
                      ? 'Baseline'
                      : run.candidateAutoTriggered
                      ? `Fired: ${run.candidateSkills.join(', ')}`
                      : 'Did NOT trigger'}
                  </span>
                  <span>{run.itemCount} items</span>
                </div>
                {(winnersHere.length > 0 || runnersHere.length > 0) && (
                  <div className="unblind-votes">
                    {winnersHere.map((j) => (
                      <span key={`w-${j.id}`} className="vote-pill win">
                        <Sparkles size={11} /> {j.short} #1
                      </span>
                    ))}
                    {runnersHere.map((j) => (
                      <span key={`r-${j.id}`} className="vote-pill run">
                        {j.short} #2
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Judge notes for this test */}
        <div className="test-notes-list">
          {allJudges.map((j) => {
            const tv = j.sub.tests[activeBreakdownTest];
            if (!tv?.overallWinner && !tv?.note) return null;
            const winArm = tv.overallWinner
              ? REVEAL_DATA.arms[letterToArm(activeBreakdownTest, tv.overallWinner)]
              : null;
            const runArm = tv.overallRunnerUp
              ? REVEAL_DATA.arms[letterToArm(activeBreakdownTest, tv.overallRunnerUp)]
              : null;
            return (
              <div key={j.id} className="judge-note-row">
                <div className="jn-left">
                  <span className="jdot" style={{ background: j.color }} />
                  <strong>{j.short}</strong>
                  {winArm && (
                    <span className="jn-pick">
                      #1 {winArm.shortName} ({tv.overallWinner})
                    </span>
                  )}
                  {runArm && (
                    <span className="jn-pick muted">
                      #2 {runArm.shortName} ({tv.overallRunnerUp})
                    </span>
                  )}
                </div>
                {tv.note && <p className="jn-text">{tv.note}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

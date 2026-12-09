import { RotateCcw, Trophy } from 'lucide-react';
import { CATALOG_DATA } from '../data/catalogData';
import { CategoryId, CategoryRanking, Letter, LETTERS, TestVote } from '../types';

interface QuizPanelProps {
  testCode: string;
  vote: TestVote;
  revealLabel?: (letter: Letter) => string | null;
  onChange: (next: TestVote) => void;
}

function toggleCategoryRank(cur: CategoryRanking, letter: Letter): CategoryRanking {
  // Clicking an already-assigned letter removes it and shifts lower ranks up
  if (cur.first === letter) {
    return { first: cur.second, second: cur.third, third: null };
  }
  if (cur.second === letter) {
    return { first: cur.first, second: cur.third, third: null };
  }
  if (cur.third === letter) {
    return { first: cur.first, second: cur.second, third: null };
  }
  // Otherwise assign to next open slot (1st -> 2nd -> 3rd)
  if (!cur.first) return { ...cur, first: letter };
  if (!cur.second) return { ...cur, second: letter };
  if (!cur.third) return { ...cur, third: letter };
  // If all 3 filled, replace 3rd
  return { ...cur, third: letter };
}

function getRankOf(cur: CategoryRanking, letter: Letter): 1 | 2 | 3 | null {
  if (cur.first === letter) return 1;
  if (cur.second === letter) return 2;
  if (cur.third === letter) return 3;
  return null;
}

export function QuizPanel({ testCode, vote, revealLabel, onChange }: QuizPanelProps) {
  const handleCategoryClick = (cid: CategoryId, letter: Letter) => {
    onChange({
      ...vote,
      categories: {
        ...vote.categories,
        [cid]: toggleCategoryRank(vote.categories[cid], letter),
      },
    });
  };

  const clearCategory = (cid: CategoryId) => {
    onChange({
      ...vote,
      categories: {
        ...vote.categories,
        [cid]: { first: null, second: null, third: null },
      },
    });
  };

  const handleOverallClick = (letter: Letter) => {
    if (vote.overallWinner === letter) {
      onChange({ ...vote, overallWinner: vote.overallRunnerUp, overallRunnerUp: null });
    } else if (vote.overallRunnerUp === letter) {
      onChange({ ...vote, overallRunnerUp: null });
    } else if (!vote.overallWinner) {
      onChange({ ...vote, overallWinner: letter });
    } else if (!vote.overallRunnerUp) {
      onChange({ ...vote, overallRunnerUp: letter });
    } else {
      onChange({ ...vote, overallRunnerUp: letter });
    }
  };

  return (
    <section className="quiz-panel" id="quiz-ballot">
      <div className="quiz-hdr">
        <div>
          <span className="quiz-kicker">{testCode} Blind Ballot</span>
          <h2>Rank your favorite designs by category</h2>
          <p className="quiz-hint">
            Click letters in order to assign <span className="chip-gold">#1 (3 pts)</span>,{' '}
            <span className="chip-silver">#2 (2 pts)</span>, and optional{' '}
            <span className="chip-bronze">#3 (1 pt)</span>. Click a ranked letter again to remove it.
          </p>
        </div>
      </div>

      <div className="quiz-rows">
        {CATALOG_DATA.categories.map((cat) => {
          const cid = cat.id as CategoryId;
          const ranking = vote.categories[cid];
          const hasAny = Boolean(ranking.first || ranking.second || ranking.third);
          return (
            <div key={cid} className="quiz-row">
              <div className="quiz-cat-info">
                <div className="quiz-cat-title">
                  <strong>{cat.label}</strong>
                  {ranking.first && ranking.second ? (
                    <span className="cat-done-dot" title="Complete">
                      Ready
                    </span>
                  ) : (
                    <span className="cat-req-dot">Pick top 2+</span>
                  )}
                </div>
                <p>{cat.description}</p>
              </div>
              <div className="quiz-letter-group">
                {LETTERS.map((L) => {
                  const r = getRankOf(ranking, L);
                  const rev = revealLabel?.(L);
                  return (
                    <button
                      key={L}
                      type="button"
                      className={`rank-btn ${r ? `rank-${r}` : ''}`}
                      onClick={() => handleCategoryClick(cid, L)}
                      aria-pressed={Boolean(r)}
                    >
                      <span className="rank-letter">{L}</span>
                      {r && <span className="rank-medal">#{r}</span>}
                      {rev && <span className="rank-rev">{rev}</span>}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className="clear-row-btn"
                  disabled={!hasAny}
                  onClick={() => clearCategory(cid)}
                  title="Clear row"
                  aria-label={`Clear ${cat.label}`}
                >
                  <RotateCcw size={14} />
                </button>
              </div>
            </div>
          );
        })}

        <div className="quiz-row overall-row">
          <div className="quiz-cat-info">
            <div className="quiz-cat-title">
              <Trophy size={16} className="trophy-ico" />
              <strong>Overall {testCode} Winner</strong>
              {vote.overallWinner ? (
                <span className="cat-done-dot">Ready</span>
              ) : (
                <span className="cat-req-dot">Required</span>
              )}
            </div>
            <p>Click your overall winner (#1) and optional runner-up (#2) for this test.</p>
          </div>
          <div className="quiz-letter-group">
            {LETTERS.map((L) => {
              const isWin = vote.overallWinner === L;
              const isRun = vote.overallRunnerUp === L;
              const rev = revealLabel?.(L);
              return (
                <button
                  key={L}
                  type="button"
                  className={`rank-btn ${isWin ? 'rank-1' : isRun ? 'rank-2' : ''}`}
                  onClick={() => handleOverallClick(L)}
                  aria-pressed={isWin || isRun}
                >
                  <span className="rank-letter">{L}</span>
                  {isWin && <span className="rank-medal">WIN</span>}
                  {isRun && <span className="rank-medal">2ND</span>}
                  {rev && <span className="rank-rev">{rev}</span>}
                </button>
              );
            })}
            <button
              type="button"
              className="clear-row-btn"
              disabled={!vote.overallWinner && !vote.overallRunnerUp}
              onClick={() => onChange({ ...vote, overallWinner: null, overallRunnerUp: null })}
              title="Clear overall pick"
              aria-label="Clear overall winner"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="quiz-note-wrap">
        <label htmlFor={`note-${testCode}`}>Quick note (optional)</label>
        <input
          id={`note-${testCode}`}
          type="text"
          value={vote.note}
          placeholder="What stood out or bugged you on this test?"
          onChange={(e) => onChange({ ...vote, note: e.target.value })}
        />
      </div>
    </section>
  );
}

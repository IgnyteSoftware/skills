import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Columns2,
  Eye,
  Grid2x2,
  Lock,
  Maximize2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { CATALOG_DATA, REVIEWERS_ROSTER } from './data/catalogData';
import { REVEAL_DATA } from './data/revealData';
import { BlindDesign, LightboxModal, ViewOption } from './components/LightboxModal';
import { QuizPanel } from './components/QuizPanel';
import { ResultsView } from './components/ResultsView';
import {
  countCompletedTests,
  createEmptySubmission,
  isTestComplete,
  letterToArm,
} from './scoring';
import { CATEGORY_IDS, Letter, QuizSubmission, TEST_IDS, TestId, TestVote } from './types';

const STORAGE_KEY = 'ignyte_r2_blind_quiz_v1';
const REVEAL_KEY = 'ignyte_r2_blind_revealed_v1';

type TabId = TestId | 'results';

function loadSavedHuman(): QuizSubmission {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptySubmission();
    const parsed = JSON.parse(raw) as QuizSubmission;
    if (parsed && parsed.tests && parsed.tests.t1) return parsed;
  } catch {
    // ignore corrupt storage
  }
  return createEmptySubmission();
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('t1');
  const [humanSub, setHumanSub] = useState<QuizSubmission>(loadSavedHuman);
  const [hydrated, setHydrated] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return true;
    }
  });
  const [dirty, setDirty] = useState<boolean>(false);
  const [revealed, setRevealed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(REVEAL_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [aiSubs, setAiSubs] = useState<Record<string, QuizSubmission>>({});
  const [refreshing, setRefreshing] = useState(false);

  // Per-test active view tab (desktop / mobile / error / modal / standings / overview)
  const [activeViews, setActiveViews] = useState<Record<TestId, string>>({
    t1: 'desktop',
    t2: 'desktop-detail',
    t3: 'desktop',
    t4: 'desktop',
    t5: 'mobile',
  });
  const [showOverviewGrid, setShowOverviewGrid] = useState<boolean>(false);
  const [showSeedModal, setShowSeedModal] = useState<boolean>(false);

  // Compare mode selection (click "Compare" on two cards to open 2-up Lightbox)
  const [comparePick, setComparePick] = useState<Letter | null>(null);
  const [lightbox, setLightbox] = useState<{
    testId: TestId;
    letter: Letter;
    compareLetter: Letter | null;
    viewId: string;
  } | null>(null);

  // Hydrate from disk if localStorage was empty before enabling persistence
  useEffect(() => {
    if (hydrated) return;
    let cancelled = false;
    fetch('/api/human-votes')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data && data.tests && data.tests.t1) {
          setHumanSub(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setHydrated(true);
      });
    return () => {
      cancelled = true;
    };
  }, [hydrated]);

  // Persist human votes to localStorage + optional local server disk endpoint only after hydration & user edits
  useEffect(() => {
    if (!hydrated || !dirty) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(humanSub));
    } catch {
      // ignore storage quota errors
    }
    const timer = setTimeout(() => {
      fetch('/api/human-votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...humanSub,
          completedAt: new Date().toISOString(),
        }),
      }).catch(() => {
        // Ignore if running under plain static dev server without API
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [humanSub, hydrated, dirty]);

  useEffect(() => {
    try {
      localStorage.setItem(REVEAL_KEY, revealed ? 'true' : 'false');
    } catch {
      // ignore
    }
  }, [revealed]);

  // Fetch completed AI reviewer JSON files from /reviewers/<id>.json
  const fetchReviewers = useCallback(async () => {
    setRefreshing(true);
    try {
      const entries = await Promise.all(
        REVIEWERS_ROSTER.map(async (r) => {
          try {
            const resp = await fetch(`/reviewers/${r.id}.json?t=${Date.now()}`, {
              cache: 'no-store',
            });
            if (!resp.ok) return null;
            const json = (await resp.json()) as QuizSubmission;
            if (json && json.tests && json.tests.t1) {
              return [r.id, json] as const;
            }
            return null;
          } catch {
            return null;
          }
        })
      );
      const next: Record<string, QuizSubmission> = {};
      for (const e of entries) {
        if (e) next[e[0]] = e[1];
      }
      setAiSubs(next);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchReviewers();
    const interval = setInterval(fetchReviewers, 8000);
    return () => clearInterval(interval);
  }, [fetchReviewers]);

  const completedTests = countCompletedTests(humanSub);
  const aiReadyCount = Object.keys(aiSubs).length;

  const updateTestVote = (tid: TestId, nextVote: TestVote) => {
    setDirty(true);
    setHumanSub((prev) => ({
      ...prev,
      tests: {
        ...prev.tests,
        [tid]: nextVote,
      },
    }));
  };

  const handleResetQuiz = () => {
    if (!window.confirm('Clear all of your quiz rankings and return to Blind Mode?')) return;
    const fresh = createEmptySubmission();
    setDirty(true);
    setHumanSub(fresh);
    setRevealed(false);
    setActiveTab('t1');
  };

  const activeTestMeta =
    activeTab !== 'results' ? CATALOG_DATA.tests.find((t) => t.id === activeTab)! : null;
  const activeTestIdx = activeTab !== 'results' ? TEST_IDS.indexOf(activeTab) : -1;

  const getRevealShort = (tid: TestId) => (letter: Letter) => {
    if (!revealed) return null;
    const armId = letterToArm(tid, letter);
    return REVEAL_DATA.arms[armId].shortName;
  };

  const getBadgesForLetter = (tid: TestId, letter: Letter): Array<{ text: string; tone: string }> => {
    const v = humanSub.tests[tid];
    const badges: Array<{ text: string; tone: string }> = [];
    if (v.overallWinner === letter) badges.push({ text: 'Overall #1', tone: 'gold' });
    else if (v.overallRunnerUp === letter) badges.push({ text: 'Overall #2', tone: 'silver' });
    for (const cid of CATEGORY_IDS) {
      const cat = CATALOG_DATA.categories.find((c) => c.id === cid)!;
      const r = v.categories[cid];
      if (r.first === letter) badges.push({ text: `#1 ${cat.short}`, tone: 'gold' });
      else if (r.second === letter) badges.push({ text: `#2 ${cat.short}`, tone: 'silver' });
      else if (r.third === letter) badges.push({ text: `#3 ${cat.short}`, tone: 'bronze' });
    }
    return badges;
  };

  const handleCardCompare = (tid: TestId, letter: Letter) => {
    if (!comparePick) {
      setComparePick(letter);
      return;
    }
    if (comparePick === letter) {
      setComparePick(null);
      return;
    }
    setLightbox({
      testId: tid,
      letter: comparePick,
      compareLetter: letter,
      viewId: activeViews[tid],
    });
    setComparePick(null);
  };

  const lbMeta = lightbox ? CATALOG_DATA.tests.find((t) => t.id === lightbox.testId)! : null;

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand-block">
            <div className="brand-mark">R2</div>
            <div>
              <div className="brand-title">Design Skill Bake-Off</div>
              <div className="brand-sub">5 Blind Tests · 6 Arms · Human + 4 AI Reviewers</div>
            </div>
          </div>

          <nav className="step-nav" aria-label="Tests and Results">
            {CATALOG_DATA.tests.map((t) => {
              const tid = t.id as TestId;
              const done = isTestComplete(humanSub.tests[tid]);
              return (
                <button
                  key={tid}
                  type="button"
                  className={`step-pill ${activeTab === tid ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => {
                    setActiveTab(tid);
                    setComparePick(null);
                    setShowOverviewGrid(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {done && <CheckCircle2 size={14} />}
                  <span>{t.code}</span>
                </button>
              );
            })}
            <button
              type="button"
              className={`step-pill results-pill ${activeTab === 'results' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('results');
                setComparePick(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <BarChart3 size={14} />
              <span>Results ({completedTests}/5)</span>
            </button>
          </nav>

          <div className="header-status">
            <button
              type="button"
              className="ai-status-pill"
              onClick={fetchReviewers}
              title="Click to refresh AI reviewer submissions"
            >
              <Sparkles size={13} />
              <span>AI Panel: {aiReadyCount}/4</span>
              <RefreshCw size={12} className={refreshing ? 'spin' : ''} />
            </button>
            <div className={`blind-badge ${revealed ? 'revealed' : ''}`}>
              {revealed ? <Eye size={13} /> : <Lock size={13} />}
              <span>{revealed ? 'Skills Revealed' : 'Blind Mode'}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-wrap">
        {activeTab === 'results' ? (
          <ResultsView
            humanSub={humanSub}
            aiSubs={aiSubs}
            revealed={revealed}
            onReveal={() => setRevealed(true)}
            onJumpToTest={(tid) => {
              setActiveTab(tid);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onRefreshReviewers={fetchReviewers}
            refreshing={refreshing}
            onResetQuiz={handleResetQuiz}
            onInspectDesign={(tid, letter) => {
              const meta = CATALOG_DATA.tests.find((t) => t.id === tid)!;
              setLightbox({
                testId: tid,
                letter,
                compareLetter: null,
                viewId: meta.primaryView,
              });
            }}
          />
        ) : (
          activeTestMeta && (
            <div className="test-page">
              {/* Test Hero Header */}
              <section className="test-hdr">
                <div className="test-hdr-left">
                  <div className="test-kicker-row">
                    <span className="test-badge">{activeTestMeta.code} of 5</span>
                    {isTestComplete(humanSub.tests[activeTab]) && (
                      <span className="done-badge">
                        <CheckCircle2 size={13} /> Ballot Complete
                      </span>
                    )}
                    {comparePick && (
                      <span className="compare-banner">
                        Comparing <strong>Design {comparePick}</strong> — click another design&apos;s Compare button
                        <button type="button" onClick={() => setComparePick(null)}>
                          Cancel
                        </button>
                      </span>
                    )}
                  </div>
                  <h1>{activeTestMeta.title}</h1>
                  <p className="test-subtitle">{activeTestMeta.subtitle}</p>
                  <p className="test-brief">{activeTestMeta.brief}</p>
                </div>

                <div className="test-controls">
                  <div className="view-switcher" role="tablist" aria-label="Viewport view">
                    {activeTestMeta.views.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={!showOverviewGrid && activeViews[activeTab] === v.id}
                        className={`view-tab ${
                          !showOverviewGrid && activeViews[activeTab] === v.id ? 'active' : ''
                        }`}
                        onClick={() => {
                          setShowOverviewGrid(false);
                          setActiveViews((prev) => ({ ...prev, [activeTab]: v.id }));
                        }}
                      >
                        {v.label}
                      </button>
                    ))}
                    {activeTestMeta.gridUrl && (
                      <button
                        type="button"
                        className={`view-tab ${showOverviewGrid ? 'active' : ''}`}
                        onClick={() => setShowOverviewGrid((s) => !s)}
                      >
                        <Grid2x2 size={14} />
                        <span>2×3 Sheet</span>
                      </button>
                    )}
                  </div>

                  {activeTestMeta.seed?.desktop && (
                    <button
                      type="button"
                      className="btn-secondary-sm"
                      onClick={() => setShowSeedModal((s) => !s)}
                    >
                      <Eye size={14} />
                      <span>{showSeedModal ? 'Hide Starting Seed' : 'View Starting Seed'}</span>
                    </button>
                  )}

                  <a href="#quiz-ballot" className="btn-primary-sm">
                    Jump to Ballot ↓
                  </a>
                </div>
              </section>

              {/* Optional Test 3 Starting Seed drawer */}
              {showSeedModal && activeTestMeta.seed?.desktop && (
                <section className="seed-drawer">
                  <div className="seed-drawer-hdr">
                    <div>
                      <strong>Starting Seed (Identical Baseline)</strong>
                      <p>All 6 agents began from this exact /landing implementation before critiquing and rebuilding it.</p>
                    </div>
                    <button type="button" className="btn-ghost-sm" onClick={() => setShowSeedModal(false)}>
                      Close
                    </button>
                  </div>
                  <div className="seed-img-box">
                    <img src={activeTestMeta.seed.desktop} alt="Starting seed desktop screenshot" />
                  </div>
                </section>
              )}

              {/* Showcase Area: either 2x3 Contact Sheet or 6 Interactive Cards */}
              {showOverviewGrid && activeTestMeta.gridUrl ? (
                <section className="overview-sheet-wrap">
                  <img
                    src={activeTestMeta.gridUrl}
                    alt={`${activeTestMeta.code} 2x3 blind overview`}
                    className="overview-sheet-img"
                  />
                </section>
              ) : (
                <section
                  className={`design-grid ${
                    activeViews[activeTab].startsWith('mobile') ? 'mobile-cards' : ''
                  }`}
                >
                  {activeTestMeta.designs.map((d) => {
                    const L = d.letter as Letter;
                    const imgSrc =
                      (d.views as Record<string, string>)[activeViews[activeTab]] ??
                      Object.values(d.views)[0];
                    const badges = getBadgesForLetter(activeTab, L);
                    const revName = getRevealShort(activeTab)(L);
                    const isCompareSelected = comparePick === L;
                    const isMobileView = activeViews[activeTab].startsWith('mobile');

                    return (
                      <article
                        key={L}
                        className={`design-card ${
                          activeTestMeta.accentMode === 'dark' ? 'dark-surface' : ''
                        } ${isCompareSelected ? 'compare-ring' : ''}`}
                      >
                        <div className="design-card-hdr">
                          <div className="design-id-wrap">
                            <span className="design-letter-pill">Design {L}</span>
                            {revName && (
                              <span
                                className="revealed-chip"
                                style={{
                                  background: REVEAL_DATA.arms[letterToArm(activeTab, L)].color,
                                }}
                              >
                                {revName}
                              </span>
                            )}
                          </div>
                          <div className="design-card-actions">
                            <button
                              type="button"
                              className={`card-act-btn ${isCompareSelected ? 'active' : ''}`}
                              onClick={() => handleCardCompare(activeTab, L)}
                              title="Pick 2 designs to compare side by side"
                            >
                              <Columns2 size={14} />
                              <span>{isCompareSelected ? 'Selected' : 'Compare'}</span>
                            </button>
                            <button
                              type="button"
                              className="card-act-btn"
                              onClick={() =>
                                setLightbox({
                                  testId: activeTab,
                                  letter: L,
                                  compareLetter: null,
                                  viewId: activeViews[activeTab],
                                })
                              }
                              title="Open full-resolution zoom"
                            >
                              <Maximize2 size={14} />
                              <span>Zoom</span>
                            </button>
                          </div>
                        </div>

                        {badges.length > 0 && (
                          <div className="card-medals">
                            {badges.map((b, i) => (
                              <span key={i} className={`medal-chip ${b.tone}`}>
                                {b.text}
                              </span>
                            ))}
                          </div>
                        )}

                        <div
                          className={`design-viewport ${isMobileView ? 'phone-viewport' : ''}`}
                          onClick={() =>
                            setLightbox({
                              testId: activeTab,
                              letter: L,
                              compareLetter: null,
                              viewId: activeViews[activeTab],
                            })
                          }
                          role="button"
                          tabIndex={0}
                          aria-label={`Zoom Design ${L}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setLightbox({
                                testId: activeTab,
                                letter: L,
                                compareLetter: null,
                                viewId: activeViews[activeTab],
                              });
                            }
                          }}
                        >
                          <img src={imgSrc} alt={`${activeTestMeta.code} Design ${L}`} loading="lazy" />
                        </div>
                      </article>
                    );
                  })}
                </section>
              )}

              {/* Blind Ballot Quiz Panel */}
              <QuizPanel
                testCode={activeTestMeta.code}
                vote={humanSub.tests[activeTab]}
                revealLabel={getRevealShort(activeTab)}
                onChange={(nextVote) => updateTestVote(activeTab, nextVote)}
              />

              {/* Bottom Navigation */}
              <div className="bottom-pager">
                {activeTestIdx > 0 ? (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setActiveTab(TEST_IDS[activeTestIdx - 1]);
                      setComparePick(null);
                      setShowOverviewGrid(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <ArrowLeft size={16} />
                    <span>Previous: Test {activeTestIdx}</span>
                  </button>
                ) : (
                  <div />
                )}

                {activeTestIdx < TEST_IDS.length - 1 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setActiveTab(TEST_IDS[activeTestIdx + 1]);
                      setComparePick(null);
                      setShowOverviewGrid(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <span>Next: Test {activeTestIdx + 2}</span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setActiveTab('results');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <BarChart3 size={16} />
                    <span>Finish &amp; View Combined Ratings</span>
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </main>

      {lightbox && lbMeta && (
        <LightboxModal
          testTitle={`${lbMeta.code} — ${lbMeta.title}`}
          designs={lbMeta.designs as unknown as BlindDesign[]}
          views={lbMeta.views as unknown as ViewOption[]}
          initialLetter={lightbox.letter}
          initialView={lightbox.viewId}
          compareLetter={lightbox.compareLetter}
          revealLabel={getRevealShort(lightbox.testId)}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

export default App;

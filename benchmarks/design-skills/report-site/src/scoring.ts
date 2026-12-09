import { REVEAL_DATA } from './data/revealData';
import {
  ARM_IDS,
  ArmId,
  ArmScoreSummary,
  CATEGORY_IDS,
  CategoryId,
  Letter,
  QuizSubmission,
  TEST_IDS,
  TestId,
  TestVote,
  WeightPreset,
} from './types';

export function createEmptyVote(): TestVote {
  return {
    categories: {
      visual_craft: { first: null, second: null, third: null },
      layout_hierarchy: { first: null, second: null, third: null },
      domain_fit: { first: null, second: null, third: null },
      ux_polish: { first: null, second: null, third: null },
    },
    overallWinner: null,
    overallRunnerUp: null,
    note: '',
  };
}

export function createEmptySubmission(): QuizSubmission {
  return {
    reviewerId: 'human',
    reviewerName: 'Jake (You)',
    tests: {
      t1: createEmptyVote(),
      t2: createEmptyVote(),
      t3: createEmptyVote(),
      t4: createEmptyVote(),
      t5: createEmptyVote(),
    },
  };
}

export function letterToArm(testId: TestId, letter: Letter): ArmId {
  return REVEAL_DATA.blindMaps[testId][letter] as ArmId;
}

export function armToLetter(testId: TestId, armId: ArmId): Letter {
  const map = REVEAL_DATA.blindMaps[testId] as Record<Letter, ArmId>;
  for (const [L, a] of Object.entries(map)) {
    if (a === armId) return L as Letter;
  }
  return 'A';
}

export function isTestComplete(vote: TestVote | undefined): boolean {
  if (!vote) return false;
  const catsDone = CATEGORY_IDS.every((c) => Boolean(vote.categories[c]?.first && vote.categories[c]?.second));
  return catsDone && Boolean(vote.overallWinner);
}

export function countCompletedTests(sub: QuizSubmission): number {
  return TEST_IDS.filter((t) => isTestComplete(sub.tests[t])).length;
}

interface SingleJudgeStats {
  armPoints: Record<ArmId, number>;
  armCategoryPoints: Record<ArmId, Record<CategoryId, number>>;
  armTestWins: Record<ArmId, number>;
  firsts: Record<ArmId, number>;
  seconds: Record<ArmId, number>;
  thirds: Record<ArmId, number>;
  maxPossibleTotal: number;
  maxPossibleCat: Record<CategoryId, number>;
}

/**
 * Scoring per test:
 * - Each of 4 categories: 1st = 3 pts, 2nd = 2 pts, 3rd = 1 pt (max 12 pts/test from categories)
 * - Overall Test Winner = +3 pts, Overall Runner-Up = +1.5 pts (max 3 pts/test)
 * Max per test = 15 pts -> max 75 pts across all 5 tests -> normalized to 0-100.
 */
export function scoreSingleJudge(sub: QuizSubmission): SingleJudgeStats {
  const zeroArms = () =>
    Object.fromEntries(ARM_IDS.map((a) => [a, 0])) as Record<ArmId, number>;
  const armPoints = zeroArms();
  const armTestWins = zeroArms();
  const firsts = zeroArms();
  const seconds = zeroArms();
  const thirds = zeroArms();
  const armCategoryPoints = Object.fromEntries(
    ARM_IDS.map((a) => [
      a,
      Object.fromEntries(CATEGORY_IDS.map((c) => [c, 0])) as Record<CategoryId, number>,
    ])
  ) as Record<ArmId, Record<CategoryId, number>>;

  const maxPossibleCat = Object.fromEntries(CATEGORY_IDS.map((c) => [c, 0])) as Record<
    CategoryId,
    number
  >;
  let maxPossibleTotal = 0;

  for (const tid of TEST_IDS) {
    const tv = sub.tests?.[tid];
    if (!tv) continue;
    for (const cid of CATEGORY_IDS) {
      const rank = tv.categories?.[cid];
      if (!rank) continue;
      if (rank.first) {
        maxPossibleCat[cid] += 3;
        maxPossibleTotal += 3;
        const a1 = letterToArm(tid, rank.first);
        armPoints[a1] += 3;
        armCategoryPoints[a1][cid] += 3;
        firsts[a1] += 1;
      }
      if (rank.second) {
        const a2 = letterToArm(tid, rank.second);
        armPoints[a2] += 2;
        armCategoryPoints[a2][cid] += 2;
        seconds[a2] += 1;
      }
      if (rank.third) {
        const a3 = letterToArm(tid, rank.third);
        armPoints[a3] += 1;
        armCategoryPoints[a3][cid] += 1;
        thirds[a3] += 1;
      }
    }
    if (tv.overallWinner) {
      maxPossibleTotal += 3;
      const aw = letterToArm(tid, tv.overallWinner);
      armPoints[aw] += 3;
      armTestWins[aw] += 1;
    }
    if (tv.overallRunnerUp) {
      const ar = letterToArm(tid, tv.overallRunnerUp);
      armPoints[ar] += 1.5;
    }
  }

  return {
    armPoints,
    armCategoryPoints,
    armTestWins,
    firsts,
    seconds,
    thirds,
    maxPossibleTotal,
    maxPossibleCat,
  };
}

function toPct(val: number, maxVal: number): number {
  if (maxVal <= 0) return 0;
  return Math.round((val / maxVal) * 1000) / 10;
}

export function computeCombinedLeaderboard(
  humanSub: QuizSubmission,
  aiSubs: QuizSubmission[],
  preset: WeightPreset
): ArmScoreSummary[] {
  const humanStats = scoreSingleJudge(humanSub);
  const humanHasVotes = humanStats.maxPossibleTotal > 0;
  const activeAi = aiSubs
    .map((s) => ({ sub: s, stats: scoreSingleJudge(s) }))
    .filter((x) => x.stats.maxPossibleTotal > 0);

  const weights: Array<{ id: string; weight: number; stats: SingleJudgeStats }> = [];
  if (preset === 'human_only') {
    if (humanHasVotes) weights.push({ id: 'human', weight: 1, stats: humanStats });
  } else if (preset === 'ai_only') {
    const n = activeAi.length;
    for (const a of activeAi) weights.push({ id: a.sub.reviewerId, weight: 1 / n, stats: a.stats });
  } else if (preset === 'equal_panel') {
    const n = (humanHasVotes ? 1 : 0) + activeAi.length;
    if (n > 0) {
      if (humanHasVotes) weights.push({ id: 'human', weight: 1 / n, stats: humanStats });
      for (const a of activeAi) weights.push({ id: a.sub.reviewerId, weight: 1 / n, stats: a.stats });
    }
  } else {
    if (humanHasVotes && activeAi.length > 0) {
      weights.push({ id: 'human', weight: 0.5, stats: humanStats });
      for (const a of activeAi) {
        weights.push({ id: a.sub.reviewerId, weight: 0.5 / activeAi.length, stats: a.stats });
      }
    } else if (humanHasVotes) {
      weights.push({ id: 'human', weight: 1, stats: humanStats });
    } else if (activeAi.length > 0) {
      for (const a of activeAi) {
        weights.push({ id: a.sub.reviewerId, weight: 1 / activeAi.length, stats: a.stats });
      }
    }
  }

  const summaries: ArmScoreSummary[] = ARM_IDS.map((armId) => {
    const humanRating = humanHasVotes
      ? toPct(humanStats.armPoints[armId], humanStats.maxPossibleTotal)
      : null;

    const judgeRatings: Record<string, number> = {};
    if (humanRating !== null) judgeRatings['human'] = humanRating;

    let aiSum = 0;
    for (const a of activeAi) {
      const r = toPct(a.stats.armPoints[armId], a.stats.maxPossibleTotal);
      judgeRatings[a.sub.reviewerId] = r;
      aiSum += r;
    }
    const aiAvgRating = activeAi.length > 0 ? Math.round((aiSum / activeAi.length) * 10) / 10 : null;

    let combinedRating = 0;
    for (const w of weights) {
      combinedRating += toPct(w.stats.armPoints[armId], w.stats.maxPossibleTotal) * w.weight;
    }
    combinedRating = Math.round(combinedRating * 10) / 10;

    const categoryRatings = {} as Record<CategoryId, number>;
    for (const cid of CATEGORY_IDS) {
      let cScore = 0;
      for (const w of weights) {
        cScore += toPct(w.stats.armCategoryPoints[armId][cid], w.stats.maxPossibleCat[cid]) * w.weight;
      }
      categoryRatings[cid] = Math.round(cScore * 10) / 10;
    }

    const humanTestWins = humanStats.armTestWins[armId];
    const aiTestWins = activeAi.reduce((acc, a) => acc + a.stats.armTestWins[armId], 0);
    const firstPlaceVotes =
      humanStats.firsts[armId] + activeAi.reduce((acc, a) => acc + a.stats.firsts[armId], 0);
    const secondPlaceVotes =
      humanStats.seconds[armId] + activeAi.reduce((acc, a) => acc + a.stats.seconds[armId], 0);
    const thirdPlaceVotes =
      humanStats.thirds[armId] + activeAi.reduce((acc, a) => acc + a.stats.thirds[armId], 0);

    return {
      armId,
      combinedRating,
      humanRating,
      aiAvgRating,
      judgeRatings,
      categoryRatings,
      humanTestWins,
      aiTestWins,
      totalTestWins: humanTestWins + aiTestWins,
      firstPlaceVotes,
      secondPlaceVotes,
      thirdPlaceVotes,
    };
  });

  summaries.sort((a, b) => {
    if (b.combinedRating !== a.combinedRating) return b.combinedRating - a.combinedRating;
    if (b.totalTestWins !== a.totalTestWins) return b.totalTestWins - a.totalTestWins;
    return b.firstPlaceVotes - a.firstPlaceVotes;
  });

  return summaries;
}

export function getArmAverageItems(armId: ArmId): number {
  const vals = TEST_IDS.map((t) => REVEAL_DATA.runs[t][armId].itemCount);
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}

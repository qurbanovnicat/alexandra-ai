import { UNIVERSITIES, University, getUniversityById } from './universities';

export interface LeagueEntry {
  rank: number;
  previousRank: number;
  university: University;
  totalScore: number;
  userContributionXP: number;
  activeScholarsCount: number;
  weeklyGrowthPercent: number;
  division: 'diamond' | 'gold' | 'silver';
  mvpStudent: string;
  isUserUniversity: boolean;
}

const USER_XP_STORAGE_KEY = 'alexandria_user_scholar_xp';
export const LEAGUE_UPDATED_EVENT = 'alexandria_league_updated';

export function getUserScholarXP(): number {
  try {
    const raw = localStorage.getItem(USER_XP_STORAGE_KEY);
    if (raw) return parseInt(raw, 10) || 1450;
    return 1450; // Initial default bonus for active student
  } catch {
    return 1450;
  }
}

export function addUserScholarXP(amount: number): number {
  try {
    const current = getUserScholarXP();
    const updated = current + amount;
    localStorage.setItem(USER_XP_STORAGE_KEY, updated.toString());
    window.dispatchEvent(new CustomEvent(LEAGUE_UPDATED_EVENT, { detail: { newXP: updated, added: amount } }));
    return updated;
  } catch {
    return 1450;
  }
}

export function getUniversityLeaderboard(userUniversityId: string = 'beu'): LeagueEntry[] {
  const userXP = getUserScholarXP();

  // Create mutable list with added user contribution
  const entries = UNIVERSITIES.map((uni, index) => {
    const isUserUni = uni.id === userUniversityId;
    const extraXP = isUserUni ? userXP : 0;
    const totalScore = uni.baseScore + extraXP;

    return {
      university: uni,
      totalScore,
      userContributionXP: isUserUni ? userXP : 0,
      activeScholarsCount: uni.studentCount + (isUserUni ? 1 : 0),
      weeklyGrowthPercent: +(Math.sin(index * 1.7) * 4 + 8).toFixed(1),
      mvpStudent: isUserUni ? 'Hüseyn Hacıyev' : uni.topScholar,
      isUserUniversity: isUserUni,
      previousRank: uni.initialRank,
      rank: 0,
      division: 'silver' as 'diamond' | 'gold' | 'silver',
    };
  });

  // Sort descending by total score
  entries.sort((a, b) => b.totalScore - a.totalScore);

  // Assign ranks & divisions
  return entries.map((entry, idx) => {
    const rank = idx + 1;
    let division: 'diamond' | 'gold' | 'silver' = 'silver';
    if (rank <= 5) division = 'diamond';
    else if (rank <= 15) division = 'gold';

    return {
      ...entry,
      rank,
      division,
    };
  });
}

export interface SeasonInfo {
  seasonTitle: string;
  seasonNumber: number;
  daysRemaining: number;
  hoursRemaining: number;
  totalGrandPrizeXP: number;
  trophyName: string;
}

export const CURRENT_SEASON_INFO: SeasonInfo = {
  seasonTitle: '2026 Beynəlxalq Elmi Qran-Pri & Liqa',
  seasonNumber: 4,
  daysRemaining: 3,
  hoursRemaining: 18,
  totalGrandPrizeXP: 100000,
  trophyName: 'Böyük İsgəndəriyyə Zəka Kuboku (Grand Alexandria Cup)',
};

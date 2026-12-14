import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardResponse = {
  leaderboard: Array<{ teamName: string; totalPoints: number; rank: number }>;
};

export default function Leaderboard() {
  return (
    <CapabilityCard<LeaderboardResponse>
      title="Leaderboard"
      description="Compare team point totals."
      endpoint="/api/leaderboard"
      emptyText="No leaderboard rankings found."
      selectItems={(response) => response.leaderboard.map((entry) =>
        `#${entry.rank} ${entry.teamName} - ${entry.totalPoints} points`)}
    />
  );
}
